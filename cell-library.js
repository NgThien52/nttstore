/**
 * NTT Store - Module Thư viện Thông tin Cell Pin (cell-library.js)
 * - Hiển thị dạng tab "Cell pin" ngay trên thanh điều hướng cùng hệ thống với index.html
 * - Tự động đồng bộ 2 chiều qua Firebase Realtime Database (nhánh ntt_store_v1/cells)
 * - Có bộ lọc Hãng SX, Dòng xả, Dung lượng số chẵn, Size; So sánh 2 cell; Nén ảnh tự động
 * - Phân quyền rõ ràng: App Shop thêm/sửa/xóa; App Khách kiểm tra VIP & ẩn nút chỉnh sửa
 */
(function () {
  'use strict';

  const FIREBASE_DB_URL = 'https://ntt-store-44e54-default-rtdb.asia-southeast1.firebasedatabase.app';
  const FIREBASE_ROOT_NODE = 'ntt_store_v1';
  const CELLS_SECTION = 'cells';
  const STORAGE_KEY = 'ntt_store_cell_library_v1';
  const TAB_ID = 'ntt-cl-tab-view';
  const TAB_BTN_ID = 'ntt-cl-bottom-tab-btn';

  const DEFAULT_CELLS = [
    {
      id: 'cell_samsung_25r',
      name: 'Samsung INR18650-25R',
      shortName: 'Samsung 25R',
      brand: 'Samsung',
      size: '18650',
      capacityMah: 2500,
      dischargeContA: 20,
      dischargePulseA: 30,
      irMin: 12,
      irMax: 14,
      irText: '12 – 14 mΩ',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 1.25A • Nhanh 4A',
      chemistry: 'INR (Li-ion)',
      weight: '45g',
      cycleLife: '≥ 250 chu kỳ xả sâu',
      origin: 'Hàn Quốc / Malaysia (Vỏ xanh lá)',
      wrapColor: '#16a34a',
      image: '',
      shopNote: 'Cell quốc dân cực bền bỉ, ít tụt áp, tuổi thọ cao. Rất hợp đóng pin 10S - 15S cho máy khoan, bắn vít và máy công cụ phổ thông.'
    },
    {
      id: 'cell_eve_25p',
      name: 'EVE INR18650-25P',
      shortName: 'EVE 25P',
      brand: 'EVE',
      size: '18650',
      capacityMah: 2500,
      dischargeContA: 30,
      dischargePulseA: 45,
      irMin: 11,
      irMax: 13,
      irText: '11 – 13 mΩ',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 1.25A • Nhanh 5A',
      chemistry: 'INR (Xả cao)',
      weight: '46g',
      cycleLife: '≥ 300 chu kỳ',
      origin: 'Trung Quốc chính hãng EVE (Vỏ xanh ngọc)',
      wrapColor: '#0d9488',
      image: '',
      shopNote: 'Dòng xả liên tục 30A mạnh mẽ hơn 25R, giữ áp tốt khi tải nặng như cưa đĩa mini, máy mài hoặc siết bu lông lực lớn.'
    },
    {
      id: 'cell_sony_vtc6',
      name: 'Sony / Murata US18650VTC6',
      shortName: 'Sony VTC6',
      brand: 'Sony / Murata',
      size: '18650',
      capacityMah: 3000,
      dischargeContA: 15,
      dischargePulseA: 30,
      irMin: 14,
      irMax: 18,
      irText: '14 – 18 mΩ',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 1.5A • Nhanh 5A',
      chemistry: 'INR (Dung lượng cao)',
      weight: '46.6g',
      cycleLife: '≥ 300 chu kỳ',
      origin: 'Nhật Bản / Malaysia (Vỏ xanh rêu nhạt)',
      wrapColor: '#15803d',
      image: '',
      shopNote: 'Dung lượng 3000mAh cho thời gian chạy lâu hơn hẳn dòng 2500mAh. Phù hợp máy khoan vít nhẹ, đèn pin, quạt và thiết bị cần chạy bền bỉ.'
    },
    {
      id: 'cell_eve_20p',
      name: 'EVE INR18650-20P',
      shortName: 'EVE 20P',
      brand: 'EVE',
      size: '18650',
      capacityMah: 2000,
      dischargeContA: 30,
      dischargePulseA: 45,
      irMin: 10,
      irMax: 12,
      irText: '10 – 12 mΩ',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 1.0A • Nhanh 4A',
      chemistry: 'INR (Xả siêu cao)',
      weight: '45g',
      cycleLife: '≥ 300 chu kỳ',
      origin: 'Trung Quốc chính hãng EVE (Vỏ xanh đậm)',
      wrapColor: '#0284c7',
      image: '',
      shopNote: 'Nội trở thấp, xả 30A mát cell, giá kinh tế cho các bộ pin cần dòng xả khỏe mà vẫn tối ưu chi phí.'
    },
    {
      id: 'cell_lishen_lr1865la',
      name: 'Lishen LR1865LA 2000mAh',
      shortName: 'Lishen 2000mAh',
      brand: 'Lishen',
      size: '18650',
      capacityMah: 2000,
      dischargeContA: 20,
      dischargePulseA: 30,
      irMin: 13,
      irMax: 16,
      irText: '13 – 16 mΩ',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 1.0A • Nhanh 4A',
      chemistry: 'INR (Li-ion)',
      weight: '45g',
      cycleLife: '≥ 250 chu kỳ',
      origin: 'Trung Quốc chính hãng Lishen (Vỏ xám bạc)',
      wrapColor: '#64748b',
      image: '',
      shopNote: 'Lựa chọn tiết kiệm cho pin máy khoan bắn vít gia đình, đèn chiếu sáng, quạt mini hoặc pin dự phòng tải vừa.'
    },
    {
      id: 'cell_samsung_40t',
      name: 'Samsung INR21700-40T',
      shortName: 'Samsung 40T',
      brand: 'Samsung',
      size: '21700',
      capacityMah: 4000,
      dischargeContA: 35,
      dischargePulseA: 45,
      irMin: 11,
      irMax: 14,
      irText: '11 – 14 mΩ',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 2.0A • Nhanh 6A',
      chemistry: 'INR (21700 Xả cao)',
      weight: '67g',
      cycleLife: '≥ 250 chu kỳ',
      origin: 'Hàn Quốc / Malaysia (Vỏ xanh xám)',
      wrapColor: '#0f766e',
      image: '',
      shopNote: 'Vừa dung lượng lớn 4000mAh vừa xả liên tục tới 35A. Chạy khỏe và lâu trên máy mài góc, máy cắt, máy đục, bu lông tải lớn.'
    },
    {
      id: 'cell_molicel_p42a',
      name: 'Molicel INR21700-P42A',
      shortName: 'Molicel P42A',
      brand: 'Molicel',
      size: '21700',
      capacityMah: 4200,
      dischargeContA: 45,
      dischargePulseA: 60,
      irMin: 9,
      irMax: 11,
      irText: '9 – 11 mΩ',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 4.2A • Nhanh 8.4A',
      chemistry: 'INR (21700 Siêu xả)',
      weight: '70g',
      cycleLife: '≥ 500 chu kỳ',
      origin: 'Đài Loan chính hãng Molicel (Vỏ xám trắng)',
      wrapColor: '#475569',
      image: '',
      shopNote: 'Dòng xả thực 45A liên tục, nội trở siêu thấp dưới 11mΩ. Chuyên đóng pin siêu tải cho máy công cụ hạng nặng.'
    }
  ];

  // ===== TRẠNG THÁI ỨNG DỤNG =====
  let cellsList = [];
  let isTabOpen = false;
  let searchQuery = '';
  let filterSize = 'ALL';
  let filterBrand = 'ALL';
  let filterNeed = 'ALL';
  let filterCap = 'ALL';
  let sortBy = 'DEFAULT';
  let compareIds = [];
  let editingCellId = null;
  let formImageData = '';
  let isApplyingCloudCells = false;
  let cellEventSource = null;
  let cellReconnectTimer = null;
  let pendingDeleteCellId = null;
  let pendingDeleteTimer = null;

  // ===== TIỆN ÍCH CHUNG =====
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

  function hasVipAccess() {
    if (!isCustomerMode()) return true;
    try {
      if (typeof isCustomerVipUnlocked === 'function') {
        return Boolean(isCustomerVipUnlocked());
      }
      if (typeof customerVipSession !== 'undefined' && customerVipSession) {
        if (!customerVipSession.expiresAt || Date.now() < customerVipSession.expiresAt) {
          return true;
        }
      }
      if (typeof getCustomerVipSession === 'function') {
        const sess = getCustomerVipSession();
        if (sess && (!sess.expiresAt || Date.now() < sess.expiresAt)) {
          return true;
        }
      }
    } catch (e) {}
    return false;
  }

  function isDarkModeActive() {
    try {
      if (document.body && document.body.classList.contains('dark-workshop')) return true;
      if (document.documentElement && document.documentElement.classList.contains('dark-workshop')) return true;
      if (typeof isDarkWorkshopMode !== 'undefined' && isDarkWorkshopMode) return true;
    } catch (e) {}
    return false;
  }

  function escapeHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeToast(msg) {
    try {
      if (typeof showToast === 'function') {
        showToast(msg);
      }
    } catch (e) {}
  }

  function getStoredShopAuth() {
    try {
      const raw = localStorage.getItem('ntt_store_fb_auth_v1');
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.refreshToken ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  function getCellIrDisplay(cell) {
    if (cell.irText && String(cell.irText).trim()) return String(cell.irText).trim();
    const min = parseFloat(cell.irMin);
    const max = parseFloat(cell.irMax);
    if (!isNaN(min) && !isNaN(max) && min !== max) return min + ' – ' + max + ' mΩ';
    if (!isNaN(min)) return min + ' mΩ';
    return '—';
  }

  // ===== LƯU TRỮ & ĐỒNG BỘ FIREBASE =====
  function normalizeCellsArray(raw) {
    if (!raw || raw === false) return [];
    let arr = [];
    if (Array.isArray(raw)) {
      arr = raw.filter(function (x) { return x && typeof x === 'object'; });
    } else if (typeof raw === 'object') {
      arr = Object.values(raw).filter(function (x) { return x && typeof x === 'object'; });
    }
    return arr.map(function (c, idx) {
      return {
        id: String(c.id || ('cell_' + idx + '_' + Date.now())),
        name: String(c.name || 'Cell Pin'),
        shortName: String(c.shortName || c.name || 'Cell Pin'),
        brand: String(c.brand || 'Khác'),
        size: String(c.size || '18650'),
        capacityMah: parseFloat(c.capacityMah) || 0,
        dischargeContA: parseFloat(c.dischargeContA) || 0,
        dischargePulseA: parseFloat(c.dischargePulseA) || 0,
        irMin: c.irMin !== '' && c.irMin !== undefined && c.irMin !== null ? parseFloat(c.irMin) : '',
        irMax: c.irMax !== '' && c.irMax !== undefined && c.irMax !== null ? parseFloat(c.irMax) : '',
        irText: String(c.irText || ''),
        voltage: String(c.voltage || '3.6V (Sạc 4.2V • Xả ngắt 2.5V)'),
        chargeSpec: String(c.chargeSpec || 'Chuẩn 1.5A'),
        chemistry: String(c.chemistry || 'INR'),
        weight: String(c.weight || ''),
        cycleLife: String(c.cycleLife || ''),
        origin: String(c.origin || ''),
        wrapColor: String(c.wrapColor || '#0d9488'),
        image: String(c.image || ''),
        shopNote: String(c.shopNote || '')
      };
    });
  }

  function saveCellsLocal(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function loadCellsLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return normalizeCellsArray(parsed);
      }
    } catch (e) {}
    return DEFAULT_CELLS.slice();
  }

  function updateCloudBadge(text, state) {
    const badge = document.getElementById('ntt-cl-cloud-badge');
    if (!badge) return;
    badge.textContent = text;
    badge.className = 'ntt-cl-cloud-badge is-' + (state || 'ok');
  }

  async function getShopAuthTokenForCells() {
    const auth = getStoredShopAuth();
    if (!auth) return null;
    if (auth.idToken && auth.expiresAt && Date.now() < auth.expiresAt - 120000) {
      return auth.idToken;
    }
    try {
      const apiKey = 'AIzaSyBBTXzFWJMZBQWv0SQRYjgAcR9yuJIz6LY';
      const res = await fetch('https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(apiKey), {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(auth.refreshToken)
      });
      const data = await res.json();
      if (!res.ok || !data || !data.id_token) return null;
      const expiresInSec = parseInt(data.expires_in, 10) || 3600;
      const updated = Object.assign({}, auth, {
        idToken: data.id_token,
        refreshToken: data.refresh_token || auth.refreshToken,
        expiresAt: Date.now() + expiresInSec * 1000
      });
      localStorage.setItem('ntt_store_fb_auth_v1', JSON.stringify(updated));
      return updated.idToken;
    } catch (e) {
      return null;
    }
  }

  async function syncCellsToCloud(list, notifyUser) {
    if (isApplyingCloudCells) return;
    if (isCustomerMode()) return;

    const token = await getShopAuthTokenForCells();
    if (!token) {
      updateCloudBadge('🔒 Đăng nhập Shop để đẩy', 'warn');
      if (notifyUser) {
        safeToast('Đã lưu trên máy! Đăng nhập Chủ Shop ở Trang chủ để đẩy lên Cloud.');
      }
      return;
    }

    try {
      updateCloudBadge('Đang đẩy Cloud...', 'sync');
      const payload = list.length > 0 ? list : false;
      const url = FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '/' + CELLS_SECTION + '.json?auth=' + encodeURIComponent(token);
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      updateCloudBadge('✓ Cloud ' + nowStr, 'ok');
      if (notifyUser) safeToast('☁️ Đã lưu & đồng bộ Thư viện Cell Pin lên Cloud!');
    } catch (e) {
      updateCloudBadge('Lưu máy (lỗi mạng)', 'warn');
      if (notifyUser) safeToast('Đã lưu trên máy; chưa đẩy được lên Cloud do lỗi mạng.');
    }
  }

  function applyIncomingCells(rawVal, isFromCloud) {
    isApplyingCloudCells = true;
    try {
      if (isFromCloud && (rawVal === null || rawVal === undefined)) {
        if (!isCustomerMode() && cellsList.length > 0 && getStoredShopAuth()) {
          syncCellsToCloud(cellsList, false);
        }
        return;
      }
      cellsList = normalizeCellsArray(rawVal);
      saveCellsLocal(cellsList);
      compareIds = compareIds.filter(function (id) {
        return cellsList.some(function (c) { return c.id === id; });
      });
      if (isTabOpen) {
        renderFilters();
        renderCellsGrid();
        updateCompareBar();
      }
    } finally {
      isApplyingCloudCells = false;
    }
  }

  async function fetchCellsFromCloud() {
    try {
      const res = await fetch(FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '/' + CELLS_SECTION + '.json', {
        cache: 'no-store'
      });
      if (!res.ok) return;
      const data = await res.json();
      applyIncomingCells(data, true);
      const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      updateCloudBadge('✓ Cloud ' + nowStr, 'ok');
    } catch (e) {
      updateCloudBadge('Dùng dữ liệu máy', 'warn');
    }
  }

  function startCellsRealtimeListener() {
    fetchCellsFromCloud();
    if (typeof EventSource === 'undefined') return;
    if (cellEventSource) {
      try { cellEventSource.close(); } catch (e) {}
      cellEventSource = null;
    }
    try {
      const url = FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '/' + CELLS_SECTION + '.json';
      cellEventSource = new EventSource(url);
      cellEventSource.addEventListener('put', function (ev) {
        try {
          const parsed = JSON.parse(ev.data);
          if (!parsed) return;
          if (parsed.path === '/') {
            applyIncomingCells(parsed.data, true);
            const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
            updateCloudBadge('✓ Cloud ' + nowStr, 'ok');
          } else {
            fetchCellsFromCloud();
          }
        } catch (e) {}
      });
      cellEventSource.addEventListener('patch', function () {
        fetchCellsFromCloud();
      });
      cellEventSource.onerror = function () {
        try { cellEventSource.close(); } catch (e) {}
        cellEventSource = null;
        if (cellReconnectTimer) clearTimeout(cellReconnectTimer);
        cellReconnectTimer = setTimeout(function () {
          if (navigator.onLine) startCellsRealtimeListener();
        }, 6000);
      };
    } catch (e) {}
  }

  // ===== NÉN ẢNH TỰ ĐỘNG =====
  function compressImageFile(file, maxSize, quality) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) {
        reject(new Error('Vui lòng chọn tệp hình ảnh (JPG, PNG, WEBP)!'));
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
          let w = img.width;
          let h = img.height;
          if (w > maxSize || h > maxSize) {
            if (w >= h) {
              h = Math.round((h * maxSize) / w);
              w = maxSize;
            } else {
              w = Math.round((w * maxSize) / h);
              h = maxSize;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, w);
          canvas.height = Math.max(1, h);
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          try {
            const dataUrl = canvas.toDataURL('image/jpeg', quality || 0.78);
            resolve(dataUrl);
          } catch (err) {
            reject(new Error('Không thể nén ảnh trên trình duyệt này.'));
          }
        };
        img.onerror = function () {
          reject(new Error('Không đọc được ảnh đã chọn.'));
        };
        img.src = ev.target.result;
      };
      reader.onerror = function () {
        reject(new Error('Lỗi đọc tệp ảnh.'));
      };
      reader.readAsDataURL(file);
    });
  }

  // ===== VẼ HÌNH MINH HỌA CELL PIN =====
  function renderCellVisual(cell, heightPx) {
    const h = heightPx || 128;
    if (cell.image && String(cell.image).trim()) {
      return (
        '<div class="ntt-cl-visual-wrap" style="height:' + h + 'px;">' +
          '<img src="' + escapeHtml(cell.image) + '" alt="' + escapeHtml(cell.shortName || cell.name) + '" class="ntt-cl-real-img" loading="lazy" />' +
        '</div>'
      );
    }
    const baseColor = cell.wrapColor || '#0d9488';
    return (
      '<div class="ntt-cl-visual-wrap" style="height:' + h + 'px;">' +
        '<div class="ntt-cl-mockup-cell" style="background:linear-gradient(135deg, ' + escapeHtml(baseColor) + ' 0%, #0f172a 145%);">' +
          '<div class="ntt-cl-mockup-cap-left"></div>' +
          '<div class="ntt-cl-mockup-body">' +
            '<div class="ntt-cl-mockup-brand">' + escapeHtml(cell.shortName || cell.name) + '</div>' +
            '<div class="ntt-cl-mockup-spec">' + escapeHtml(cell.capacityMah || 0) + 'mAh • ' + escapeHtml(cell.dischargeContA || 0) + 'A</div>' +
            '<div class="ntt-cl-mockup-size">' + escapeHtml(cell.size || '18650') + '</div>' +
          '</div>' +
          '<div class="ntt-cl-mockup-cap-right">+</div>' +
        '</div>' +
      '</div>'
    );
  }

  // ===== CSS GIAO DIỆN (HỖ TRỢ SÁNG & XƯỞNG TỐI) =====
  function injectStyles() {
    if (document.getElementById('ntt-cell-library-styles')) return;

    const style = document.createElement('style');
    style.id = 'ntt-cell-library-styles';
    style.textContent = `
      #${TAB_ID} {
        padding: 12px 12px 96px 12px;
        max-width: 1120px;
        margin: 0 auto;
        box-sizing: border-box;
      }
      .ntt-cl-header-card {
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        border-radius: 20px;
        padding: 14px 16px;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        margin-bottom: 12px;
      }
      .ntt-cl-top-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 12px;
      }
      .ntt-cl-title-wrap {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .ntt-cl-title {
        margin: 0;
        font-size: 17px;
        font-weight: 900;
        color: #0f172a;
        letter-spacing: -0.01em;
      }
      .ntt-cl-count-pill {
        font-size: 11px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        background: #e0f2fe;
        color: #0369a1;
      }
      .ntt-cl-cloud-badge {
        font-size: 10.5px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        border: 1px solid transparent;
      }
      .ntt-cl-cloud-badge.is-ok {
        background: #dcfce7;
        color: #15803d;
        border-color: #bbf7d0;
      }
      .ntt-cl-cloud-badge.is-warn {
        background: #fef3c7;
        color: #b45309;
        border-color: #fde68a;
      }
      .ntt-cl-cloud-badge.is-sync {
        background: #e0f2fe;
        color: #0369a1;
        border-color: #bae6fd;
      }
      .ntt-cl-actions-row {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .ntt-cl-btn {
        border: none;
        border-radius: 12px;
        font-weight: 800;
        font-size: 12px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        transition: transform 0.12s ease, opacity 0.15s ease, background-color 0.15s ease;
      }
      .ntt-cl-btn:active {
        transform: scale(0.97);
      }
      .ntt-cl-btn-primary {
        background: linear-gradient(135deg, #059669, #10b981);
        color: #ffffff;
        padding: 8px 13px;
        box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);
      }
      .ntt-cl-btn-secondary {
        background: #f1f5f9;
        color: #1e293b;
        border: 1px solid #cbd5e1;
        padding: 8px 12px;
      }
      .ntt-cl-btn-secondary.has-items {
        background: #eff6ff;
        color: #1d4ed8;
        border-color: #93c5fd;
      }
      .ntt-cl-search-box {
        position: relative;
        margin-bottom: 12px;
      }
      .ntt-cl-search-input {
        width: 100%;
        height: 40px;
        padding: 0 36px 0 38px;
        border-radius: 13px;
        border: 1.5px solid #cbd5e1;
        background: #f8fafc;
        color: #0f172a;
        font-size: 13px;
        font-weight: 600;
        box-sizing: border-box;
        outline: none;
      }
      .ntt-cl-search-input:focus {
        border-color: #0284c7;
        background: #ffffff;
        box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.14);
      }
      .ntt-cl-search-icon {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 14px;
        pointer-events: none;
      }
      .ntt-cl-clear-search {
        position: absolute;
        right: 8px;
        top: 50%;
        transform: translateY(-50%);
        width: 24px;
        height: 24px;
        border-radius: 999px;
        border: none;
        background: #e2e8f0;
        color: #334155;
        font-weight: 900;
        font-size: 13px;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
      }
      .ntt-cl-clear-search.visible {
        display: inline-flex;
      }

      /* ===== BỘ PHÂN LOẠI CHỈNH CHU ===== */
      .ntt-cl-size-bar {
        display: flex;
        align-items: center;
        gap: 7px;
        flex-wrap: wrap;
        margin-bottom: 11px;
      }
      .ntt-cl-size-pill {
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        color: #334155;
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 11.5px;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: all 0.14s ease;
        white-space: nowrap;
      }
      .ntt-cl-size-pill.active {
        background: linear-gradient(135deg, #0284c7, #2563eb);
        color: #ffffff;
        border-color: transparent;
        box-shadow: 0 3px 10px rgba(37, 99, 235, 0.24);
      }
      .ntt-cl-pill-cnt {
        font-size: 10px;
        font-weight: 800;
        padding: 1px 6px;
        border-radius: 999px;
        background: rgba(15, 23, 42, 0.08);
      }
      .ntt-cl-size-pill.active .ntt-cl-pill-cnt {
        background: rgba(255, 255, 255, 0.24);
        color: #ffffff;
      }

      .ntt-cl-filter-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 9px;
      }
      @media (min-width: 768px) {
        .ntt-cl-filter-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
        }
      }
      .ntt-cl-filter-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .ntt-cl-filter-lbl {
        font-size: 10.5px;
        font-weight: 800;
        color: #475569;
        letter-spacing: 0.02em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .ntt-cl-filter-select {
        width: 100%;
        height: 36px;
        padding: 0 28px 0 10px;
        border-radius: 11px;
        border: 1.5px solid #cbd5e1;
        background-color: #f8fafc;
        color: #0f172a;
        font-size: 12px;
        font-weight: 700;
        outline: none;
        box-sizing: border-box;
        cursor: pointer;
      }
      .ntt-cl-filter-select:focus {
        border-color: #0284c7;
        background-color: #ffffff;
      }
      .ntt-cl-filter-select.is-filtered {
        border-color: #0284c7;
        background-color: #eff6ff;
        color: #1d4ed8;
      }

      .ntt-cl-active-filters {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px dashed #cbd5e1;
      }
      .ntt-cl-active-filters.hidden {
        display: none;
      }
      .ntt-cl-active-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        background: #dbeafe;
        color: #1e40af;
        font-size: 11px;
        font-weight: 800;
      }
      .ntt-cl-active-chip button {
        border: none;
        background: transparent;
        color: inherit;
        font-weight: 900;
        cursor: pointer;
        padding: 0 1px;
        font-size: 12px;
        line-height: 1;
      }
      .ntt-cl-reset-filters-btn {
        margin-left: auto;
        border: 1px solid #fecaca;
        background: #fef2f2;
        color: #dc2626;
        border-radius: 999px;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
      }

      /* ===== LƯỚI THẺ CELL PIN ===== */
      .ntt-cl-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
      }
      @media (min-width: 640px) {
        .ntt-cl-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      @media (min-width: 1024px) {
        .ntt-cl-grid {
          grid-template-columns: repeat(3, 1fr);
        }
      }
      .ntt-cl-card {
        background: #ffffff;
        border: 1.5px solid rgba(15, 23, 42, 0.08);
        border-radius: 20px;
        padding: 14px;
        box-shadow: 0 6px 20px rgba(15, 23, 42, 0.04);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 10px;
        transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .ntt-cl-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 26px rgba(15, 23, 42, 0.08);
      }
      .ntt-cl-card.selected-compare {
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
      }
      .ntt-cl-card-top-badges {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 8px;
      }
      .ntt-cl-size-badge {
        font-size: 11px;
        font-weight: 900;
        padding: 3px 9px;
        border-radius: 8px;
        background: #0f172a;
        color: #ffffff;
      }
      .ntt-cl-chem-badge {
        font-size: 11px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        background: #f1f5f9;
        color: #334155;
      }
      .ntt-cl-visual-wrap {
        width: 100%;
        border-radius: 14px;
        background: #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: 8px;
        box-sizing: border-box;
      }
      .ntt-cl-real-img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        border-radius: 10px;
      }
      .ntt-cl-mockup-cell {
        position: relative;
        height: 74px;
        width: 196px;
        max-width: 100%;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 12px;
        color: #ffffff;
        box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.35), 0 6px 14px rgba(15, 23, 42, 0.22);
      }
      .ntt-cl-mockup-cap-left {
        position: absolute;
        left: -4px;
        top: 14px;
        bottom: 14px;
        width: 5px;
        border-radius: 4px 0 0 4px;
        background: #cbd5e1;
      }
      .ntt-cl-mockup-cap-right {
        position: absolute;
        right: -6px;
        top: 22px;
        bottom: 22px;
        width: 7px;
        border-radius: 0 5px 5px 0;
        background: #e2e8f0;
        color: #0f172a;
        font-size: 9px;
        font-weight: 900;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ntt-cl-mockup-body {
        display: flex;
        flex-direction: column;
        gap: 2px;
        overflow: hidden;
      }
      .ntt-cl-mockup-brand {
        font-size: 12px;
        font-weight: 900;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
      }
      .ntt-cl-mockup-spec {
        font-size: 10px;
        font-weight: 700;
        opacity: 0.95;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
      }
      .ntt-cl-mockup-size {
        font-size: 9px;
        font-weight: 800;
        background: rgba(0, 0, 0, 0.28);
        padding: 1px 6px;
        border-radius: 5px;
        width: fit-content;
      }
      .ntt-cl-brand-line {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 800;
        color: #0284c7;
        margin-top: 8px;
      }
      .ntt-cl-cell-name {
        margin: 3px 0 0 0;
        font-size: 15px;
        font-weight: 900;
        color: #0f172a;
        line-height: 1.3;
      }
      .ntt-cl-metrics {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        margin-top: 8px;
      }
      .ntt-cl-metric-box {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        padding: 7px 6px;
        text-align: center;
      }
      .ntt-cl-metric-lbl {
        font-size: 9.5px;
        font-weight: 800;
        color: #64748b;
        text-transform: uppercase;
      }
      .ntt-cl-metric-val {
        font-size: 12.5px;
        font-weight: 900;
        color: #0f172a;
        margin-top: 2px;
      }
      .ntt-cl-metric-val.highlight-a {
        color: #d97706;
      }
      .ntt-cl-metric-val.highlight-cap {
        color: #0284c7;
      }
      .ntt-cl-metric-val.highlight-ir {
        color: #059669;
      }
      .ntt-cl-card-note {
        font-size: 11.5px;
        line-height: 1.45;
        color: #475569;
        background: #f8fafc;
        border-left: 3px solid #0284c7;
        padding: 7px 9px;
        border-radius: 0 10px 10px 0;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .ntt-cl-card-footer {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 2px;
      }
      .ntt-cl-detail-btn {
        flex: 1;
        height: 35px;
        border-radius: 11px;
        border: none;
        background: #0284c7;
        color: #ffffff;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }
      .ntt-cl-cmp-btn {
        height: 35px;
        padding: 0 10px;
        border-radius: 11px;
        border: 1px solid #cbd5e1;
        background: #ffffff;
        color: #334155;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
      }
      .ntt-cl-cmp-btn.active {
        background: #2563eb;
        color: #ffffff;
        border-color: #2563eb;
      }
      .ntt-cl-icon-btn {
        width: 35px;
        height: 35px;
        border-radius: 11px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: #334155;
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .ntt-cl-icon-btn.danger:hover,
      .ntt-cl-icon-btn.danger.confirming {
        background: #fee2e2;
        color: #dc2626;
        border-color: #fca5a5;
      }

      /* ===== THANH SO SÁNH NỔI ===== */
      .ntt-cl-compare-bar {
        position: fixed;
        left: 50%;
        bottom: 78px;
        transform: translateX(-50%);
        width: calc(100% - 24px);
        max-width: 680px;
        background: #0f172a;
        color: #ffffff;
        border-radius: 18px;
        padding: 10px 14px;
        box-shadow: 0 14px 34px rgba(15, 23, 42, 0.35);
        z-index: 950;
        display: none;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .ntt-cl-compare-bar.visible {
        display: flex;
      }

      /* ===== CỬA SỔ CHI TIẾT / SO SÁNH / THÊM SỬA ===== */
      .ntt-cl-modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.62);
        backdrop-filter: blur(3px);
        z-index: 9998;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 12px;
      }
      .ntt-cl-modal-backdrop.open {
        display: flex;
      }
      .ntt-cl-modal-box {
        width: 100%;
        max-width: 660px;
        max-height: 90vh;
        background: #ffffff;
        color: #0f172a;
        border-radius: 22px;
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .ntt-cl-modal-head {
        padding: 14px 18px;
        background: linear-gradient(135deg, #0369a1, #1d4ed8);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .ntt-cl-modal-title {
        margin: 0;
        font-size: 15px;
        font-weight: 900;
      }
      .ntt-cl-modal-close {
        width: 32px;
        height: 32px;
        border-radius: 999px;
        border: none;
        background: rgba(255, 255, 255, 0.18);
        color: #ffffff;
        font-size: 18px;
        font-weight: 900;
        cursor: pointer;
      }
      .ntt-cl-modal-body {
        padding: 16px 18px;
        overflow-y: auto;
        flex: 1;
      }
      .ntt-cl-spec-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12.5px;
        margin-top: 10px;
      }
      .ntt-cl-spec-table th,
      .ntt-cl-spec-table td {
        padding: 9px 10px;
        border-bottom: 1px solid #e2e8f0;
        text-align: left;
      }
      .ntt-cl-spec-table th {
        color: #64748b;
        font-weight: 800;
        width: 38%;
      }
      .ntt-cl-spec-table td {
        font-weight: 800;
        color: #0f172a;
      }
      .ntt-cl-win-cell {
        color: #059669 !important;
        background: #ecfdf5;
      }
      .ntt-cl-form-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }
      @media (min-width: 540px) {
        .ntt-cl-form-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      .ntt-cl-form-full {
        grid-column: 1 / -1;
      }
      .ntt-cl-label {
        display: block;
        font-size: 11px;
        font-weight: 800;
        color: #334155;
        margin-bottom: 4px;
      }
      .ntt-cl-input,
      .ntt-cl-select,
      .ntt-cl-textarea {
        width: 100%;
        padding: 8px 11px;
        border-radius: 11px;
        border: 1.5px solid #cbd5e1;
        background: #f8fafc;
        color: #0f172a;
        font-size: 12.5px;
        font-weight: 600;
        box-sizing: border-box;
        outline: none;
      }
      .ntt-cl-input:focus,
      .ntt-cl-select:focus,
      .ntt-cl-textarea:focus {
        border-color: #0284c7;
        background: #ffffff;
      }
      .ntt-cl-empty {
        text-align: center;
        padding: 36px 18px;
        background: #ffffff;
        border-radius: 20px;
        border: 1px dashed #cbd5e1;
        color: #64748b;
      }

      /* ===== CHẾ ĐỘ XƯỞNG TỐI (DARK WORKSHOP) ===== */
      body.dark-workshop #${TAB_ID} .ntt-cl-header-card,
      body.dark-workshop #${TAB_ID} .ntt-cl-card,
      body.dark-workshop #${TAB_ID} .ntt-cl-empty,
      body.dark-workshop .ntt-cl-modal-box {
        background: #111827;
        color: #f1f5f9;
        border-color: rgba(148, 163, 184, 0.18);
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-title,
      body.dark-workshop #${TAB_ID} .ntt-cl-cell-name,
      body.dark-workshop #${TAB_ID} .ntt-cl-metric-val,
      body.dark-workshop .ntt-cl-spec-table td,
      body.dark-workshop .ntt-cl-label {
        color: #f8fafc;
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-filter-lbl,
      body.dark-workshop .ntt-cl-spec-table th {
        color: #94a3b8;
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-search-input,
      body.dark-workshop #${TAB_ID} .ntt-cl-filter-select,
      body.dark-workshop .ntt-cl-input,
      body.dark-workshop .ntt-cl-select,
      body.dark-workshop .ntt-cl-textarea {
        background: #1e293b;
        color: #f8fafc;
        border-color: #334155;
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-size-pill {
        background: #1e293b;
        color: #e2e8f0;
        border-color: #334155;
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-size-pill.active {
        background: linear-gradient(135deg, #0284c7, #2563eb);
        color: #ffffff;
        border-color: transparent;
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-pill-cnt {
        background: rgba(255, 255, 255, 0.12);
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-visual-wrap,
      body.dark-workshop #${TAB_ID} .ntt-cl-metric-box,
      body.dark-workshop #${TAB_ID} .ntt-cl-card-note,
      body.dark-workshop #${TAB_ID} .ntt-cl-icon-btn {
        background: #1e293b;
        border-color: #334155;
        color: #e2e8f0;
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-chem-badge {
        background: #1e293b;
        color: #cbd5e1;
      }
      body.dark-workshop #${TAB_ID} .ntt-cl-btn-secondary,
      body.dark-workshop #${TAB_ID} .ntt-cl-cmp-btn:not(.active) {
        background: #1e293b;
        color: #e2e8f0;
        border-color: #475569;
      }
      body.dark-workshop .ntt-cl-spec-table th,
      body.dark-workshop .ntt-cl-spec-table td {
        border-bottom-color: #1e293b;
      }
      body.dark-workshop .ntt-cl-win-cell {
        background: rgba(16, 185, 129, 0.16);
        color: #34d399 !important;
      }

      /* ===== NÚT TAB "CELL PIN" TRÊN THANH ĐIỀU HƯỚNG DƯỚI ===== */
      #${TAB_BTN_ID} {
        position: relative;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        cursor: pointer;
        border: none;
        background: transparent;
        font-family: inherit;
        color: inherit;
        flex: 1 1 0;
        min-width: 0;
        padding: 6px 4px;
        transition: all 0.16s ease;
      }
      #${TAB_BTN_ID} .ntt-cl-nav-icon {
        width: 20px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: inherit;
      }
      #${TAB_BTN_ID} .ntt-cl-nav-icon svg {
        width: 19px;
        height: 19px;
        stroke: currentColor;
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      #${TAB_BTN_ID} .ntt-cl-nav-label {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 2px;
        font-family: inherit;
        font-size: inherit;
        font-weight: inherit;
        line-height: inherit;
        color: inherit !important;
        white-space: nowrap;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${TAB_BTN_ID}:not(.ntt-cl-nav-active) {
        background: transparent !important;
      }
      #${TAB_BTN_ID}.ntt-cl-nav-active {
        background: linear-gradient(135deg, #0284c7, #2563eb) !important;
        color: #ffffff !important;
        border-radius: 16px;
        box-shadow: 0 6px 16px rgba(37, 99, 235, 0.28);
      }
      #${TAB_BTN_ID}.ntt-cl-nav-active .ntt-cl-nav-icon,
      #${TAB_BTN_ID}.ntt-cl-nav-active .ntt-cl-nav-label {
        color: #ffffff !important;
      }
      .ntt-cl-single-row-bar {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: nowrap !important;
        align-items: stretch !important;
        justify-content: space-between !important;
        gap: 2px !important;
        max-width: none !important;
        width: auto !important;
        overflow-x: auto !important;
        scrollbar-width: none;
      }
      .ntt-cl-single-row-bar::-webkit-scrollbar {
        display: none;
      }
      .ntt-cl-single-row-bar > button,
      .ntt-cl-single-row-bar > [role="tab"] {
        flex: 1 1 0 !important;
        min-width: 0 !important;
        padding-left: 1px !important;
        padding-right: 1px !important;
        font-size: 10px !important;
        white-space: nowrap !important;
      }
      .ntt-cl-single-row-bar > button *,
      .ntt-cl-single-row-bar > [role="tab"] * {
        white-space: nowrap !important;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== TẠO GIAO DIỆN TAB & MODAL =====
  function ensureTabContainer() {
    if (document.getElementById(TAB_ID)) return document.getElementById(TAB_ID);

    const mainEl = document.querySelector('main') || document.body;
    const section = document.createElement('section');
    section.id = TAB_ID;
    section.style.display = 'none';

    const showAddBtn = !isCustomerMode();

    section.innerHTML =
      '<div class="ntt-cl-header-card">' +
        '<div class="ntt-cl-top-row">' +
          '<div class="ntt-cl-title-wrap">' +
            '<h2 class="ntt-cl-title">🔋 Thư viện Thông tin Cell Pin</h2>' +
            '<span id="ntt-cl-count-pill" class="ntt-cl-count-pill">0 mẫu</span>' +
            (showAddBtn ? '<span id="ntt-cl-cloud-badge" class="ntt-cl-cloud-badge is-sync">Đang đồng bộ...</span>' : '') +
          '</div>' +
          '<div class="ntt-cl-actions-row">' +
            '<button type="button" id="ntt-cl-open-compare-btn" class="ntt-cl-btn ntt-cl-btn-secondary">' +
              '⚖️ So sánh (<span id="ntt-cl-cmp-count">0</span>/2)' +
            '</button>' +
            (showAddBtn
              ? '<button type="button" id="ntt-cl-add-btn" class="ntt-cl-btn ntt-cl-btn-primary">➕ Thêm cell</button>'
              : '') +
          '</div>' +
        '</div>' +

        '<div class="ntt-cl-search-box">' +
          '<span class="ntt-cl-search-icon">🔍</span>' +
          '<input type="text" id="ntt-cl-search-input" class="ntt-cl-search-input" placeholder="Tìm Samsung 25R, EVE 25P, VTC6, 21700, 30A..." />' +
          '<button type="button" id="ntt-cl-clear-search" class="ntt-cl-clear-search" title="Xóa từ khóa">×</button>' +
        '</div>' +

        '<div id="ntt-cl-size-bar" class="ntt-cl-size-bar"></div>' +

        '<div class="ntt-cl-filter-grid">' +
          '<div class="ntt-cl-filter-field">' +
            '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-brand">🏭 HÃNG SẢN XUẤT</label>' +
            '<select id="ntt-cl-sel-brand" class="ntt-cl-filter-select"></select>' +
          '</div>' +
          '<div class="ntt-cl-filter-field">' +
            '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-need">⚡ DÒNG XẢ</label>' +
            '<select id="ntt-cl-sel-need" class="ntt-cl-filter-select"></select>' +
          '</div>' +
          '<div class="ntt-cl-filter-field">' +
            '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-cap">🔋 DUNG LƯỢNG</label>' +
            '<select id="ntt-cl-sel-cap" class="ntt-cl-filter-select"></select>' +
          '</div>' +
          '<div class="ntt-cl-filter-field">' +
            '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-sort">↕️ SẮP XẾP</label>' +
            '<select id="ntt-cl-sel-sort" class="ntt-cl-filter-select"></select>' +
          '</div>' +
        '</div>' +

        '<div id="ntt-cl-active-filters" class="ntt-cl-active-filters hidden"></div>' +
      '</div>' +

      '<div id="ntt-cl-grid" class="ntt-cl-grid"></div>' +

      '<div id="ntt-cl-compare-bar" class="ntt-cl-compare-bar">' +
        '<div id="ntt-cl-compare-summary" style="font-size:12px;font-weight:800;">Đã chọn 0 cell để so sánh</div>' +
        '<div style="display:flex;gap:8px;align-items:center;">' +
          '<button type="button" id="ntt-cl-clear-cmp-btn" style="border:1px solid rgba(255,255,255,0.25);background:transparent;color:#e2e8f0;border-radius:10px;padding:6px 10px;font-size:11px;font-weight:800;cursor:pointer;">Bỏ chọn</button>' +
          '<button type="button" id="ntt-cl-run-cmp-btn" style="border:none;background:#38bdf8;color:#0f172a;border-radius:10px;padding:7px 12px;font-size:11.5px;font-weight:900;cursor:pointer;">Xem bảng so sánh</button>' +
        '</div>' +
      '</div>';

    mainEl.appendChild(section);
    ensureModalContainer();
    bindPanelEvents();
    return section;
  }

  function ensureModalContainer() {
    if (document.getElementById('ntt-cl-modal-backdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.id = 'ntt-cl-modal-backdrop';
    backdrop.className = 'ntt-cl-modal-backdrop';
    backdrop.innerHTML =
      '<div class="ntt-cl-modal-box" role="dialog" aria-modal="true">' +
        '<div class="ntt-cl-modal-head">' +
          '<h3 id="ntt-cl-modal-title" class="ntt-cl-modal-title">Chi tiết Cell Pin</h3>' +
          '<button type="button" id="ntt-cl-modal-close" class="ntt-cl-modal-close" aria-label="Đóng">×</button>' +
        '</div>' +
        '<div id="ntt-cl-modal-body" class="ntt-cl-modal-body"></div>' +
      '</div>';
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', function (ev) {
      if (ev.target === backdrop) closeModal();
    });
    const closeBtn = document.getElementById('ntt-cl-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  }

  function openModal(title, htmlContent) {
    ensureModalContainer();
    const backdrop = document.getElementById('ntt-cl-modal-backdrop');
    const titleEl = document.getElementById('ntt-cl-modal-title');
    const bodyEl = document.getElementById('ntt-cl-modal-body');
    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.innerHTML = htmlContent;
    if (backdrop) backdrop.classList.add('open');
  }

  function closeModal() {
    const backdrop = document.getElementById('ntt-cl-modal-backdrop');
    if (backdrop) backdrop.classList.remove('open');
  }

  // ===== BỘ LỌC & SẮP XẾP =====
  function renderFilters() {
    const sizeBar = document.getElementById('ntt-cl-size-bar');
    const selBrand = document.getElementById('ntt-cl-sel-brand');
    const selNeed = document.getElementById('ntt-cl-sel-need');
    const selCap = document.getElementById('ntt-cl-sel-cap');
    const selSort = document.getElementById('ntt-cl-sel-sort');

    // 0. Thanh chọn nhanh Size kèm số lượng
    if (sizeBar) {
      const sizeCounts = {};
      cellsList.forEach(function (c) {
        const s = String(c.size || '18650').trim();
        sizeCounts[s] = (sizeCounts[s] || 0) + 1;
      });
      const sizeItems = [{ key: 'ALL', label: '📏 Mọi size', count: cellsList.length }];
      Object.keys(sizeCounts).sort().forEach(function (s) {
        sizeItems.push({ key: s, label: s, count: sizeCounts[s] });
      });

      sizeBar.innerHTML = sizeItems.map(function (item) {
        const active = filterSize === item.key ? ' active' : '';
        return (
          '<button type="button" class="ntt-cl-size-pill' + active + '" data-size="' + escapeHtml(item.key) + '">' +
            '<span>' + escapeHtml(item.label) + '</span>' +
            '<span class="ntt-cl-pill-cnt">' + item.count + '</span>' +
          '</button>'
        );
      }).join('');

      sizeBar.querySelectorAll('.ntt-cl-size-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          filterSize = btn.getAttribute('data-size') || 'ALL';
          renderFilters();
          renderCellsGrid();
        });
      });
    }

    // 1. Dropdown Hãng SX kèm số lượng
    if (selBrand) {
      const brandCounts = {};
      cellsList.forEach(function (c) {
        if (c.brand) {
          brandCounts[c.brand] = (brandCounts[c.brand] || 0) + 1;
        }
      });
      const brands = Object.keys(brandCounts).sort(function (a, b) {
        return a.localeCompare(b, 'vi');
      });
      let brandHtml = '<option value="ALL">Tất cả hãng (' + cellsList.length + ')</option>';
      brands.forEach(function (b) {
        brandHtml += '<option value="' + escapeHtml(b) + '">' + escapeHtml(b) + ' (' + brandCounts[b] + ')</option>';
      });
      selBrand.innerHTML = brandHtml;
      selBrand.value = brands.indexOf(filterBrand) !== -1 ? filterBrand : 'ALL';
      if (selBrand.value !== filterBrand) filterBrand = selBrand.value;
      selBrand.classList.toggle('is-filtered', filterBrand !== 'ALL');
    }

    // 2. Dropdown Dòng xả (chỉ khoảng dòng xả thuần túy)
    if (selNeed) {
      const needOptions = [
        { key: 'ALL', label: 'Mọi dòng xả' },
        { key: 'DIS_UNDER_15', label: 'Dưới 15A (<15A)' },
        { key: 'DIS_15_25', label: '15A – 25A' },
        { key: 'DIS_25_35', label: '25A – 35A' },
        { key: 'DIS_35_PLUS', label: 'Từ 35A trở lên (≥35A)' }
      ];
      selNeed.innerHTML = needOptions.map(function (n) {
        return '<option value="' + n.key + '">' + n.label + '</option>';
      }).join('');
      selNeed.value = filterNeed;
      selNeed.classList.toggle('is-filtered', filterNeed !== 'ALL');
    }

    // 3. Dropdown Dung lượng (khoảng số chẵn)
    if (selCap) {
      const capOptions = [
        { key: 'ALL', label: 'Mọi dung lượng' },
        { key: 'CAP_UNDER_2000', label: 'Dưới 2000 mAh' },
        { key: 'CAP_2000_2500', label: '2000 – 2500 mAh' },
        { key: 'CAP_2500_3000', label: '2500 – 3000 mAh' },
        { key: 'CAP_3000_PLUS', label: 'Từ 3000 mAh trở lên' }
      ];
      selCap.innerHTML = capOptions.map(function (cp) {
        return '<option value="' + cp.key + '">' + cp.label + '</option>';
      }).join('');
      selCap.value = filterCap;
      selCap.classList.toggle('is-filtered', filterCap !== 'ALL');
    }

    // 4. Dropdown Sắp xếp
    if (selSort) {
      const sortOptions = [
        { key: 'DEFAULT', label: 'Mặc định' },
        { key: 'DISCHARGE_DESC', label: 'Dòng xả cao nhất' },
        { key: 'CAPACITY_DESC', label: 'Dung lượng cao nhất' },
        { key: 'IR_ASC', label: 'Nội trở thấp nhất' },
        { key: 'NAME_ASC', label: 'Tên A → Z' }
      ];
      selSort.innerHTML = sortOptions.map(function (s) {
        return '<option value="' + s.key + '">' + s.label + '</option>';
      }).join('');
      selSort.value = sortBy;
      selSort.classList.toggle('is-filtered', sortBy !== 'DEFAULT');
    }

    renderActiveFilterChips();
  }

  function renderActiveFilterChips() {
    const box = document.getElementById('ntt-cl-active-filters');
    if (!box) return;

    const chips = [];
    if (searchQuery.trim()) {
      chips.push({ type: 'q', label: 'Từ khóa: "' + searchQuery.trim() + '"' });
    }
    if (filterSize !== 'ALL') {
      chips.push({ type: 'size', label: 'Size: ' + filterSize });
    }
    if (filterBrand !== 'ALL') {
      chips.push({ type: 'brand', label: 'Hãng: ' + filterBrand });
    }
    if (filterNeed !== 'ALL') {
      const needMap = {
        DIS_UNDER_15: 'Dòng xả: < 15A',
        DIS_15_25: 'Dòng xả: 15A – 25A',
        DIS_25_35: 'Dòng xả: 25A – 35A',
        DIS_35_PLUS: 'Dòng xả: ≥ 35A'
      };
      chips.push({ type: 'need', label: needMap[filterNeed] || filterNeed });
    }
    if (filterCap !== 'ALL') {
      const capMap = {
        CAP_UNDER_2000: 'Dung lượng: < 2000 mAh',
        CAP_2000_2500: 'Dung lượng: 2000 – 2500 mAh',
        CAP_2500_3000: 'Dung lượng: 2500 – 3000 mAh',
        CAP_3000_PLUS: 'Dung lượng: ≥ 3000 mAh'
      };
      chips.push({ type: 'cap', label: capMap[filterCap] || filterCap });
    }
    if (sortBy !== 'DEFAULT') {
      const sortMap = {
        DISCHARGE_DESC: 'Xếp: Xả cao nhất',
        CAPACITY_DESC: 'Xếp: Dung lượng cao nhất',
        IR_ASC: 'Xếp: Nội trở thấp nhất',
        NAME_ASC: 'Xếp: Tên A → Z'
      };
      chips.push({ type: 'sort', label: sortMap[sortBy] || sortBy });
    }

    if (chips.length === 0) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    box.classList.remove('hidden');
    box.innerHTML =
      chips.map(function (ch) {
        return (
          '<span class="ntt-cl-active-chip">' +
            '<span>' + escapeHtml(ch.label) + '</span>' +
            '<button type="button" data-clear-type="' + ch.type + '" title="Bỏ lọc này">×</button>' +
          '</span>'
        );
      }).join('') +
      '<button type="button" id="ntt-cl-reset-all-filters" class="ntt-cl-reset-filters-btn">↺ Đặt lại</button>';

    box.querySelectorAll('button[data-clear-type]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const t = btn.getAttribute('data-clear-type');
        if (t === 'q') {
          searchQuery = '';
          const inp = document.getElementById('ntt-cl-search-input');
          const clr = document.getElementById('ntt-cl-clear-search');
          if (inp) inp.value = '';
          if (clr) clr.classList.remove('visible');
        } else if (t === 'size') {
          filterSize = 'ALL';
        } else if (t === 'brand') {
          filterBrand = 'ALL';
        } else if (t === 'need') {
          filterNeed = 'ALL';
        } else if (t === 'cap') {
          filterCap = 'ALL';
        } else if (t === 'sort') {
          sortBy = 'DEFAULT';
        }
        renderFilters();
        renderCellsGrid();
      });
    });

    const resetAllBtn = document.getElementById('ntt-cl-reset-all-filters');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', function () {
        searchQuery = '';
        filterSize = 'ALL';
        filterBrand = 'ALL';
        filterNeed = 'ALL';
        filterCap = 'ALL';
        sortBy = 'DEFAULT';
        const inp = document.getElementById('ntt-cl-search-input');
        const clr = document.getElementById('ntt-cl-clear-search');
        if (inp) inp.value = '';
        if (clr) clr.classList.remove('visible');
        renderFilters();
        renderCellsGrid();
      });
    }
  }

  function getFilteredCells() {
    const q = searchQuery.trim().toLowerCase();
    const list = cellsList.filter(function (c) {
      if (filterSize !== 'ALL' && c.size !== filterSize) return false;
      if (filterBrand !== 'ALL' && c.brand !== filterBrand) return false;

      const disA = parseFloat(c.dischargeContA) || 0;
      const cap = parseFloat(c.capacityMah) || 0;

      if (filterNeed === 'DIS_UNDER_15' && disA >= 15) return false;
      if (filterNeed === 'DIS_15_25' && (disA < 15 || disA > 25)) return false;
      if (filterNeed === 'DIS_25_35' && (disA < 25 || disA > 35)) return false;
      if (filterNeed === 'DIS_35_PLUS' && disA < 35) return false;

      if (filterCap === 'CAP_UNDER_2000' && cap >= 2000) return false;
      if (filterCap === 'CAP_2000_2500' && (cap < 2000 || cap > 2500)) return false;
      if (filterCap === 'CAP_2500_3000' && (cap < 2500 || cap > 3000)) return false;
      if (filterCap === 'CAP_3000_PLUS' && cap < 3000) return false;

      if (q) {
        const haystack = [
          c.name, c.shortName, c.brand, c.size, c.origin, c.shopNote, c.chemistry,
          String(c.capacityMah || ''),
          String(c.dischargeContA || '') + 'a'
        ].join(' ').toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (sortBy === 'DISCHARGE_DESC') {
      list.sort(function (a, b) { return (parseFloat(b.dischargeContA) || 0) - (parseFloat(a.dischargeContA) || 0); });
    } else if (sortBy === 'CAPACITY_DESC') {
      list.sort(function (a, b) { return (parseFloat(b.capacityMah) || 0) - (parseFloat(a.capacityMah) || 0); });
    } else if (sortBy === 'IR_ASC') {
      list.sort(function (a, b) {
        const irA = parseFloat(a.irMin) || 999;
        const irB = parseFloat(b.irMin) || 999;
        return irA - irB;
      });
    } else if (sortBy === 'NAME_ASC') {
      list.sort(function (a, b) {
        return String(a.shortName || a.name).localeCompare(String(b.shortName || b.name), 'vi');
      });
    }
    return list;
  }

  // ===== HIỂN THỊ DANH SÁCH CELL =====
  function renderCellsGrid() {
    const grid = document.getElementById('ntt-cl-grid');
    const pill = document.getElementById('ntt-cl-count-pill');
    if (!grid) return;

    const filtered = getFilteredCells();
    if (pill) {
      pill.textContent = filtered.length + '/' + cellsList.length + ' mẫu cell';
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="ntt-cl-empty" style="grid-column:1/-1;">' +
          '<div style="font-size:28px;margin-bottom:6px;">🔋</div>' +
          '<div style="font-weight:800;font-size:14px;margin-bottom:4px;">Không tìm thấy mẫu cell phù hợp</div>' +
          '<div style="font-size:12px;">Thử đổi từ khóa tìm kiếm hoặc chọn lại bộ lọc bên trên.</div>' +
        '</div>';
      return;
    }

    const isShop = !isCustomerMode();

    grid.innerHTML = filtered.map(function (cell) {
      const isSelected = compareIds.indexOf(cell.id) !== -1;

      return (
        '<article class="ntt-cl-card' + (isSelected ? ' selected-compare' : '') + '">' +
          '<div>' +
            '<div class="ntt-cl-card-top-badges">' +
              '<span class="ntt-cl-size-badge">' + escapeHtml(cell.size || '18650') + '</span>' +
              '<span class="ntt-cl-chem-badge">' + escapeHtml(cell.chemistry || 'INR') + '</span>' +
            '</div>' +
            renderCellVisual(cell, 116) +
            '<div class="ntt-cl-brand-line">' +
              '<span>' + escapeHtml(cell.brand || '') + '</span>' +
              '<span>Xả tức thời: ' + escapeHtml(cell.dischargePulseA || cell.dischargeContA || 0) + 'A</span>' +
            '</div>' +
            '<h4 class="ntt-cl-cell-name">' + escapeHtml(cell.name) + '</h4>' +
            '<div class="ntt-cl-metrics">' +
              '<div class="ntt-cl-metric-box">' +
                '<div class="ntt-cl-metric-lbl">Dung lượng</div>' +
                '<div class="ntt-cl-metric-val highlight-cap">' + escapeHtml(cell.capacityMah || 0) + ' mAh</div>' +
              '</div>' +
              '<div class="ntt-cl-metric-box">' +
                '<div class="ntt-cl-metric-lbl">Xả liên tục</div>' +
                '<div class="ntt-cl-metric-val highlight-a">' + escapeHtml(cell.dischargeContA || 0) + 'A</div>' +
              '</div>' +
              '<div class="ntt-cl-metric-box">' +
                '<div class="ntt-cl-metric-lbl">Nội trở</div>' +
                '<div class="ntt-cl-metric-val highlight-ir">' + escapeHtml(getCellIrDisplay(cell)) + '</div>' +
              '</div>' +
            '</div>' +
            (cell.shopNote ? '<div class="ntt-cl-card-note">💬 ' + escapeHtml(cell.shopNote) + '</div>' : '') +
          '</div>' +
          '<div class="ntt-cl-card-footer">' +
            '<button type="button" class="ntt-cl-detail-btn" data-action="detail" data-id="' + escapeHtml(cell.id) + '">Xem chi tiết</button>' +
            '<button type="button" class="ntt-cl-cmp-btn' + (isSelected ? ' active' : '') + '" data-action="compare" data-id="' + escapeHtml(cell.id) + '">' +
              (isSelected ? '✓ Đang chọn' : '⚖️ So sánh') +
            '</button>' +
            (isShop
              ? '<button type="button" class="ntt-cl-icon-btn" data-action="edit" data-id="' + escapeHtml(cell.id) + '" title="Sửa mẫu cell">✏️</button>' +
                '<button type="button" class="ntt-cl-icon-btn danger" data-action="delete" data-id="' + escapeHtml(cell.id) + '" title="Xóa mẫu cell">🗑️</button>'
              : '') +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('button[data-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const act = btn.getAttribute('data-action');
        const id = btn.getAttribute('data-id');
        if (act === 'detail') openCellDetailModal(id);
        else if (act === 'compare') toggleCompareCell(id);
        else if (act === 'edit' && !isCustomerMode()) openCellFormModal(id);
        else if (act === 'delete' && !isCustomerMode()) deleteCellById(id, btn);
      });
    });
  }

  // ===== CHI TIẾT CELL PIN =====
  function openCellDetailModal(cellId) {
    const cell = cellsList.find(function (c) { return c.id === cellId; });
    if (!cell) return;

    const html =
      '<div style="margin-bottom:12px;">' +
        renderCellVisual(cell, 168) +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
        '<span style="font-size:12px;font-weight:800;color:#0284c7;">' + escapeHtml(cell.brand) + ' • Size ' + escapeHtml(cell.size) + ' • ' + escapeHtml(cell.chemistry || 'INR') + '</span>' +
      '</div>' +
      '<div class="ntt-cl-metrics" style="margin-bottom:10px;">' +
        '<div class="ntt-cl-metric-box" style="padding:10px 6px;">' +
          '<div class="ntt-cl-metric-lbl">Dung lượng</div>' +
          '<div class="ntt-cl-metric-val highlight-cap" style="font-size:14.5px;">' + escapeHtml(cell.capacityMah || 0) + ' mAh</div>' +
        '</div>' +
        '<div class="ntt-cl-metric-box" style="padding:10px 6px;">' +
          '<div class="ntt-cl-metric-lbl">Xả liên tục</div>' +
          '<div class="ntt-cl-metric-val highlight-a" style="font-size:14.5px;">' + escapeHtml(cell.dischargeContA || 0) + 'A</div>' +
        '</div>' +
        '<div class="ntt-cl-metric-box" style="padding:10px 6px;">' +
          '<div class="ntt-cl-metric-lbl">Nội trở chuẩn</div>' +
          '<div class="ntt-cl-metric-val highlight-ir" style="font-size:13.5px;">' + escapeHtml(getCellIrDisplay(cell)) + '</div>' +
        '</div>' +
      '</div>' +
      '<table class="ntt-cl-spec-table">' +
        '<tr><th>Dòng xả tức thời tối đa</th><td>' + escapeHtml((cell.dischargePulseA || cell.dischargeContA || 0) + 'A') + '</td></tr>' +
        '<tr><th>Điện áp danh định / Ngưỡng</th><td>' + escapeHtml(cell.voltage || '3.6V') + '</td></tr>' +
        '<tr><th>Thông số sạc</th><td>' + escapeHtml(cell.chargeSpec || '—') + '</td></tr>' +
        '<tr><th>Trọng lượng</th><td>' + escapeHtml(cell.weight || '—') + '</td></tr>' +
        '<tr><th>Tuổi thọ chu kỳ</th><td>' + escapeHtml(cell.cycleLife || '—') + '</td></tr>' +
        '<tr><th>Xuất xứ & Nhận biết</th><td>' + escapeHtml(cell.origin || '—') + '</td></tr>' +
      '</table>' +
      (cell.shopNote
        ? '<div class="ntt-cl-card-note" style="margin-top:12px;-webkit-line-clamp:unset;"><strong>Đánh giá thực tế từ NTT Store:</strong><br/>' + escapeHtml(cell.shopNote) + '</div>'
        : '') +
      '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;">' +
        '<button type="button" id="ntt-cl-detail-cmp-btn" class="ntt-cl-btn ntt-cl-btn-secondary" style="flex:1;height:38px;">⚖️ Thêm vào So sánh</button>' +
        '<button type="button" id="ntt-cl-detail-quote-btn" class="ntt-cl-btn ntt-cl-btn-primary" style="flex:1;height:38px;">🧮 Sang tab Định giá Pin</button>' +
      '</div>';

    openModal(cell.name, html);

    const cmpBtn = document.getElementById('ntt-cl-detail-cmp-btn');
    if (cmpBtn) {
      cmpBtn.addEventListener('click', function () {
        toggleCompareCell(cell.id);
        closeModal();
      });
    }
    const quoteBtn = document.getElementById('ntt-cl-detail-quote-btn');
    if (quoteBtn) {
      quoteBtn.addEventListener('click', function () {
        closeModal();
        exitCellTabToAppTab('calculator');
      });
    }
  }

  // ===== SO SÁNH 2 CELL CẠNH NHAU =====
  function toggleCompareCell(cellId) {
    const idx = compareIds.indexOf(cellId);
    if (idx !== -1) {
      compareIds.splice(idx, 1);
    } else {
      if (compareIds.length >= 2) {
        compareIds.shift();
      }
      compareIds.push(cellId);
    }
    updateCompareBar();
    renderCellsGrid();
  }

  function updateCompareBar() {
    const bar = document.getElementById('ntt-cl-compare-bar');
    const summary = document.getElementById('ntt-cl-compare-summary');
    const countSpan = document.getElementById('ntt-cl-cmp-count');
    const openBtn = document.getElementById('ntt-cl-open-compare-btn');

    if (countSpan) countSpan.textContent = String(compareIds.length);
    if (openBtn) {
      openBtn.classList.toggle('has-items', compareIds.length > 0);
    }
    if (!bar || !summary) return;

    if (compareIds.length === 0) {
      bar.classList.remove('visible');
      return;
    }

    const names = compareIds.map(function (id) {
      const found = cellsList.find(function (c) { return c.id === id; });
      return found ? (found.shortName || found.name) : '';
    }).filter(Boolean);

    summary.textContent = 'So sánh (' + compareIds.length + '/2): ' + names.join('  vs  ');
    bar.classList.add('visible');
  }

  function openCompareModal() {
    if (compareIds.length < 2) {
      safeToast('Hãy chọn đủ 2 mẫu cell (bấm "⚖️ So sánh" trên 2 thẻ cell) để đối chiếu!');
      return;
    }
    const cellA = cellsList.find(function (c) { return c.id === compareIds[0]; });
    const cellB = cellsList.find(function (c) { return c.id === compareIds[1]; });
    if (!cellA || !cellB) {
      safeToast('Không tìm thấy đủ 2 mẫu cell đã chọn.');
      return;
    }

    const capA = parseFloat(cellA.capacityMah) || 0;
    const capB = parseFloat(cellB.capacityMah) || 0;
    const disA = parseFloat(cellA.dischargeContA) || 0;
    const disB = parseFloat(cellB.dischargeContA) || 0;
    const irA = parseFloat(cellA.irMin);
    const irB = parseFloat(cellB.irMin);

    const capClsA = capA > capB ? ' class="ntt-cl-win-cell"' : '';
    const capClsB = capB > capA ? ' class="ntt-cl-win-cell"' : '';
    const disClsA = disA > disB ? ' class="ntt-cl-win-cell"' : '';
    const disClsB = disB > disA ? ' class="ntt-cl-win-cell"' : '';
    const irClsA = !isNaN(irA) && !isNaN(irB) && irA < irB ? ' class="ntt-cl-win-cell"' : '';
    const irClsB = !isNaN(irA) && !isNaN(irB) && irB < irA ? ' class="ntt-cl-win-cell"' : '';

    const html =
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">' +
        '<div>' + renderCellVisual(cellA, 96) + '<div style="text-align:center;font-weight:900;font-size:13px;margin-top:6px;">' + escapeHtml(cellA.shortName || cellA.name) + '</div></div>' +
        '<div>' + renderCellVisual(cellB, 96) + '<div style="text-align:center;font-weight:900;font-size:13px;margin-top:6px;">' + escapeHtml(cellB.shortName || cellB.name) + '</div></div>' +
      '</div>' +
      '<table class="ntt-cl-spec-table">' +
        '<thead><tr><th>Thông số</th><th>' + escapeHtml(cellA.shortName || cellA.name) + '</th><th>' + escapeHtml(cellB.shortName || cellB.name) + '</th></tr></thead>' +
        '<tbody>' +
          '<tr><td>Hãng / Size</td><td>' + escapeHtml(cellA.brand + ' • ' + cellA.size) + '</td><td>' + escapeHtml(cellB.brand + ' • ' + cellB.size) + '</td></tr>' +
          '<tr><td>Dung lượng</td><td' + capClsA + '>' + capA + ' mAh</td><td' + capClsB + '>' + capB + ' mAh</td></tr>' +
          '<tr><td>Xả liên tục</td><td' + disClsA + '>' + disA + 'A</td><td' + disClsB + '>' + disB + 'A</td></tr>' +
          '<tr><td>Xả tức thời</td><td>' + escapeHtml((cellA.dischargePulseA || disA) + 'A') + '</td><td>' + escapeHtml((cellB.dischargePulseA || disB) + 'A') + '</td></tr>' +
          '<tr><td>Nội trở chuẩn</td><td' + irClsA + '>' + escapeHtml(getCellIrDisplay(cellA)) + '</td><td' + irClsB + '>' + escapeHtml(getCellIrDisplay(cellB)) + '</td></tr>' +
          '<tr><td>Trọng lượng</td><td>' + escapeHtml(cellA.weight || '—') + '</td><td>' + escapeHtml(cellB.weight || '—') + '</td></tr>' +
          '<tr><td>Chu kỳ sạc</td><td>' + escapeHtml(cellA.cycleLife || '—') + '</td><td>' + escapeHtml(cellB.cycleLife || '—') + '</td></tr>' +
        '</tbody>' +
      '</table>';

    openModal('⚖️ So sánh 2 Cell Pin', html);
  }

  // ===== THÊM / SỬA / XÓA CELL (CHỈ DÀNH CHO SHOP) =====
  function openCellFormModal(cellId) {
    if (isCustomerMode()) return;
    editingCellId = cellId || null;
    const cell = editingCellId ? cellsList.find(function (c) { return c.id === editingCellId; }) : null;
    formImageData = cell ? (cell.image || '') : '';

    const html =
      '<form id="ntt-cl-cell-form" class="ntt-cl-form-grid">' +
        '<div>' +
          '<label class="ntt-cl-label">Tên đầy đủ của Cell *</label>' +
          '<input type="text" id="ntt-cl-f-name" class="ntt-cl-input" required placeholder="VD: Samsung INR18650-25R" value="' + escapeHtml(cell ? cell.name : '') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Tên gọi ngắn gọn</label>' +
          '<input type="text" id="ntt-cl-f-short" class="ntt-cl-input" placeholder="VD: Samsung 25R" value="' + escapeHtml(cell ? cell.shortName : '') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Hãng sản xuất *</label>' +
          '<input type="text" id="ntt-cl-f-brand" class="ntt-cl-input" required list="ntt-cl-brand-datalist" placeholder="VD: Samsung, EVE, Sony / Murata..." value="' + escapeHtml(cell ? cell.brand : '') + '" />' +
          '<datalist id="ntt-cl-brand-datalist">' +
            '<option value="Samsung"><option value="EVE"><option value="Sony / Murata"><option value="Lishen"><option value="Molicel"><option value="LG">' +
          '</datalist>' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Kích thước (Size)</label>' +
          '<select id="ntt-cl-f-size" class="ntt-cl-select">' +
            '<option value="18650"' + (!cell || cell.size === '18650' ? ' selected' : '') + '>18650</option>' +
            '<option value="21700"' + (cell && cell.size === '21700' ? ' selected' : '') + '>21700</option>' +
            '<option value="26650"' + (cell && cell.size === '26650' ? ' selected' : '') + '>26650</option>' +
            '<option value="32700"' + (cell && cell.size === '32700' ? ' selected' : '') + '>32700</option>' +
          '</select>' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dung lượng (mAh) *</label>' +
          '<input type="number" id="ntt-cl-f-cap" class="ntt-cl-input" required min="100" step="50" placeholder="VD: 2500" value="' + escapeHtml(cell ? cell.capacityMah : '2500') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dòng xả liên tục (A) *</label>' +
          '<input type="number" id="ntt-cl-f-dis" class="ntt-cl-input" required min="1" step="1" placeholder="VD: 20" value="' + escapeHtml(cell ? cell.dischargeContA : '20') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dòng xả tức thời (A)</label>' +
          '<input type="number" id="ntt-cl-f-pulse" class="ntt-cl-input" min="1" step="1" placeholder="VD: 30" value="' + escapeHtml(cell ? cell.dischargePulseA : '30') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Nội trở chuẩn (mΩ)</label>' +
          '<input type="text" id="ntt-cl-f-ir" class="ntt-cl-input" placeholder="VD: 12 – 14 mΩ" value="' + escapeHtml(cell ? getCellIrDisplay(cell) : '12 – 14 mΩ') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Điện áp danh định / Ngưỡng</label>' +
          '<input type="text" id="ntt-cl-f-volt" class="ntt-cl-input" value="' + escapeHtml(cell ? cell.voltage : '3.6V (Sạc 4.2V • Xả ngắt 2.5V)') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Thông số sạc</label>' +
          '<input type="text" id="ntt-cl-f-charge" class="ntt-cl-input" placeholder="VD: Chuẩn 1.25A • Nhanh 4A" value="' + escapeHtml(cell ? cell.chargeSpec : 'Chuẩn 1.5A') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Hóa học cell</label>' +
          '<input type="text" id="ntt-cl-f-chem" class="ntt-cl-input" placeholder="VD: INR (Li-ion)" value="' + escapeHtml(cell ? cell.chemistry : 'INR (Li-ion)') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Trọng lượng</label>' +
          '<input type="text" id="ntt-cl-f-weight" class="ntt-cl-input" placeholder="VD: 45g" value="' + escapeHtml(cell ? cell.weight : '45g') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Chu kỳ sạc</label>' +
          '<input type="text" id="ntt-cl-f-cycle" class="ntt-cl-input" placeholder="VD: ≥ 300 chu kỳ" value="' + escapeHtml(cell ? cell.cycleLife : '≥ 300 chu kỳ') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Màu vỏ minh họa (khi chưa có ảnh)</label>' +
          '<input type="color" id="ntt-cl-f-color" class="ntt-cl-input" style="height:36px;padding:3px;" value="' + escapeHtml(cell ? cell.wrapColor : '#0d9488') + '" />' +
        '</div>' +
        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Ảnh thật của Cell (tự nén gọn nhẹ để đồng bộ Cloud)</label>' +
          '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
            '<input type="file" id="ntt-cl-f-file" accept="image/*" style="font-size:11.5px;" />' +
            '<button type="button" id="ntt-cl-f-clear-img" class="ntt-cl-btn ntt-cl-btn-secondary" style="padding:5px 10px;font-size:11px;">Xóa ảnh</button>' +
          '</div>' +
          '<div id="ntt-cl-f-img-preview" style="margin-top:8px;">' +
            (formImageData ? '<img src="' + escapeHtml(formImageData) + '" style="max-height:96px;border-radius:10px;border:1px solid #cbd5e1;" />' : '') +
          '</div>' +
        '</div>' +
        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Xuất xứ & Đặc điểm nhận biết</label>' +
          '<input type="text" id="ntt-cl-f-origin" class="ntt-cl-input" placeholder="VD: Hàn Quốc / Malaysia (Vỏ xanh lá)" value="' + escapeHtml(cell ? cell.origin : '') + '" />' +
        '</div>' +
        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Đánh giá thực tế từ NTT Store</label>' +
          '<textarea id="ntt-cl-f-note" class="ntt-cl-textarea" rows="3" placeholder="Ghi chú trải nghiệm thực tế của shop về độ bền, dòng xả...">' + escapeHtml(cell ? cell.shopNote : '') + '</textarea>' +
        '</div>' +
        '<div class="ntt-cl-form-full" style="display:flex;gap:8px;margin-top:4px;">' +
          '<button type="submit" class="ntt-cl-btn ntt-cl-btn-primary" style="flex:1;height:42px;font-size:13px;">💾 Lưu & Đồng bộ Cloud</button>' +
        '</div>' +
      '</form>';

    openModal(cell ? ('✏️ Sửa Cell: ' + (cell.shortName || cell.name)) : '➕ Thêm Cell Pin mới', html);

    const fileInput = document.getElementById('ntt-cl-f-file');
    const clearImgBtn = document.getElementById('ntt-cl-f-clear-img');
    const previewDiv = document.getElementById('ntt-cl-f-img-preview');

    if (fileInput) {
      fileInput.addEventListener('change', async function () {
        const f = fileInput.files && fileInput.files[0];
        if (!f) return;
        try {
          safeToast('Đang nén ảnh cell pin...');
          const compressed = await compressImageFile(f, 420, 0.76);
          formImageData = compressed;
          if (previewDiv) {
            previewDiv.innerHTML = '<img src="' + compressed + '" style="max-height:96px;border-radius:10px;border:1px solid #cbd5e1;" />';
          }
          safeToast('✓ Đã nén ảnh xong!');
        } catch (err) {
          safeToast(err.message || 'Không nén được ảnh.');
        }
      });
    }

    if (clearImgBtn) {
      clearImgBtn.addEventListener('click', function () {
        formImageData = '';
        if (fileInput) fileInput.value = '';
        if (previewDiv) previewDiv.innerHTML = '';
      });
    }

    const formEl = document.getElementById('ntt-cl-cell-form');
    if (formEl) {
      formEl.addEventListener('submit', function (ev) {
        ev.preventDefault();
        const nameVal = document.getElementById('ntt-cl-f-name').value.trim();
        const brandVal = document.getElementById('ntt-cl-f-brand').value.trim();
        if (!nameVal || !brandVal) {
          safeToast('Vui lòng nhập tên cell và hãng sản xuất!');
          return;
        }

        const irRaw = document.getElementById('ntt-cl-f-ir').value.trim();
        const irNums = irRaw.match(/(\d+(?:\.\d+)?)/g);
        const irMin = irNums && irNums[0] ? parseFloat(irNums[0]) : '';
        const irMax = irNums && irNums[1] ? parseFloat(irNums[1]) : irMin;

        const newObj = {
          id: editingCellId || ('cell_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
          name: nameVal,
          shortName: document.getElementById('ntt-cl-f-short').value.trim() || nameVal,
          brand: brandVal,
          size: document.getElementById('ntt-cl-f-size').value,
          capacityMah: parseFloat(document.getElementById('ntt-cl-f-cap').value) || 0,
          dischargeContA: parseFloat(document.getElementById('ntt-cl-f-dis').value) || 0,
          dischargePulseA: parseFloat(document.getElementById('ntt-cl-f-pulse').value) || 0,
          irMin: irMin,
          irMax: irMax,
          irText: irRaw || (irMin !== '' ? (irMin + ' mΩ') : ''),
          voltage: document.getElementById('ntt-cl-f-volt').value.trim(),
          chargeSpec: document.getElementById('ntt-cl-f-charge').value.trim(),
          chemistry: document.getElementById('ntt-cl-f-chem').value.trim(),
          weight: document.getElementById('ntt-cl-f-weight').value.trim(),
          cycleLife: document.getElementById('ntt-cl-f-cycle').value.trim(),
          wrapColor: document.getElementById('ntt-cl-f-color').value || '#0d9488',
          origin: document.getElementById('ntt-cl-f-origin').value.trim(),
          shopNote: document.getElementById('ntt-cl-f-note').value.trim(),
          image: formImageData || ''
        };

        if (editingCellId) {
          cellsList = cellsList.map(function (c) { return c.id === editingCellId ? newObj : c; });
        } else {
          cellsList.unshift(newObj);
        }

        saveCellsLocal(cellsList);
        closeModal();
        renderFilters();
        renderCellsGrid();
        syncCellsToCloud(cellsList, true);
      });
    }
  }

  function deleteCellById(cellId, btnEl) {
    if (isCustomerMode()) return;
    if (pendingDeleteCellId !== cellId) {
      pendingDeleteCellId = cellId;
      if (btnEl) {
        btnEl.classList.add('confirming');
        btnEl.textContent = '!';
        btnEl.title = 'Bấm thêm lần nữa để xóa mẫu cell này';
      }
      safeToast('Bấm nút thùng rác thêm 1 lần nữa để xác nhận xóa cell.');
      if (pendingDeleteTimer) clearTimeout(pendingDeleteTimer);
      pendingDeleteTimer = setTimeout(function () {
        pendingDeleteCellId = null;
        if (isTabOpen) renderCellsGrid();
      }, 3500);
      return;
    }

    pendingDeleteCellId = null;
    if (pendingDeleteTimer) clearTimeout(pendingDeleteTimer);
    cellsList = cellsList.filter(function (c) { return c.id !== cellId; });
    compareIds = compareIds.filter(function (id) { return id !== cellId; });
    saveCellsLocal(cellsList);
    renderFilters();
    renderCellsGrid();
    updateCompareBar();
    syncCellsToCloud(cellsList, true);
  }

  function bindPanelEvents() {
    const addBtn = document.getElementById('ntt-cl-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        openCellFormModal(null);
      });
    }

    const searchInp = document.getElementById('ntt-cl-search-input');
    const clearSearchBtn = document.getElementById('ntt-cl-clear-search');
    if (searchInp) {
      searchInp.addEventListener('input', function () {
        searchQuery = searchInp.value || '';
        if (clearSearchBtn) clearSearchBtn.classList.toggle('visible', searchQuery.length > 0);
        renderCellsGrid();
      });
    }
    if (clearSearchBtn && searchInp) {
      clearSearchBtn.addEventListener('click', function () {
        searchInp.value = '';
        searchQuery = '';
        clearSearchBtn.classList.remove('visible');
        renderCellsGrid();
      });
    }

    const selBrand = document.getElementById('ntt-cl-sel-brand');
    const selNeed = document.getElementById('ntt-cl-sel-need');
  function getReferenceTabStyle(preferActive) {
    const tabBtn = document.getElementById(TAB_BTN_ID);
    const parentBar = tabBtn && tabBtn.parentElement ? tabBtn.parentElement : findBottomTabContainer();
    const candidates = parentBar
      ? Array.prototype.slice.call(parentBar.children).filter(function (el) {
          return el && el.id !== TAB_BTN_ID && (el.tagName === 'BUTTON' || el.getAttribute('role') === 'tab');
        })
      : [];

    if (!candidates.length) return null;

    let chosen = null;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      const isAct = c.classList.contains('active') || c.classList.contains('is-active') || c.getAttribute('aria-selected') === 'true';
      if (preferActive && isAct) {
        chosen = c;
        break;
      }
      if (!preferActive && !isAct) {
        chosen = c;
        break;
      }
    }
    if (!chosen) chosen = candidates[0];

    const labelChild = chosen.querySelector('span:last-child, p, div') || chosen;
    const btnComp = window.getComputedStyle ? window.getComputedStyle(chosen) : null;
    const lblComp = window.getComputedStyle ? window.getComputedStyle(labelChild) : null;

    return {
      color: (lblComp && lblComp.color) || (btnComp && btnComp.color) || (isDarkModeActive() ? '#cbd5e1' : '#475569'),
      fontSize: (lblComp && lblComp.fontSize) || (btnComp && btnComp.fontSize) || '',
      fontWeight: (lblComp && lblComp.fontWeight) || (btnComp && btnComp.fontWeight) || ''
    };
  }

  function updateBottomTabAppearance() {
    const tabBtn = document.getElementById(TAB_BTN_ID);
    if (!tabBtn) return;

    const locked = !hasVipAccess();
    const labelEl = tabBtn.querySelector('.ntt-cl-nav-label');
    if (labelEl) {
      labelEl.innerHTML = 'Cell pin' + (locked ? ' <span class="ntt-cl-lock-icon">🔒</span>' : '');
    }

    const activeRef = getReferenceTabStyle(true);
    const idleRef = getReferenceTabStyle(false);

    if (isTabOpen && !locked) {
      tabBtn.classList.add('ntt-cl-nav-active');
      tabBtn.style.setProperty('background', 'linear-gradient(135deg, #0284c7, #2563eb)', 'important');
      tabBtn.style.setProperty('color', '#ffffff', 'important');
      tabBtn.style.borderRadius = '16px';
      tabBtn.style.fontWeight = (activeRef && activeRef.fontWeight) || '700';
      if (labelEl) {
        labelEl.style.setProperty('color', '#ffffff', 'important');
        if (activeRef && activeRef.fontSize) labelEl.style.fontSize = activeRef.fontSize;
        if (activeRef && activeRef.fontWeight) labelEl.style.fontWeight = activeRef.fontWeight;
      }
    } else {
      tabBtn.classList.remove('ntt-cl-nav-active');
      tabBtn.style.setProperty('background', 'transparent', 'important');
      tabBtn.style.borderRadius = '';
      const idleColor = (idleRef && idleRef.color) || (isDarkModeActive() ? '#cbd5e1' : '#475569');
      tabBtn.style.setProperty('color', idleColor, 'important');
      tabBtn.style.fontWeight = (idleRef && idleRef.fontWeight) || '600';
      if (labelEl) {
        labelEl.style.setProperty('color', idleColor, 'important');
        if (idleRef && idleRef.fontSize) labelEl.style.fontSize = idleRef.fontSize;
        if (idleRef && idleRef.fontWeight) labelEl.style.fontWeight = idleRef.fontWeight;
      }
    }
  }

  function deactivateOtherBottomTabs() {
    const tabBtn = document.getElementById(TAB_BTN_ID);
    const container = tabBtn && tabBtn.parentElement ? tabBtn.parentElement : findBottomTabContainer();
    const idleRef = getReferenceTabStyle(false);
    const targetIdleColor = (idleRef && idleRef.color) || (isDarkModeActive() ? '#cbd5e1' : '#475569');

    const roots = [];
    if (container) roots.push(container);
    if (document.body) roots.push(document.body);

    const seen = [];
    roots.forEach(function (root) {
      const nodes = root === document.body
        ? Array.prototype.slice.call(document.querySelectorAll('button, [role="tab"], a'))
        : Array.prototype.slice.call(root.children || []);

      nodes.forEach(function (el) {
        if (!el || el.id === TAB_BTN_ID || seen.indexOf(el) !== -1) return;
        seen.push(el);

        const isTabLike =
          (container && el.parentElement === container) ||
          el.getAttribute('role') === 'tab' ||
          el.hasAttribute('aria-selected') ||
          el.classList.contains('active') ||
          el.classList.contains('is-active') ||
          el.classList.contains('selected');

        if (!isTabLike) return;

        el.classList.remove('active', 'is-active', 'selected');
        el.setAttribute('aria-selected', 'false');
        if (el.getAttribute('data-active') === 'true') {
          el.setAttribute('data-active', 'false');
        }

        const clsList = Array.prototype.slice.call(el.classList || []);
        clsList.forEach(function (c) {
          if (/^(bg-sky-|bg-blue-|bg-indigo-|from-sky-|from-blue-|to-blue-|to-indigo-|text-white)/.test(c)) {
            el.classList.remove(c);
          }
        });

        if (el.style) {
          el.style.removeProperty('background');
          el.style.removeProperty('background-image');
          el.style.removeProperty('background-color');
          el.style.removeProperty('box-shadow');
          if (container && el.parentElement === container) {
            el.style.setProperty('background', 'transparent', 'important');
            el.style.setProperty('color', targetIdleColor, 'important');
          }
        }
      });
    });
  }

  function scheduleCellTabSync() {
    [0, 30, 80, 180, 350].forEach(function (delayMs) {
      setTimeout(function () {
        if (isTabOpen) {
          deactivateOtherBottomTabs();
          updateBottomTabAppearance();
        } else {
          updateBottomTabAppearance();
        }
      }, delayMs);
    });
  }

  function openCellTab() {
    if (!hasVipAccess()) {
      safeToast('🔒 Tính năng Thư viện Cell Pin dành cho Khách VIP! Hãy đăng nhập VIP để mở khóa.');
      try {
        if (typeof openCustomerVipModal === 'function') {
          openCustomerVipModal();
        } else if (typeof openVipLoginModal === 'function') {
          openVipLoginModal();
        }
      } catch (e) {}
      updateBottomTabAppearance();
      return;
    }

    const panel = ensureTabContainer();
    isTabOpen = true;
    setOtherSectionsHidden(true);
    panel.style.display = 'block';
    deactivateOtherBottomTabs();
    renderFilters();
    renderCellsGrid();
    updateCompareBar();
    updateBottomTabAppearance();
    scheduleCellTabSync();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeCellTab() {
    const panel = document.getElementById(TAB_ID);
    isTabOpen = false;
    if (panel) panel.style.display = 'none';
    const cmpBar = document.getElementById('ntt-cl-compare-bar');
    if (cmpBar) cmpBar.classList.remove('visible');
    setOtherSectionsHidden(false);
    updateBottomTabAppearance();
  }

  function exitCellTabToAppTab(modeName) {
    const panel = document.getElementById(TAB_ID);
    isTabOpen = false;
    if (panel) panel.style.display = 'none';
    const cmpBar = document.getElementById('ntt-cl-compare-bar');
    if (cmpBar) cmpBar.classList.remove('visible');
    setOtherSectionsHidden(false);
    updateBottomTabAppearance();

    if (modeName && typeof window.switchInputMode === 'function') {
      try {
        window.switchInputMode(modeName);
      } catch (e) {}
    }
  }

  function findBottomTabContainer() {
    const candidates = Array.prototype.slice.call(document.querySelectorAll('nav, footer, div, section'));
    let bestEl = null;
    let bestScore = 0;

    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el || el.id === TAB_ID) continue;
      if (el.closest && el.closest('#' + TAB_ID)) continue;

      const btns = Array.prototype.slice.call(el.children || []).filter(function (ch) {
        return ch.tagName === 'BUTTON' || ch.getAttribute('role') === 'tab';
      });
      if (btns.length < 4 || btns.length > 9) continue;

      const textAll = btns.map(function (b) { return (b.textContent || '').trim(); }).join(' ');
      const hasHome = textAll.indexOf('Trang chủ') !== -1;
      const hasPrice = textAll.indexOf('Định giá') !== -1 || textAll.indexOf('Pin') !== -1;
      if (!hasHome && !hasPrice) continue;

      const rect = el.getBoundingClientRect();
      if (rect.height < 36 || rect.height > 120 || rect.width < 220) continue;

      let score = btns.length * 10;
      if (rect.top > window.innerHeight * 0.65) score += 40;
      if (el.tagName === 'NAV') score += 15;

      if (score > bestScore) {
        bestScore = score;
        bestEl = el;
      }
    }
    return bestEl;
  }

  function normalizeBottomTabBarRow(container) {
    if (!container) return;
    container.classList.add('ntt-cl-single-row-bar');
    container.style.setProperty('display', 'flex', 'important');
    container.style.setProperty('flex-direction', 'row', 'important');
    container.style.setProperty('flex-wrap', 'nowrap', 'important');
    container.style.setProperty('gap', '2px', 'important');
    container.style.setProperty('max-width', 'none', 'important');

    const btns = Array.prototype.slice.call(container.children || []).filter(function (ch) {
      return ch.tagName === 'BUTTON' || ch.getAttribute('role') === 'tab';
    });
    btns.forEach(function (b) {
      b.style.setProperty('flex', '1 1 0', 'important');
      b.style.setProperty('min-width', '0', 'important');
      b.style.setProperty('padding-left', '1px', 'important');
      b.style.setProperty('padding-right', '1px', 'important');
      b.style.setProperty('white-space', 'nowrap', 'important');
    });
  }

  function injectBottomTabButton() {
    const existing = document.getElementById(TAB_BTN_ID);
    if (existing) {
      if (existing.parentElement) normalizeBottomTabBarRow(existing.parentElement);
      updateBottomTabAppearance();
      return;
    }
    const container = findBottomTabContainer();
    if (!container) return;

    const sampleBtn = Array.prototype.slice.call(container.children).find(function (ch) {
      return ch.tagName === 'BUTTON' || ch.getAttribute('role') === 'tab';
    });

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = TAB_BTN_ID;

    if (sampleBtn && sampleBtn.className) {
      btn.className = sampleBtn.className
        .replace(/\b(active|is-active|selected|bg-[^\s]+|text-[^\s]+|from-[^\s]+|to-[^\s]+|shadow[^\s]*|px-\d+|py-\d+|p-\d+)\b/g, ' ')
        .trim();
    }

    btn.innerHTML =
      '<span class="ntt-cl-nav-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24">' +
          '<rect x="6" y="5" width="12" height="15" rx="2.5"></rect>' +
          '<path d="M9.5 2.5h5"></path>' +
          '<path d="M12 10v5"></path>' +
          '<path d="M9.5 12.5h5"></path>' +
        '</svg>' +
      '</span>' +
      '<span class="ntt-cl-nav-label">Cell pin</span>';

    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      openCellTab();
    });

    container.appendChild(btn);
    normalizeBottomTabBarRow(container);

    Array.prototype.forEach.call(container.children, function (sibling) {
      if (!sibling || sibling.id === TAB_BTN_ID || sibling.__clClickBound) return;
      sibling.__clClickBound = true;
      const onSiblingSelect = function () {
        if (isTabOpen) {
          exitCellTabToAppTab(null);
        }
        [30, 120].forEach(function (ms) {
          setTimeout(function () {
            if (!isTabOpen) updateBottomTabAppearance();
          }, ms);
        });
      };
      sibling.addEventListener('pointerdown', onSiblingSelect);
      sibling.addEventListener('click', onSiblingSelect);
    });

    updateBottomTabAppearance();
  }

  function hookSwitchInputMode() {
    if (typeof window.switchInputMode === 'function' && !window.switchInputMode.__clHooked) {
      const origSwitch = window.switchInputMode;
      const wrappedSwitch = function () {
        if (isTabOpen) {
          const panel = document.getElementById(TAB_ID);
          isTabOpen = false;
          if (panel) panel.style.display = 'none';
          const cmpBar = document.getElementById('ntt-cl-compare-bar');
          if (cmpBar) cmpBar.classList.remove('visible');
          setOtherSectionsHidden(false);
        }
        const res = origSwitch.apply(this, arguments);
        setTimeout(updateBottomTabAppearance, 40);
        return res;
      };
      wrappedSwitch.__clHooked = true;
      window.switchInputMode = wrappedSwitch;
    }
  }

  // ===== KHỞI TẠO MODULE =====
  function initCellLibrary() {
    cellsList = loadCellsLocal();
    injectStyles();
    injectBottomTabButton();
    hookSwitchInputMode();
    startCellsRealtimeListener();

    setTimeout(function () {
      injectBottomTabButton();
      hookSwitchInputMode();
    }, 350);

    setTimeout(function () {
      injectBottomTabButton();
      hookSwitchInputMode();
    }, 1200);

    // Chỉ theo dõi sự thay đổi trực tiếp của thanh tab dưới (không quan sát toàn bộ body gây kẹt tương tác/cuộn)
    const tabBtnInit = document.getElementById(TAB_BTN_ID);
    const navParent = tabBtnInit && tabBtnInit.parentElement ? tabBtnInit.parentElement : null;
    if (navParent && typeof MutationObserver !== 'undefined') {
      const navObserver = new MutationObserver(function () {
        if (!document.getElementById(TAB_BTN_ID)) {
          injectBottomTabButton();
        } else {
          normalizeBottomTabBarRow(navParent);
          updateBottomTabAppearance();
        }
      });
      navObserver.observe(navParent, { childList: true });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        fetchCellsFromCloud();
        injectBottomTabButton();
        updateBottomTabAppearance();
      }
    });

    window.addEventListener('online', function () {
      startCellsRealtimeListener();
    });
  }

  window.openCellLibraryPanel = openCellTab;
  window.closeCellLibraryPanel = closeCellTab;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCellLibrary);
  } else {
    initCellLibrary();
  }
})();
