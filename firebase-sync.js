/**
 * NTT Store - Module đồng bộ dữ liệu thời gian thực qua Firebase Realtime Database (Bảo mật Mức 2)
 * - App Khách (?khach=1): Đọc dữ liệu thời gian thực tự do, giữ nguyên phần đăng nhập VIP bằng SĐT.
 * - App Shop: Đăng nhập 1 lần bằng tài khoản Chủ Shop (Email/Mật khẩu) để có quyền ghi dữ liệu lên Cloud.
 */
(function () {
  'use strict';

  const FIREBASE_DB_URL = 'https://ntt-store-44e54-default-rtdb.asia-southeast1.firebasedatabase.app';
  const FIREBASE_API_KEY = 'AIzaSyBBTXzFWJMZBQWv0SQRYjgAcR9yuJIz6LY';
  const SHOP_ADMIN_EMAIL = 'nttstore95805@gmail.com';
  const FIREBASE_ROOT_NODE = 'ntt_store_v1';
  const AUTH_STORAGE_KEY = 'ntt_store_fb_auth_v1';

  let isApplyingCloudData = false;
  let firebaseEventSource = null;
  let firebaseReconnectTimer = null;
  let fallbackPollTimer = null;
  let sseConnected = false;
  let lastAuthWarnTime = 0;
  let pendingPushAfterLogin = false;
  let logoutConfirmStep = false;
  let logoutResetTimer = null;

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
   * Đọc phiên đăng nhập Chủ Shop đang lưu trong trình duyệt.
   */
  function getStoredShopAuth() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.refreshToken) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  /**
   * Lưu phiên đăng nhập Chủ Shop vào localStorage để tự nhớ lâu dài.
   */
  function saveShopAuth(authObj) {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authObj));
    } catch (e) {}
    updateShopAuthUI();
  }

  /**
   * Xóa phiên đăng nhập Chủ Shop khỏi trình duyệt.
   */
  function clearShopAuth() {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (e) {}
    updateShopAuthUI();
  }

  /**
   * Dịch mã lỗi Firebase Auth sang tiếng Việt dễ hiểu.
   */
  function translateAuthError(code) {
    const map = {
      INVALID_LOGIN_CREDENTIALS: 'Sai email hoặc mật khẩu chủ Shop!',
      INVALID_PASSWORD: 'Mật khẩu không đúng!',
      EMAIL_NOT_FOUND: 'Không tìm thấy email chủ Shop này!',
      INVALID_EMAIL: 'Định dạng email không hợp lệ!',
      USER_DISABLED: 'Tài khoản này đang bị tạm khóa trên Firebase.',
      TOO_MANY_ATTEMPTS_TRY_LATER: 'Nhập sai quá nhiều lần. Vui lòng đợi vài phút rồi thử lại!'
    };
    return map[code] || ('Đăng nhập thất bại (' + (code || 'Lỗi kết nối') + ').');
  }

  /**
   * Đăng nhập tài khoản Chủ Shop qua Firebase Identity Toolkit REST API.
   */
  async function signInShopAdmin(email, password) {
    const cleanEmail = String(email || '').trim();
    if (!cleanEmail || !password) {
      throw new Error('Vui lòng nhập đầy đủ Email và Mật khẩu!');
    }
    if (cleanEmail.toLowerCase() !== SHOP_ADMIN_EMAIL.toLowerCase()) {
      throw new Error('Chỉ tài khoản Chủ Shop (' + SHOP_ADMIN_EMAIL + ') mới có quyền đồng bộ!');
    }

    const res = await fetch(
      'https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=' + encodeURIComponent(FIREBASE_API_KEY),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          password: password,
          returnSecureToken: true
        })
      }
    );

    const data = await res.json();
    if (!res.ok) {
      const errCode = data && data.error && data.error.message ? data.error.message : '';
      throw new Error(translateAuthError(errCode));
    }

    const expiresInSec = parseInt(data.expiresIn, 10) || 3600;
    const authObj = {
      email: data.email || cleanEmail,
      uid: data.localId || '',
      idToken: data.idToken,
      refreshToken: data.refreshToken,
      expiresAt: Date.now() + expiresInSec * 1000
    };
    saveShopAuth(authObj);
    return authObj;
  }

  /**
   * Tự động gia hạn idToken (mỗi giờ) bằng refreshToken để Shop không phải đăng nhập lại.
   */
  async function refreshShopAuthToken(refreshToken) {
    const res = await fetch(
      'https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(FIREBASE_API_KEY),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(refreshToken)
      }
    );

    const data = await res.json();
    if (!res.ok || !data || !data.id_token) {
      throw new Error('REFRESH_FAILED');
    }

    const current = getStoredShopAuth() || {};
    const expiresInSec = parseInt(data.expires_in, 10) || 3600;
    const updated = {
      email: current.email || SHOP_ADMIN_EMAIL,
      uid: data.user_id || current.uid || '',
      idToken: data.id_token,
      refreshToken: data.refresh_token || refreshToken,
      expiresAt: Date.now() + expiresInSec * 1000
    };
    saveShopAuth(updated);
    return updated.idToken;
  }

  /**
   * Lấy idToken còn hạn để gửi kèm yêu cầu ghi lên Firebase.
   */
  async function getValidAuthToken(forceRefresh) {
    const auth = getStoredShopAuth();
    if (!auth) return null;

    // Nếu token vẫn còn hạn trên 2 phút và không bắt buộc làm mới thì dùng ngay
    if (!forceRefresh && auth.idToken && auth.expiresAt && Date.now() < auth.expiresAt - 120000) {
      return auth.idToken;
    }

    try {
      return await refreshShopAuthToken(auth.refreshToken);
    } catch (e) {
      clearShopAuth();
      return null;
    }
  }

  /**
   * Gửi yêu cầu PUT có xác thực Chủ Shop (tự thử gia hạn token 1 lần nếu gặp 401).
   */
  async function authenticatedFirebasePut(pathSuffix, payloadObj) {
    let token = await getValidAuthToken(false);
    if (!token) {
      const err = new Error('AUTH_REQUIRED');
      err.code = 'AUTH_REQUIRED';
      throw err;
    }

    const buildUrl = function (tk) {
      return FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + pathSuffix + '.json?auth=' + encodeURIComponent(tk);
    };

    let res = await fetch(buildUrl(token), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadObj)
    });

    if (res.status === 401) {
      token = await getValidAuthToken(true);
      if (token) {
        res = await fetch(buildUrl(token), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payloadObj)
        });
      }
    }

    if (res.status === 401 || res.status === 403) {
      clearShopAuth();
      const err = new Error('AUTH_DENIED');
      err.code = 'AUTH_DENIED';
      throw err;
    }

    if (!res.ok) {
      throw new Error('HTTP ' + res.status);
    }
    return res;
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
    } else if (type === 'warn') {
      el.className += 'bg-amber-50 text-amber-700 border-amber-200';
    } else {
      el.className += 'bg-sky-50 text-sky-700 border-sky-200';
    }
  }

  /**
   * Cập nhật khu vực hiển thị trạng thái đăng nhập Chủ Shop.
   */
  function updateShopAuthUI() {
    const loggedOutBox = document.getElementById('shop-cloud-auth-logged-out');
    const loggedInBox = document.getElementById('shop-cloud-auth-logged-in');
    const emailLabel = document.getElementById('shop-cloud-auth-email');
    const auth = getStoredShopAuth();

    if (loggedOutBox && loggedInBox) {
      if (auth) {
        loggedOutBox.classList.add('hidden');
        loggedInBox.classList.remove('hidden');
        if (emailLabel) emailLabel.textContent = auth.email || SHOP_ADMIN_EMAIL;
      } else {
        loggedOutBox.classList.remove('hidden');
        loggedInBox.classList.add('hidden');
      }
    }
  }

  /**
   * Mở hộp thoại đăng nhập Chủ Shop.
   */
  function openShopAuthModal(pushAfterLogin) {
    if (isCustomerMode()) return;
    pendingPushAfterLogin = Boolean(pushAfterLogin);
    ensureShopAuthModal();

    const modal = document.getElementById('modal-shop-cloud-auth');
    const emailInput = document.getElementById('input-shop-cloud-email');
    const passInput = document.getElementById('input-shop-cloud-pass');
    const errorBox = document.getElementById('shop-cloud-auth-error');

    if (emailInput && !emailInput.value) {
      emailInput.value = SHOP_ADMIN_EMAIL;
    }
    if (passInput) passInput.value = '';
    if (errorBox) {
      errorBox.textContent = '';
      errorBox.classList.add('hidden');
    }
    if (modal) {
      modal.classList.remove('hidden');
      setTimeout(function () {
        if (passInput) passInput.focus();
      }, 80);
    }
  }

  /**
   * Đóng hộp thoại đăng nhập Chủ Shop.
   */
  function closeShopAuthModal() {
    const modal = document.getElementById('modal-shop-cloud-auth');
    if (modal) modal.classList.add('hidden');
  }

  /**
   * Khởi tạo hộp thoại đăng nhập Chủ Shop (tự chèn vào DOM, không cần sửa index.html).
   */
  function ensureShopAuthModal() {
    if (document.getElementById('modal-shop-cloud-auth')) return;

    const modal = document.createElement('div');
    modal.id = 'modal-shop-cloud-auth';
    modal.className = 'hidden fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm';
    modal.innerHTML =
      '<div class="w-full max-w-sm rounded-2xl bg-white text-slate-800 shadow-2xl border border-slate-200 overflow-hidden">' +
        '<div class="px-4 py-3 bg-gradient-to-r from-sky-600 to-blue-700 text-white flex items-center justify-between">' +
          '<div>' +
            '<h3 class="font-extrabold text-sm">🔐 Đăng nhập Chủ Shop</h3>' +
            '<p class="text-[11px] text-sky-100">Đăng nhập 1 lần để bật đồng bộ bảo mật Mức 2</p>' +
          '</div>' +
          '<button type="button" id="btn-close-shop-cloud-modal" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-base flex items-center justify-center">×</button>' +
        '</div>' +
        '<form id="form-shop-cloud-auth" class="p-4 space-y-3">' +
          '<div class="space-y-1">' +
            '<label class="block text-[11px] font-bold text-slate-600">Email Chủ Shop</label>' +
            '<input type="email" id="input-shop-cloud-email" required autocomplete="username" value="' + SHOP_ADMIN_EMAIL + '" class="w-full h-10 px-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500" />' +
          '</div>' +
          '<div class="space-y-1">' +
            '<label class="block text-[11px] font-bold text-slate-600">Mật khẩu Firebase</label>' +
            '<div class="relative">' +
              '<input type="password" id="input-shop-cloud-pass" required autocomplete="current-password" placeholder="Nhập mật khẩu bạn đã tạo..." class="w-full h-10 pl-3 pr-14 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-500" />' +
              '<button type="button" id="btn-toggle-shop-cloud-pass" class="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-[11px] font-bold text-sky-700 hover:bg-sky-50 rounded-lg">Hiện</button>' +
            '</div>' +
          '</div>' +
          '<div id="shop-cloud-auth-error" class="hidden text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2"></div>' +
          '<button type="submit" id="btn-submit-shop-cloud-auth" class="w-full h-10 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white font-extrabold text-xs shadow-sm transition">' +
            'Đăng nhập & Kích hoạt đồng bộ' +
          '</button>' +
          '<p class="text-[10px] text-slate-500 text-center leading-relaxed">' +
            'Trình duyệt sẽ tự ghi nhớ phiên đăng nhập trên máy Shop này. App Khách vẫn xem bảng giá và đăng nhập VIP bằng SĐT bình thường.' +
          '</p>' +
        '</form>' +
      '</div>';

    document.body.appendChild(modal);

    // Đóng khi bấm nền mờ hoặc nút X
    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) closeShopAuthModal();
    });
    const closeBtn = document.getElementById('btn-close-shop-cloud-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeShopAuthModal);

    // Nút hiện / ẩn mật khẩu
    const togglePassBtn = document.getElementById('btn-toggle-shop-cloud-pass');
    const passInput = document.getElementById('input-shop-cloud-pass');
    if (togglePassBtn && passInput) {
      togglePassBtn.addEventListener('click', function () {
        const isHidden = passInput.type === 'password';
        passInput.type = isHidden ? 'text' : 'password';
        togglePassBtn.textContent = isHidden ? 'Ẩn' : 'Hiện';
      });
    }

    // Xử lý bấm nút đăng nhập
    const form = document.getElementById('form-shop-cloud-auth');
    if (form) {
      form.addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const emailEl = document.getElementById('input-shop-cloud-email');
        const passEl = document.getElementById('input-shop-cloud-pass');
        const errEl = document.getElementById('shop-cloud-auth-error');
        const submitBtn = document.getElementById('btn-submit-shop-cloud-auth');

        if (errEl) {
          errEl.textContent = '';
          errEl.classList.add('hidden');
        }
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Đang xác thực...';
        }

        try {
          await signInShopAdmin(emailEl ? emailEl.value : '', passEl ? passEl.value : '');
          closeShopAuthModal();
          safeToast('🛡️ Đăng nhập Chủ Shop thành công! Đã bật đồng bộ Cloud.');
          updateCloudSyncBadge('✓ Đã xác thực Shop', 'ok');

          if (pendingPushAfterLogin) {
            pendingPushAfterLogin = false;
            pushAllDataToFirebase(true);
          } else {
            fetchAllDataFromFirebase(false);
          }
        } catch (err) {
          if (errEl) {
            errEl.textContent = err && err.message ? err.message : 'Đăng nhập thất bại!';
            errEl.classList.remove('hidden');
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Đăng nhập & Kích hoạt đồng bộ';
          }
        }
      });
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
   * Tự động chèn khung điều khiển Đồng bộ Cloud & Đăng nhập Chủ Shop vào mục Tiện ích & Bảo mật.
   */
  function injectCloudSyncUI() {
    if (isCustomerMode()) return;
    if (document.getElementById('cloud-sync-status-badge')) return;
    const aiStatusEl = document.getElementById('ai-config-status-text');
    if (!aiStatusEl || !aiStatusEl.parentElement || !aiStatusEl.parentElement.parentElement) return;

    const container = document.createElement('div');
    container.id = 'shop-cloud-sync-panel';
    container.className = 'pt-2 border-t border-slate-200/80 space-y-2';
    container.innerHTML =
      '<div class="flex items-center justify-between gap-2 text-[11px]">' +
        '<span class="font-extrabold text-slate-800">☁️ Đồng bộ Cloud (Mức 2)</span>' +
        '<span id="cloud-sync-status-badge" class="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200 font-extrabold text-[10px]">Đang kết nối...</span>' +
      '</div>' +
      '<div id="shop-cloud-auth-logged-out" class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2">' +
        '<p class="text-[11px] font-semibold text-amber-800 leading-snug">' +
          '🔒 Đăng nhập tài khoản Chủ Shop 1 lần để mọi thay đổi giá & sản phẩm tự đẩy sang App Khách.' +
        '</p>' +
        '<button type="button" id="btn-open-shop-cloud-login" class="w-full h-9 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-extrabold text-[11px] transition">' +
          '🔐 Đăng nhập Chủ Shop' +
        '</button>' +
      '</div>' +
      '<div id="shop-cloud-auth-logged-in" class="hidden flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px]">' +
        '<span class="font-bold text-emerald-800 truncate">🛡️ <span id="shop-cloud-auth-email">' + SHOP_ADMIN_EMAIL + '</span></span>' +
        '<button type="button" id="btn-shop-cloud-logout" class="shrink-0 px-2 py-0.5 rounded-lg bg-white hover:bg-rose-50 text-rose-600 border border-rose-200 font-extrabold text-[10px] transition">Đăng xuất</button>' +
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
    updateShopAuthUI();

    const loginBtn = document.getElementById('btn-open-shop-cloud-login');
    const logoutBtn = document.getElementById('btn-shop-cloud-logout');
    const pushBtn = document.getElementById('btn-cloud-push-all');
    const fetchBtn = document.getElementById('btn-cloud-fetch-all');

    if (loginBtn) {
      loginBtn.addEventListener('click', function () {
        openShopAuthModal(false);
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        if (!logoutConfirmStep) {
          logoutConfirmStep = true;
          logoutBtn.textContent = 'Xác nhận thoát?';
          if (logoutResetTimer) clearTimeout(logoutResetTimer);
          logoutResetTimer = setTimeout(function () {
            logoutConfirmStep = false;
            logoutBtn.textContent = 'Đăng xuất';
          }, 3500);
          return;
        }
        logoutConfirmStep = false;
        logoutBtn.textContent = 'Đăng xuất';
        clearShopAuth();
        updateCloudSyncBadge('🔒 Đã đăng xuất', 'warn');
        safeToast('Đã đăng xuất tài khoản đồng bộ Chủ Shop.');
      });
    }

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
  async function syncSectionToFirebase(section, data) {
    if (isApplyingCloudData) return;
    if (isCustomerMode()) return;

    try {
      updateCloudSyncBadge('Đang đồng bộ...', 'loading');
      await authenticatedFirebasePut('/' + section, encodeForFirebase(data));
      const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      updateCloudSyncBadge('✓ Đã đồng bộ ' + nowTime, 'ok');
    } catch (err) {
      if (err && (err.code === 'AUTH_REQUIRED' || err.code === 'AUTH_DENIED')) {
        updateCloudSyncBadge('🔒 Cần đăng nhập Shop', 'warn');
        const now = Date.now();
        if (now - lastAuthWarnTime > 8000) {
          lastAuthWarnTime = now;
          safeToast('🔒 Đã lưu tại máy! Hãy đăng nhập Chủ Shop ở cuối Trang chủ để đồng bộ Cloud.');
        }
      } else {
        updateCloudSyncBadge('Offline (lưu máy)', 'error');
      }
    }
  }

  /**
   * Đẩy toàn bộ dữ liệu hiện tại của Shop lên Firebase.
   */
  async function pushAllDataToFirebase(manualTrigger) {
    if (isCustomerMode()) return;

    const auth = getStoredShopAuth();
    if (!auth) {
      updateCloudSyncBadge('🔒 Chưa đăng nhập Shop', 'warn');
      if (manualTrigger) {
        openShopAuthModal(true);
      }
      return;
    }

    try {
      updateCloudSyncBadge('Đang đẩy Cloud...', 'loading');
      const payload = {
        storeInfo: typeof storeInfo !== 'undefined' ? storeInfo : {},
        prices: encodeForFirebase(typeof storePriceList !== 'undefined' ? storePriceList : []),
        products: encodeForFirebase(typeof storeProducts !== 'undefined' ? storeProducts : []),
        knowledge: encodeForFirebase(typeof storeKnowledgeList !== 'undefined' ? storeKnowledgeList : []),
        approvedCustomers: encodeForFirebase(
          cells: encodeForFirebase(typeof storeCellLibrary !== 'undefined' ? storeCellLibrary : []),
          typeof getApprovedVipCustomers === 'function' ? getApprovedVipCustomers() : []
        ),
        profitRules: typeof profitRules !== 'undefined' ? profitRules : {},
        presets: typeof userPresets !== 'undefined' ? userPresets : {},
        updatedAt: Date.now()
      };

      await authenticatedFirebasePut('', payload);
      const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      updateCloudSyncBadge('✓ Đã đẩy ' + nowTime, 'ok');
      if (manualTrigger) safeToast('☁️ Đã đẩy toàn bộ dữ liệu Shop lên Cloud!');
    } catch (err) {
      if (err && (err.code === 'AUTH_REQUIRED' || err.code === 'AUTH_DENIED')) {
        updateCloudSyncBadge('🔒 Phiên hết hạn', 'warn');
        if (manualTrigger) {
          safeToast('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại Chủ Shop!');
          openShopAuthModal(true);
        }
      } else {
        updateCloudSyncBadge('Lỗi kết nối Cloud', 'error');
        if (manualTrigger) safeToast('Không kết nối được Firebase! Hãy kiểm tra mạng.');
      }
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
      } else if (section === 'cells' && val !== null) {
        if (typeof storeCellLibrary !== 'undefined') {
          storeCellLibrary = normalizeFirebaseArray(val);
          if (typeof STORAGE_KEYS !== 'undefined' && STORAGE_KEYS.CELLS) {
            localStorage.setItem(STORAGE_KEYS.CELLS, JSON.stringify(storeCellLibrary));
          }
          if (typeof renderCellLibrary === 'function') renderCellLibrary();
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
   * Áp dụng toàn bộ dữ liệu tải về từ Cloud.
   */
  function applyFullCloudSnapshot(data) {
    if (!data || typeof data !== 'object') {
      if (!isCustomerMode()) {
        if (getStoredShopAuth()) {
          pushAllDataToFirebase(false);
        } else {
          updateCloudSyncBadge('🔒 Đăng nhập để đẩy Cloud', 'warn');
        }
      } else {
        updateCloudSyncBadge('✓ Đã kết nối Cloud', 'ok');
      }
      return;
    }

    ['storeInfo', 'prices', 'products', 'knowledge', 'cells', 'approvedCustomers', 'profitRules', 'presets'].forEach(function (sec) {
      if (Object.prototype.hasOwnProperty.call(data, sec)) {
        applyCloudSection(sec, data[sec]);
      }
    });

    const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    if (!isCustomerMode() && !getStoredShopAuth()) {
      updateCloudSyncBadge('🔒 Đọc Cloud ' + nowTime, 'warn');
    } else {
      updateCloudSyncBadge('✓ Đồng bộ ' + nowTime, 'ok');
    }
  }

  /**
   * Tải toàn bộ dữ liệu mới nhất từ Firebase (chế độ đọc công khai, không cần đăng nhập).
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
      { fnName: 'savePresetsToStorage', section: 'presets', getter: function () { return typeof userPresets !== 'undefined' ? userPresets : {}; } },
      { fnName: 'saveProfitRulesToStorage', section: 'profitRules', getter: function () { return typeof profitRules !== 'undefined' ? profitRules : {}; } },
      { fnName: 'saveStoreInfoToStorage', section: 'storeInfo', getter: function () { return typeof storeInfo !== 'undefined' ? storeInfo : {}; } },
      { fnName: 'savePriceListToStorage', section: 'prices', getter: function () { return typeof storePriceList !== 'undefined' ? storePriceList : []; } },
      { fnName: 'saveProductsToStorage', section: 'products', getter: function () { return typeof storeProducts !== 'undefined' ? storeProducts : []; } },
      { fnName: 'saveKnowledgeToStorage', section: 'knowledge', getter: function () { return typeof storeKnowledgeList !== 'undefined' ? storeKnowledgeList : []; } },
      { fnName: 'saveCellLibraryToStorage', section: 'cells', getter: function () { return typeof storeCellLibrary !== 'undefined' ? storeCellLibrary : []; } },
      { fnName: 'saveApprovedVipCustomers', section: 'approvedCustomers', getter: function () { return typeof getApprovedVipCustomers === 'function' ? getApprovedVipCustomers() : []; } }
    ];

    mappings.forEach(function (item) {
      const originalFn = window[item.fnName];
      if (typeof originalFn !== 'function' || originalFn.__firebaseHooked) return;

      const wrappedFn = function () {
        const result = originalFn.apply(this, arguments);
        syncSectionToFirebase(item.section, item.getter());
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
              updateCloudSyncBadge(
                !isCustomerMode() && !getStoredShopAuth() ? '🔒 Đọc Cloud ' + nowTime : '✓ Đồng bộ ' + nowTime,
                !isCustomerMode() && !getStoredShopAuth() ? 'warn' : 'ok'
              );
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
            updateCloudSyncBadge(
              !isCustomerMode() && !getStoredShopAuth() ? '🔒 Đọc Cloud ' + nowTime : '✓ Đồng bộ ' + nowTime,
              !isCustomerMode() && !getStoredShopAuth() ? 'warn' : 'ok'
            );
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
  window.openShopCloudAuthModal = openShopAuthModal;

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
