/**
 * NTT Store - Module đồng bộ dữ liệu thời gian thực qua Firebase Realtime Database
 * Chỉ cần tải file này lên cùng thư mục với index.html và chèn 1 dòng script trước </body>.
 */
(function () {
  'use strict';

  const FIREBASE_DB_URL = 'https://ntt-store-44e54-default-rtdb.asia-southeast1.firebasedatabase.app';
  const FIREBASE_ROOT_NODE = 'ntt_store_v1';

  let isApplyingCloudData = false;
  let firebaseEventSource = null;
  let firebaseReconnectTimer = null;
  let fallbackPollTimer = null;
  let sseConnected = false;

  /**
   * Kiểm tra xem hiện tại có đang ở chế độ App Khách hay không.
   */
  function isCustomerMode() {
    try {
      if (typeof isCustomerPreviewActive !== 'undefined' && isCustomerPreviewActive) {
        return true;
      }
      const params = new URLSearchParams(window.location.search);
      return params.get('khach') === '1';
    } catch (e) {
      return false;
    }
  }

  /**
   * Hiển thị thông báo toast an toàn nếu hàm showToast tồn tại trong index.html.
   */
  function safeToast(message) {
    try {
      if (typeof showToast === 'function') {
        showToast(message);
      }
    } catch (e) {}
  }

  /**
   * Cập nhật nhãn trạng thái đồng bộ Cloud trên giao diện Shop.
   */
  function updateCloudSyncBadge(text, type) {
    const el = document.getElementById('cloud-sync-status-badge');
    if (!el) return;
    el.textContent = text;
    el.className = 'px-2 py-0.5 rounded-md font-extrabold text-[10px] border ';
    if (type === 'ok') {
      el.className += 'bg-emerald-50 text-emerald-700 border-emerald-200';
    } else if (type === 'error') {
      el.className += 'bg-rose-50 text-rose-700 border-rose-200';
    } else {
      el.className += 'bg-sky-50 text-sky-700 border-sky-200';
    }
  }

  /**
   * Chuẩn hóa dữ liệu mảng nhận từ Firebase (xử lý trường hợp mảng rỗng hoặc object).
   */
  function normalizeFirebaseArray(val) {
    if (val === false || val === null || val === undefined) return [];
    if (Array.isArray(val)) return val.filter(function (x) { return x !== null && x !== undefined; });
    if (typeof val === 'object') {
      return Object.values(val).filter(function (x) { return x !== null && x !== undefined; });
    }
    return [];
  }

  /**
   * Mã hóa mảng rỗng thành false để Firebase không tự xóa khóa dữ liệu.
   */
  function encodeForFirebase(data) {
    if (Array.isArray(data) && data.length === 0) return false;
    return data;
  }

  /**
   * Tự động chèn khung điều khiển Đồng bộ Cloud vào mục Tiện ích & Bảo mật trên máy Shop.
   */
  function injectCloudSyncUI() {
    if (document.getElementById('cloud-sync-status-badge')) return;
    const aiStatusEl = document.getElementById('ai-config-status-text');
    if (!aiStatusEl || !aiStatusEl.parentElement || !aiStatusEl.parentElement.parentElement) return;

    const container = document.createElement('div');
    container.className = 'pt-2 border-t border-slate-200/80 space-y-2';
    container.innerHTML =
      '<div class="flex items-center justify-between gap-2 text-[11px]">' +
        '<span class="font-extrabold text-slate-800">☁️ Đồng bộ Cloud (Shop → Khách)</span>' +
        '<span id="cloud-sync-status-badge" class="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200 font-extrabold text-[10px]">Đang kết nối...</span>' +
      '</div>' +
      '<div class="grid grid-cols-2 gap-2">' +
        '<button type="button" id="btn-cloud-push-all" class="h-9 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-extrabold text-[11px] flex items-center justify-center gap-1 transition">' +
          '<span>⬆️ Đẩy lên Cloud</span>' +
        '</button>' +
        '<button type="button" id="btn-cloud-fetch-all" class="h-9 px-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 active:scale-95 text-sky-800 border border-sky-200 font-extrabold text-[11px] flex items-center justify-center gap-1 transition">' +
          '<span>⬇️ Tải từ Cloud</span>' +
        '</button>' +
      '</div>';

    aiStatusEl.parentElement.parentElement.appendChild(container);

    const pushBtn = document.getElementById('btn-cloud-push-all');
    const fetchBtn = document.getElementById('btn-cloud-fetch-all');
    if (pushBtn) {
      pushBtn.addEventListener('click', function () {
        pushAllDataToFirebase(true);
      });
    }
    if (fetchBtn) {
      fetchBtn.addEventListener('click', function () {
        fetchAllDataFromFirebase(true);
      });
    }
  }

  /**
   * Đẩy từng mục dữ liệu lên Firebase khi Shop vừa bấm Lưu.
   */
  async function syncSectionToFirebase(section, data, allowCustomerSync) {
    if (isApplyingCloudData) return;
    if (isCustomerMode() && !allowCustomerSync) return;
    try {
      updateCloudSyncBadge('Đang đồng bộ...', 'loading');
      const res = await fetch(FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '/' + section + '.json', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(encodeForFirebase(data))
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      updateCloudSyncBadge('✓ Đã đồng bộ ' + nowTime, 'ok');
    } catch (err) {
      updateCloudSyncBadge('Offline (lưu máy)', 'error');
    }
  }

  /**
   * Đẩy toàn bộ dữ liệu hiện tại của Shop lên Firebase.
   */
  async function pushAllDataToFirebase(manualTrigger) {
    if (isCustomerMode()) return;
    try {
      updateCloudSyncBadge('Đang đẩy Cloud...', 'loading');
      const payload = {
        storeInfo: typeof storeInfo !== 'undefined' ? storeInfo : {},
        prices: encodeForFirebase(typeof storePriceList !== 'undefined' ? storePriceList : []),
        products: encodeForFirebase(typeof storeProducts !== 'undefined' ? storeProducts : []),
        knowledge: encodeForFirebase(typeof storeKnowledgeList !== 'undefined' ? storeKnowledgeList : []),
        approvedCustomers: encodeForFirebase(
          typeof getApprovedVipCustomers === 'function' ? getApprovedVipCustomers() : []
        ),
        profitRules: typeof profitRules !== 'undefined' ? profitRules : {},
        presets: typeof userPresets !== 'undefined' ? userPresets : {},
        updatedAt: Date.now()
      };

      const res = await fetch(FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '.json', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      updateCloudSyncBadge('✓ Đã đẩy ' + nowTime, 'ok');
      if (manualTrigger) safeToast('☁️ Đã đẩy toàn bộ dữ liệu Shop lên Cloud!');
    } catch (err) {
      updateCloudSyncBadge('Lỗi kết nối Cloud', 'error');
      if (manualTrigger) safeToast('Không kết nối được Firebase! Hãy kiểm tra mạng.');
    }
  }

  /**
   * Áp dụng dữ liệu một mục nhận từ Cloud vào bộ nhớ máy và vẽ lại giao diện.
   */
  function applyCloudSection(section, val) {
    if (val === undefined) return;
    isApplyingCloudData = true;
    try {
      if (section === 'storeInfo' && val && typeof val === 'object') {
        if (typeof storeInfo !== 'undefined') {
          const baseInfo = typeof DEFAULT_STORE_INFO !== 'undefined' ? DEFAULT_STORE_INFO : {};
          storeInfo = Object.assign({}, baseInfo, val);
          if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.STORE_INFO) {
            localStorage.setItem(STORAGE_KEYS.STORE_INFO, JSON.stringify(storeInfo));
          }
          if (typeof renderStoreInfo === 'function') renderStoreInfo();
        }
      } else if (section === 'prices' && val !== null) {
        if (typeof storePriceList !== 'undefined') {
          storePriceList = normalizeFirebaseArray(val);
          if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.PRICES) {
            localStorage.setItem(STORAGE_KEYS.PRICES, JSON.stringify(storePriceList));
          }
          if (typeof renderPriceListCards === 'function') renderPriceListCards();
        }
      } else if (section === 'products' && val !== null) {
        if (typeof storeProducts !== 'undefined') {
          storeProducts = normalizeFirebaseArray(val);
          if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.PRODUCTS) {
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(storeProducts));
          }
          if (typeof renderProductList === 'function') renderProductList();
        }
      } else if (section === 'knowledge' && val !== null) {
        if (typeof storeKnowledgeList !== 'undefined') {
          storeKnowledgeList = normalizeFirebaseArray(val);
          if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.KNOWLEDGE) {
            localStorage.setItem(STORAGE_KEYS.KNOWLEDGE, JSON.stringify(storeKnowledgeList));
          }
          if (typeof renderKnowledgeList === 'function') renderKnowledgeList();
        }
      } else if (section === 'approvedCustomers' && val !== null) {
        const list = normalizeFirebaseArray(val);
        if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.APPROVED_CUSTOMERS) {
          localStorage.setItem(STORAGE_KEYS.APPROVED_CUSTOMERS, JSON.stringify(list));
        }
        if (typeof updateVipCustomersCountUI === 'function') updateVipCustomersCountUI();
        if (typeof updateCustomerAuthUI === 'function') updateCustomerAuthUI();
        const vipModal = document.getElementById('modal-vip-customers');
        if (vipModal && !vipModal.classList.contains('hidden') && typeof renderVipCustomersList === 'function') {
          renderVipCustomersList();
        }
      } else if (section === 'profitRules' && val && Array.isArray(val.tiers)) {
        if (typeof profitRules !== 'undefined') {
          profitRules = val;
          if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.PROFIT_RULES) {
            localStorage.setItem(STORAGE_KEYS.PROFIT_RULES, JSON.stringify(profitRules));
          }
          if (typeof recalculateAll === 'function') recalculateAll();
        }
      } else if (section === 'presets' && val && typeof val === 'object') {
        if (typeof userPresets !== 'undefined') {
          const basePresets = typeof DEFAULT_PRESETS !== 'undefined' ? DEFAULT_PRESETS : {};
          userPresets = Object.assign({}, basePresets, val);
          if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.PRESETS) {
            localStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(userPresets));
          }
          if (typeof renderAllPresetButtons === 'function') renderAllPresetButtons();
        }
      }

      if (typeof refreshStorageUsageDisplay === 'function') {
        refreshStorageUsageDisplay();
      }
    } catch (e) {
      console.error('Lỗi áp dụng dữ liệu Cloud:', e);
    } finally {
      isApplyingCloudData = false;
    }
  }

  /**
   * Áp dụng toàn bộ dữ liệu tải về từ Cloud (nếu Cloud trống và đang là Shop thì tự đẩy lên).
   */
  function applyFullCloudSnapshot(data) {
    if (!data || typeof data !== 'object') {
      if (!isCustomerMode()) {
        pushAllDataToFirebase(false);
      } else {
        updateCloudSyncBadge('✓ Đã kết nối Cloud', 'ok');
      }
      return;
    }

    ['storeInfo', 'prices', 'products', 'knowledge', 'approvedCustomers', 'profitRules', 'presets'].forEach(function (sec) {
      if (Object.prototype.hasOwnProperty.call(data, sec)) {
        applyCloudSection(sec, data[sec]);
      }
    });

    const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    updateCloudSyncBadge('✓ Đồng bộ ' + nowTime, 'ok');
  }

  /**
   * Tải toàn bộ dữ liệu mới nhất từ Firebase.
   */
  async function fetchAllDataFromFirebase(manualTrigger) {
    try {
      if (manualTrigger) updateCloudSyncBadge('Đang tải...', 'loading');
      const res = await fetch(FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      applyFullCloudSnapshot(data);
      if (manualTrigger) safeToast('✓ Đã tải dữ liệu mới nhất từ Cloud!');
    } catch (err) {
      updateCloudSyncBadge('Offline (dùng dữ liệu máy)', 'error');
      if (manualTrigger) safeToast('Không tải được từ Cloud! Hãy kiểm tra mạng.');
    }
  }

  /**
   * Tự động gắn móc theo dõi các hàm lưu trữ có sẵn trong index.html để tự đẩy lên Firebase.
   */
  function hookExistingSaveFunctions() {
    const mappings = [
      { fnName: 'savePresetsToStorage', section: 'presets', getter: function () { return typeof userPresets !== 'undefined' ? userPresets : {}; }, allowCustomer: false },
      { fnName: 'saveProfitRulesToStorage', section: 'profitRules', getter: function () { return typeof profitRules !== 'undefined' ? profitRules : {}; }, allowCustomer: false },
      { fnName: 'saveStoreInfoToStorage', section: 'storeInfo', getter: function () { return typeof storeInfo !== 'undefined' ? storeInfo : {}; }, allowCustomer: false },
      { fnName: 'savePriceListToStorage', section: 'prices', getter: function () { return typeof storePriceList !== 'undefined' ? storePriceList : []; }, allowCustomer: false },
      { fnName: 'saveProductsToStorage', section: 'products', getter: function () { return typeof storeProducts !== 'undefined' ? storeProducts : []; }, allowCustomer: false },
      { fnName: 'saveKnowledgeToStorage', section: 'knowledge', getter: function () { return typeof storeKnowledgeList !== 'undefined' ? storeKnowledgeList : []; }, allowCustomer: false },
      { fnName: 'saveApprovedVipCustomers', section: 'approvedCustomers', getter: function () { return typeof getApprovedVipCustomers === 'function' ? getApprovedVipCustomers() : []; }, allowCustomer: true }
    ];

    mappings.forEach(function (item) {
      const originalFn = window[item.fnName];
      if (typeof originalFn !== 'function' || originalFn.__firebaseHooked) return;

      const wrappedFn = function () {
        const result = originalFn.apply(this, arguments);
        syncSectionToFirebase(item.section, item.getter(), item.allowCustomer);
        return result;
      };
      wrappedFn.__firebaseHooked = true;
      window[item.fnName] = wrappedFn;
    });
  }

  /**
   * Mở kết nối lắng nghe thời gian thực (SSE) kèm cơ chế tự kết nối lại khi mất mạng.
   */
  function startFirebaseRealtimeSync() {
    fetchAllDataFromFirebase(false);

    if (fallbackPollTimer) clearInterval(fallbackPollTimer);
    fallbackPollTimer = setInterval(function () {
      if (!sseConnected && navigator.onLine && document.visibilityState === 'visible') {
        fetchAllDataFromFirebase(false);
      }
    }, 10000);

    if (typeof EventSource === 'undefined') return;
    if (firebaseEventSource) {
      try { firebaseEventSource.close(); } catch (e) {}
    }

    try {
      firebaseEventSource = new EventSource(FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '.json');

      firebaseEventSource.onopen = function () {
        sseConnected = true;
      };

      firebaseEventSource.addEventListener('put', function (ev) {
        sseConnected = true;
        try {
          const payload = JSON.parse(ev.data);
          if (!payload) return;
          if (payload.path === '/') {
            applyFullCloudSnapshot(payload.data);
          } else {
            const cleanPath = String(payload.path || '').replace(/^\//, '');
            const section = cleanPath.split('/')[0];
            if (cleanPath === section) {
              applyCloudSection(section, payload.data);
              const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
              updateCloudSyncBadge('✓ Đồng bộ ' + nowTime, 'ok');
            } else {
              fetchAllDataFromFirebase(false);
            }
          }
        } catch (e) {}
      });

      firebaseEventSource.addEventListener('patch', function (ev) {
        sseConnected = true;
        try {
          const payload = JSON.parse(ev.data);
          if (payload && payload.path === '/' && payload.data && typeof payload.data === 'object') {
            Object.keys(payload.data).forEach(function (k) {
              applyCloudSection(k, payload.data[k]);
            });
            const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
            updateCloudSyncBadge('✓ Đồng bộ ' + nowTime, 'ok');
          } else {
            fetchAllDataFromFirebase(false);
          }
        } catch (e) {}
      });

      firebaseEventSource.onerror = function () {
        sseConnected = false;
        try { firebaseEventSource.close(); } catch (e) {}
        firebaseEventSource = null;
        if (firebaseReconnectTimer) clearTimeout(firebaseReconnectTimer);
        firebaseReconnectTimer = setTimeout(function () {
          if (navigator.onLine) startFirebaseRealtimeSync();
        }, 5000);
      };
    } catch (e) {
      sseConnected = false;
    }
  }

  function bootCloudSync() {
    hookExistingSaveFunctions();
    injectCloudSyncUI();
    setTimeout(startFirebaseRealtimeSync, 150);
  }

  // Cho phép gọi trực tiếp từ giao diện nếu cần
  window.pushAllDataToFirebase = pushAllDataToFirebase;
  window.fetchAllDataFromFirebase = fetchAllDataFromFirebase;

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      fetchAllDataFromFirebase(false);
      if (!firebaseEventSource && navigator.onLine) {
        startFirebaseRealtimeSync();
      }
    }
  });

  window.addEventListener('online', function () {
    startFirebaseRealtimeSync();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCloudSync);
  } else {
    bootCloudSync();
  }
})();
