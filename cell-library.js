/**
 * NTT Store - Module Thư viện Thông tin Cell Pin (cell-library.js)
 * - Hiển thị dạng tab "Cell pin" ngay trên thanh điều hướng cùng hệ thống với index.html
 * - Tự động đồng bộ 2 chiều qua Firebase Realtime Database (nhánh ntt_store_v1/cells)
 * - Bộ lọc Hãng SX, Dòng xả, Dung lượng số chẵn, Size; So sánh 2 cell; Nén ảnh tự động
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

  // ===== TRẠNG THÁI =====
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

  // ===== TIỆN ÍCH =====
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
        white-space: nowrap;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #${TAB_BTN_ID}:not(.ntt-cl-nav-active),
      #${TAB_BTN_ID}:not(.ntt-cl-nav-active) .ntt-cl-nav-icon,
      #${TAB_BTN_ID}:not(.ntt-cl-nav-active) .ntt-cl-nav-label {
        color: #64748b !important;
      }
      body.dark-workshop #${TAB_BTN_ID}:not(.ntt-cl-nav-active),
      body.dark-workshop #${TAB_BTN_ID}:not(.ntt-cl-nav-active) .ntt-cl-nav-icon,
      body.dark-workshop #${TAB_BTN_ID}:not(.ntt-cl-nav-active) .ntt-cl-nav-label {
        color: #94a3b8 !important;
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
  function getUniqueBrands() {
    const map = {};
    cellsList.forEach(function (c) {
      const b = String(c.brand || 'Khác').trim() || 'Khác';
      map[b] = (map[b] || 0) + 1;
    });
    return Object.keys(map).sort(function (a, b) {
      return map[b] - map[a] || a.localeCompare(b, 'vi');
    }).map(function (name) {
      return { name: name, count: map[name] };
    });
  }

  function getUniqueSizes() {
    const map = {};
    cellsList.forEach(function (c) {
      const s = String(c.size || 'Khác').trim() || 'Khác';
      map[s] = (map[s] || 0) + 1;
    });
    const preferredOrder = ['18650', '21700', '26650', '32700'];
    return Object.keys(map).sort(function (a, b) {
      const ia = preferredOrder.indexOf(a);
      const ib = preferredOrder.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b, 'vi');
    }).map(function (size) {
      return { size: size, count: map[size] };
    });
  }

  function matchesNeedFilter(cell, needKey) {
    if (!needKey || needKey === 'ALL') return true;
    const discharge = parseFloat(cell.dischargeContA) || 0;
    if (needKey === 'HIGH_DISCHARGE') return discharge >= 30;
    if (needKey === 'BALANCED') return discharge >= 20 && discharge < 30;
    if (needKey === 'LOW_DISCHARGE') return discharge < 20;
    return true;
  }

  function matchesCapFilter(cell, capKey) {
    if (!capKey || capKey === 'ALL') return true;
    const mah = parseFloat(cell.capacityMah) || 0;
    if (capKey === 'UNDER_2000') return mah < 2000;
    if (capKey === '2000_2500') return mah >= 2000 && mah <= 2500;
    if (capKey === '2500_3000') return mah > 2500 && mah <= 3000;
    if (capKey === 'OVER_3000') return mah > 3000;
    return true;
  }

  function getNeedLabel(needKey) {
    const map = {
      HIGH_DISCHARGE: 'Từ 30A trở lên (≥30A)',
      BALANCED: '20A – 29A',
      LOW_DISCHARGE: 'Dưới 20A (<20A)'
    };
    return map[needKey] || '';
  }

  function getCapLabel(capKey) {
    const map = {
      UNDER_2000: 'Dưới 2000 mAh (<2000)',
      '2000_2500': '2000 – 2500 mAh',
      '2500_3000': '2500 – 3000 mAh',
      OVER_3000: 'Trên 3000 mAh (>3000)'
    };
    return map[capKey] || '';
  }

  function renderFilters() {
    const sizeBar = document.getElementById('ntt-cl-size-bar');
    if (sizeBar) {
      const sizes = getUniqueSizes();
      let html =
        '<button type="button" class="ntt-cl-size-pill ' + (filterSize === 'ALL' ? 'active' : '') + '" data-size="ALL">' +
          '📏 Tất cả <span class="ntt-cl-pill-cnt">' + cellsList.length + '</span>' +
        '</button>';
      sizes.forEach(function (item) {
        const active = filterSize === item.size ? 'active' : '';
        html +=
          '<button type="button" class="ntt-cl-size-pill ' + active + '" data-size="' + escapeHtml(item.size) + '">' +
            'Size ' + escapeHtml(item.size) + ' <span class="ntt-cl-pill-cnt">' + item.count + '</span>' +
          '</button>';
      });
      sizeBar.innerHTML = html;

      Array.prototype.forEach.call(sizeBar.querySelectorAll('.ntt-cl-size-pill'), function (btn) {
        btn.addEventListener('click', function () {
          filterSize = btn.getAttribute('data-size') || 'ALL';
          renderFilters();
          renderCellsGrid();
        });
      });
    }

    const selBrand = document.getElementById('ntt-cl-sel-brand');
    if (selBrand) {
      const brands = getUniqueBrands();
      if (filterBrand !== 'ALL' && !brands.some(function (b) { return b.name === filterBrand; })) {
        filterBrand = 'ALL';
      }
      let brandOpts = '<option value="ALL">Tất cả hãng (' + cellsList.length + ')</option>';
      brands.forEach(function (b) {
        brandOpts += '<option value="' + escapeHtml(b.name) + '">' + escapeHtml(b.name) + ' (' + b.count + ')</option>';
      });
      selBrand.innerHTML = brandOpts;
      selBrand.value = filterBrand;
      selBrand.classList.toggle('is-filtered', filterBrand !== 'ALL');
    }

    const selNeed = document.getElementById('ntt-cl-sel-need');
    if (selNeed) {
      selNeed.innerHTML =
        '<option value="ALL">Mọi dòng xả</option>' +
        '<option value="HIGH_DISCHARGE">Từ 30A trở lên (≥30A)</option>' +
        '<option value="BALANCED">20A – 29A</option>' +
        '<option value="LOW_DISCHARGE">Dưới 20A (&lt;20A)</option>';
      selNeed.value = filterNeed;
      selNeed.classList.toggle('is-filtered', filterNeed !== 'ALL');
    }

    const selCap = document.getElementById('ntt-cl-sel-cap');
    if (selCap) {
      selCap.innerHTML =
        '<option value="ALL">Mọi dung lượng</option>' +
        '<option value="UNDER_2000">Dưới 2000 mAh (&lt;2000)</option>' +
        '<option value="2000_2500">2000 – 2500 mAh</option>' +
        '<option value="2500_3000">2500 – 3000 mAh</option>' +
        '<option value="OVER_3000">Trên 3000 mAh (&gt;3000)</option>';
      selCap.value = filterCap;
      selCap.classList.toggle('is-filtered', filterCap !== 'ALL');
    }

    const selSort = document.getElementById('ntt-cl-sel-sort');
    if (selSort) {
      selSort.innerHTML =
        '<option value="DEFAULT">Mặc định</option>' +
        '<option value="DISCHARGE_DESC">Dòng xả cao nhất</option>' +
        '<option value="CAPACITY_DESC">Dung lượng lớn nhất</option>' +
        '<option value="IR_ASC">Nội trở thấp nhất</option>' +
        '<option value="NAME_ASC">Tên A → Z</option>';
      selSort.value = sortBy;
      selSort.classList.toggle('is-filtered', sortBy !== 'DEFAULT');
    }

    renderActiveFilterChips();
  }

  function renderActiveFilterChips() {
    const box = document.getElementById('ntt-cl-active-filters');
    if (!box) return;

    const chips = [];
    if (filterSize !== 'ALL') {
      chips.push({ key: 'size', label: 'Size ' + filterSize });
    }
    if (filterBrand !== 'ALL') {
      chips.push({ key: 'brand', label: 'Hãng: ' + filterBrand });
    }
    if (filterNeed !== 'ALL') {
      chips.push({ key: 'need', label: 'Dòng xả: ' + getNeedLabel(filterNeed) });
    }
    if (filterCap !== 'ALL') {
      chips.push({ key: 'cap', label: 'Dung lượng: ' + getCapLabel(filterCap) });
    }
    if (searchQuery.trim()) {
      chips.push({ key: 'q', label: 'Từ khóa: "' + searchQuery.trim() + '"' });
    }

    if (!chips.length) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    box.classList.remove('hidden');
    let html = '';
    chips.forEach(function (ch) {
      html +=
        '<span class="ntt-cl-active-chip">' +
          escapeHtml(ch.label) +
          '<button type="button" data-clear-key="' + escapeHtml(ch.key) + '" title="Bỏ lọc">×</button>' +
        '</span>';
    });
    html += '<button type="button" id="ntt-cl-reset-all-filters" class="ntt-cl-reset-filters-btn">Đặt lại</button>';
    box.innerHTML = html;

    Array.prototype.forEach.call(box.querySelectorAll('[data-clear-key]'), function (btn) {
      btn.addEventListener('click', function () {
        const k = btn.getAttribute('data-clear-key');
        if (k === 'size') filterSize = 'ALL';
        else if (k === 'brand') filterBrand = 'ALL';
        else if (k === 'need') filterNeed = 'ALL';
        else if (k === 'cap') filterCap = 'ALL';
        else if (k === 'q') {
          searchQuery = '';
          const inp = document.getElementById('ntt-cl-search-input');
          const clr = document.getElementById('ntt-cl-clear-search');
          if (inp) inp.value = '';
          if (clr) clr.classList.remove('visible');
        }
        renderFilters();
        renderCellsGrid();
      });
    });

    const resetAllBtn = document.getElementById('ntt-cl-reset-all-filters');
    if (resetAllBtn) {
      resetAllBtn.addEventListener('click', function () {
        filterSize = 'ALL';
        filterBrand = 'ALL';
        filterNeed = 'ALL';
        filterCap = 'ALL';
        searchQuery = '';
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
    const filtered = cellsList.filter(function (c) {
      if (filterSize !== 'ALL' && String(c.size || '') !== filterSize) return false;
      if (filterBrand !== 'ALL' && String(c.brand || '') !== filterBrand) return false;
      if (!matchesNeedFilter(c, filterNeed)) return false;
      if (!matchesCapFilter(c, filterCap)) return false;

      if (q) {
        const hay = [
          c.name,
          c.shortName,
          c.brand,
          c.size,
          c.capacityMah + 'mah',
          c.dischargeContA + 'a',
          c.chemistry,
          c.origin,
          c.shopNote
        ].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (sortBy === 'DISCHARGE_DESC') {
      filtered.sort(function (a, b) {
        return (parseFloat(b.dischargeContA) || 0) - (parseFloat(a.dischargeContA) || 0);
      });
    } else if (sortBy === 'CAPACITY_DESC') {
      filtered.sort(function (a, b) {
        return (parseFloat(b.capacityMah) || 0) - (parseFloat(a.capacityMah) || 0);
      });
    } else if (sortBy === 'IR_ASC') {
      filtered.sort(function (a, b) {
        const irA = parseFloat(a.irMin) || 999;
        const irB = parseFloat(b.irMin) || 999;
        return irA - irB;
      });
    } else if (sortBy === 'NAME_ASC') {
      filtered.sort(function (a, b) {
        return String(a.shortName || a.name || '').localeCompare(String(b.shortName || b.name || ''), 'vi');
      });
    }

    return filtered;
  }

  // ===== VẼ DANH SÁCH THẺ CELL PIN =====
  function renderCellsGrid() {
    const grid = document.getElementById('ntt-cl-grid');
    const countPill = document.getElementById('ntt-cl-count-pill');
    if (!grid) return;

    const list = getFilteredCells();
    if (countPill) {
      countPill.textContent = list.length + '/' + cellsList.length + ' mẫu';
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="ntt-cl-empty" style="grid-column:1/-1;">' +
          '<div style="font-size:28px;margin-bottom:6px;">🔋</div>' +
          '<div style="font-weight:800;font-size:14px;margin-bottom:4px;">Không tìm thấy cell pin phù hợp</div>' +
          '<div style="font-size:12px;">Thử đổi từ khóa tìm kiếm hoặc chọn lại bộ lọc Size / Hãng / Dòng xả / Dung lượng.</div>' +
        '</div>';
      return;
    }

    const canEdit = !isCustomerMode();
    let html = '';

    list.forEach(function (cell) {
      const isSelectedCmp = compareIds.indexOf(cell.id) !== -1;
      const irDisplay = getCellIrDisplay(cell);

      html +=
        '<article class="ntt-cl-card ' + (isSelectedCmp ? 'selected-compare' : '') + '" data-cell-id="' + escapeHtml(cell.id) + '">' +
          '<div>' +
            '<div class="ntt-cl-card-top-badges">' +
              '<span class="ntt-cl-size-badge">' + escapeHtml(cell.size || '18650') + '</span>' +
              '<span class="ntt-cl-chem-badge">' + escapeHtml(cell.chemistry || 'INR') + '</span>' +
            '</div>' +
            renderCellVisual(cell, 126) +
            '<div class="ntt-cl-brand-line">' +
              '<span>' + escapeHtml(cell.brand || '') + '</span>' +
              '<span style="color:#64748b;">Xả tức thời: ' + escapeHtml(cell.dischargePulseA || '—') + 'A</span>' +
            '</div>' +
            '<h3 class="ntt-cl-cell-name">' + escapeHtml(cell.name) + '</h3>' +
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
                '<div class="ntt-cl-metric-val highlight-ir">' + escapeHtml(irDisplay) + '</div>' +
              '</div>' +
            '</div>' +
            (cell.shopNote
              ? '<div class="ntt-cl-card-note" style="margin-top:8px;">💬 ' + escapeHtml(cell.shopNote) + '</div>'
              : '') +
          '</div>' +
          '<div class="ntt-cl-card-footer">' +
            '<button type="button" class="ntt-cl-detail-btn" data-action="detail" data-id="' + escapeHtml(cell.id) + '">Xem chi tiết</button>' +
            '<button type="button" class="ntt-cl-cmp-btn ' + (isSelectedCmp ? 'active' : '') + '" data-action="compare" data-id="' + escapeHtml(cell.id) + '">' +
              (isSelectedCmp ? '✓ Đã chọn' : '⚖️ So sánh') +
            '</button>' +
            (canEdit
              ? '<button type="button" class="ntt-cl-icon-btn" data-action="edit" data-id="' + escapeHtml(cell.id) + '" title="Sửa cell">✏️</button>' +
                '<button type="button" class="ntt-cl-icon-btn danger" data-action="delete" data-id="' + escapeHtml(cell.id) + '" title="Xóa cell">🗑️</button>'
              : '') +
          '</div>' +
        '</article>';
    });

    grid.innerHTML = html;

    Array.prototype.forEach.call(grid.querySelectorAll('[data-action]'), function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        const act = btn.getAttribute('data-action');
        const id = btn.getAttribute('data-id');
        if (act === 'detail') openCellDetailModal(id);
        else if (act === 'compare') toggleCompareCell(id);
        else if (act === 'edit') openCellFormModal(id);
        else if (act === 'delete') handleDeleteCell(id, btn);
      });
    });
  }

  // ===== CHI TIẾT CELL PIN =====
  function openCellDetailModal(cellId) {
    const cell = cellsList.find(function (c) { return c.id === cellId; });
    if (!cell) return;

    const irDisplay = getCellIrDisplay(cell);
    const canEdit = !isCustomerMode();

    const html =
      renderCellVisual(cell, 155) +
      '<div style="margin-top:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
        '<div>' +
          '<div style="font-size:11px;font-weight:800;color:#0284c7;">' + escapeHtml(cell.brand) + ' • Size ' + escapeHtml(cell.size) + '</div>' +
          '<h4 style="margin:2px 0 0 0;font-size:17px;font-weight:900;">' + escapeHtml(cell.name) + '</h4>' +
        '</div>' +
      '</div>' +
      '<table class="ntt-cl-spec-table">' +
        '<tr><th>Dung lượng danh định</th><td>' + escapeHtml(cell.capacityMah || 0) + ' mAh</td></tr>' +
        '<tr><th>Dòng xả liên tục</th><td style="color:#d97706;">' + escapeHtml(cell.dischargeContA || 0) + ' A</td></tr>' +
        '<tr><th>Dòng xả tức thời (Pulse)</th><td>' + escapeHtml(cell.dischargePulseA || '—') + ' A</td></tr>' +
        '<tr><th>Nội trở chuẩn</th><td style="color:#059669;">' + escapeHtml(irDisplay) + '</td></tr>' +
        '<tr><th>Điện áp & Ngưỡng sạc/xả</th><td>' + escapeHtml(cell.voltage || '—') + '</td></tr>' +
        '<tr><th>Dòng sạc tiêu chuẩn / nhanh</th><td>' + escapeHtml(cell.chargeSpec || '—') + '</td></tr>' +
        '<tr><th>Hóa học cell</th><td>' + escapeHtml(cell.chemistry || '—') + '</td></tr>' +
        '<tr><th>Trọng lượng tham khảo</th><td>' + escapeHtml(cell.weight || '—') + '</td></tr>' +
        '<tr><th>Tuổi thọ chu kỳ</th><td>' + escapeHtml(cell.cycleLife || '—') + '</td></tr>' +
        '<tr><th>Xuất xứ / Nhận diện</th><td>' + escapeHtml(cell.origin || '—') + '</td></tr>' +
      '</table>' +
      (cell.shopNote
        ? '<div style="margin-top:12px;padding:10px 12px;border-radius:14px;background:#f0f9ff;border:1px solid #bae6fd;color:#0c4a6e;font-size:12.5px;line-height:1.5;">' +
            '<strong>💡 Đánh giá thực tế từ NTT Store:</strong><br/>' + escapeHtml(cell.shopNote) +
          '</div>'
        : '') +
      '<div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;">' +
        '<button type="button" id="ntt-cl-detail-cmp-btn" class="ntt-cl-btn ntt-cl-btn-secondary">' +
          (compareIds.indexOf(cell.id) !== -1 ? '✓ Đã thêm so sánh' : '⚖️ Thêm vào So sánh') +
        '</button>' +
        (canEdit
          ? '<button type="button" id="ntt-cl-detail-edit-btn" class="ntt-cl-btn ntt-cl-btn-primary">✏️ Chỉnh sửa cell này</button>'
          : '') +
      '</div>';

    openModal(cell.shortName || cell.name, html);

    const cmpBtn = document.getElementById('ntt-cl-detail-cmp-btn');
    if (cmpBtn) {
      cmpBtn.addEventListener('click', function () {
        toggleCompareCell(cell.id);
        closeModal();
      });
    }
    const editBtn = document.getElementById('ntt-cl-detail-edit-btn');
    if (editBtn) {
      editBtn.addEventListener('click', function () {
        closeModal();
        openCellFormModal(cell.id);
      });
    }
  }

  // ===== SO SÁNH 2 CELL =====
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
    const countSpan = document.getElementById('ntt-cl-cmp-count');
    const topBtn = document.getElementById('ntt-cl-open-compare-btn');
    const bar = document.getElementById('ntt-cl-compare-bar');
    const summary = document.getElementById('ntt-cl-compare-summary');

    if (countSpan) countSpan.textContent = String(compareIds.length);
    if (topBtn) {
      topBtn.classList.toggle('has-items', compareIds.length > 0);
    }
    if (!bar) return;

    if (!isTabOpen || compareIds.length === 0) {
      bar.classList.remove('visible');
      return;
    }

    const names = compareIds.map(function (id) {
      const found = cellsList.find(function (c) { return c.id === id; });
      return found ? (found.shortName || found.name) : '';
    }).filter(Boolean);

    if (summary) {
      summary.textContent =
        compareIds.length === 1
          ? 'Đã chọn 1 cell (' + names[0] + ') — chọn thêm 1 cell nữa để so sánh'
          : 'Đang chọn 2 cell: ' + names.join('  ⚔️  ');
    }
    bar.classList.add('visible');
  }

  function openCompareModal() {
    if (compareIds.length < 2) {
      safeToast('Hãy chọn đủ 2 cell pin (bấm nút ⚖️ So sánh trên 2 thẻ cell) để đối chiếu!');
      return;
    }
    const c1 = cellsList.find(function (c) { return c.id === compareIds[0]; });
    const c2 = cellsList.find(function (c) { return c.id === compareIds[1]; });
    if (!c1 || !c2) {
      safeToast('Không tìm thấy đủ 2 cell đã chọn.');
      return;
    }

    const cap1 = parseFloat(c1.capacityMah) || 0;
    const cap2 = parseFloat(c2.capacityMah) || 0;
    const dis1 = parseFloat(c1.dischargeContA) || 0;
    const dis2 = parseFloat(c2.dischargeContA) || 0;
    const ir1 = parseFloat(c1.irMin);
    const ir2 = parseFloat(c2.irMin);

    const capWin1 = cap1 > cap2 ? 'ntt-cl-win-cell' : '';
    const capWin2 = cap2 > cap1 ? 'ntt-cl-win-cell' : '';
    const disWin1 = dis1 > dis2 ? 'ntt-cl-win-cell' : '';
    const disWin2 = dis2 > dis1 ? 'ntt-cl-win-cell' : '';
    const irWin1 = !isNaN(ir1) && (isNaN(ir2) || ir1 < ir2) ? 'ntt-cl-win-cell' : '';
    const irWin2 = !isNaN(ir2) && (isNaN(ir1) || ir2 < ir1) ? 'ntt-cl-win-cell' : '';

    const html =
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">' +
        '<div>' + renderCellVisual(c1, 105) + '<div style="text-align:center;font-weight:900;font-size:13px;margin-top:6px;">' + escapeHtml(c1.shortName || c1.name) + '</div></div>' +
        '<div>' + renderCellVisual(c2, 105) + '<div style="text-align:center;font-weight:900;font-size:13px;margin-top:6px;">' + escapeHtml(c2.shortName || c2.name) + '</div></div>' +
      '</div>' +
      '<table class="ntt-cl-spec-table">' +
        '<tr><th>Hãng / Size</th><td>' + escapeHtml(c1.brand + ' • ' + c1.size) + '</td><td>' + escapeHtml(c2.brand + ' • ' + c2.size) + '</td></tr>' +
        '<tr><th>Dung lượng (cao hơn tốt)</th><td class="' + capWin1 + '">' + cap1 + ' mAh</td><td class="' + capWin2 + '">' + cap2 + ' mAh</td></tr>' +
        '<tr><th>Xả liên tục (cao hơn tốt)</th><td class="' + disWin1 + '">' + dis1 + ' A</td><td class="' + disWin2 + '">' + dis2 + ' A</td></tr>' +
        '<tr><th>Xả tức thời</th><td>' + escapeHtml(c1.dischargePulseA || '—') + ' A</td><td>' + escapeHtml(c2.dischargePulseA || '—') + ' A</td></tr>' +
        '<tr><th>Nội trở (thấp hơn tốt)</th><td class="' + irWin1 + '">' + escapeHtml(getCellIrDisplay(c1)) + '</td><td class="' + irWin2 + '">' + escapeHtml(getCellIrDisplay(c2)) + '</td></tr>' +
        '<tr><th>Hóa học</th><td>' + escapeHtml(c1.chemistry || '—') + '</td><td>' + escapeHtml(c2.chemistry || '—') + '</td></tr>' +
        '<tr><th>Trọng lượng</th><td>' + escapeHtml(c1.weight || '—') + '</td><td>' + escapeHtml(c2.weight || '—') + '</td></tr>' +
        '<tr><th>Ghi chú Shop</th><td style="font-weight:600;font-size:11.5px;">' + escapeHtml(c1.shopNote || '—') + '</td><td style="font-weight:600;font-size:11.5px;">' + escapeHtml(c2.shopNote || '—') + '</td></tr>' +
      '</table>';

    openModal('⚖️ So sánh trực tiếp 2 Cell Pin', html);
  }

  // ===== THÊM / SỬA / XÓA CELL (CHỈ APP SHOP) =====
  function openCellFormModal(cellId) {
    if (isCustomerMode()) {
      safeToast('Chế độ Khách chỉ hỗ trợ tra cứu thông tin cell pin.');
      return;
    }

    const existing = cellId ? cellsList.find(function (c) { return c.id === cellId; }) : null;
    editingCellId = existing ? existing.id : null;
    formImageData = existing ? (existing.image || '') : '';

    const c = existing || {
      name: '',
      shortName: '',
      brand: 'Samsung',
      size: '18650',
      capacityMah: 2500,
      dischargeContA: 20,
      dischargePulseA: 30,
      irMin: 12,
      irMax: 15,
      irText: '',
      voltage: '3.6V (Sạc 4.2V • Xả ngắt 2.5V)',
      chargeSpec: 'Chuẩn 1.5A • Nhanh 4A',
      chemistry: 'INR (Li-ion)',
      weight: '45g',
      cycleLife: '≥ 300 chu kỳ',
      origin: '',
      wrapColor: '#0d9488',
      shopNote: ''
    };

    const html =
      '<form id="ntt-cl-cell-form" class="ntt-cl-form-grid">' +
        '<div>' +
          '<label class="ntt-cl-label">Tên đầy đủ của Cell *</label>' +
          '<input type="text" id="cl-f-name" class="ntt-cl-input" required value="' + escapeHtml(c.name) + '" placeholder="VD: Samsung INR18650-25R" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Tên gọi ngắn gọn *</label>' +
          '<input type="text" id="cl-f-short" class="ntt-cl-input" required value="' + escapeHtml(c.shortName) + '" placeholder="VD: Samsung 25R" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Hãng sản xuất *</label>' +
          '<input type="text" id="cl-f-brand" class="ntt-cl-input" list="cl-brand-suggestions" required value="' + escapeHtml(c.brand) + '" placeholder="Samsung, EVE, Sony / Murata..." />' +
          '<datalist id="cl-brand-suggestions">' +
            '<option value="Samsung"><option value="EVE"><option value="Sony / Murata"><option value="Lishen"><option value="Molicel"><option value="LG">' +
          '</datalist>' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Kích thước (Size) *</label>' +
          '<select id="cl-f-size" class="ntt-cl-select">' +
            '<option value="18650" ' + (c.size === '18650' ? 'selected' : '') + '>18650</option>' +
            '<option value="21700" ' + (c.size === '21700' ? 'selected' : '') + '>21700</option>' +
            '<option value="26650" ' + (c.size === '26650' ? 'selected' : '') + '>26650</option>' +
            '<option value="32700" ' + (c.size === '32700' ? 'selected' : '') + '>32700</option>' +
            '<option value="Khác" ' + (c.size === 'Khác' ? 'selected' : '') + '>Khác</option>' +
          '</select>' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dung lượng (mAh) *</label>' +
          '<input type="number" id="cl-f-cap" class="ntt-cl-input" required min="100" step="50" value="' + escapeHtml(c.capacityMah) + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dòng xả liên tục (A) *</label>' +
          '<input type="number" id="cl-f-dis" class="ntt-cl-input" required min="1" step="0.5" value="' + escapeHtml(c.dischargeContA) + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dòng xả tức thời (A)</label>' +
          '<input type="number" id="cl-f-pulse" class="ntt-cl-input" min="0" step="1" value="' + escapeHtml(c.dischargePulseA) + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Nội trở hiển thị (mΩ)</label>' +
          '<input type="text" id="cl-f-ir" class="ntt-cl-input" value="' + escapeHtml(getCellIrDisplay(c) === '—' ? '' : getCellIrDisplay(c)) + '" placeholder="VD: 12 – 14 mΩ" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Hóa học cell</label>' +
          '<input type="text" id="cl-f-chem" class="ntt-cl-input" value="' + escapeHtml(c.chemistry) + '" placeholder="INR (Li-ion), IMR, LiFePO4..." />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Màu vỏ minh họa (khi chưa có ảnh)</label>' +
          '<input type="color" id="cl-f-color" class="ntt-cl-input" style="height:38px;padding:3px;" value="' + escapeHtml(c.wrapColor || '#0d9488') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Điện áp & Sạc/Xả</label>' +
          '<input type="text" id="cl-f-volt" class="ntt-cl-input" value="' + escapeHtml(c.voltage) + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dòng sạc / Trọng lượng / Chu kỳ</label>' +
          '<input type="text" id="cl-f-charge" class="ntt-cl-input" value="' + escapeHtml(c.chargeSpec) + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Trọng lượng</label>' +
          '<input type="text" id="cl-f-weight" class="ntt-cl-input" value="' + escapeHtml(c.weight) + '" placeholder="VD: 45g" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Xuất xứ / Nhận diện</label>' +
          '<input type="text" id="cl-f-origin" class="ntt-cl-input" value="' + escapeHtml(c.origin) + '" placeholder="VD: Vỏ xanh lá chính hãng" />' +
        '</div>' +
        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Ảnh thật của Cell (tự động nén gọn nhẹ)</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<input type="file" id="cl-f-file" accept="image/*" style="font-size:11.5px;max-width:240px;" />' +
            '<button type="button" id="cl-f-clear-img" class="ntt-cl-btn ntt-cl-btn-secondary" style="padding:6px 10px;font-size:11px;">Xóa ảnh</button>' +
          '</div>' +
          '<div id="cl-f-img-preview" style="margin-top:8px;">' +
            (formImageData
              ? '<img src="' + escapeHtml(formImageData) + '" alt="Preview" style="max-height:96px;border-radius:10px;border:1px solid #cbd5e1;" />'
              : '<span style="font-size:11px;color:#64748b;">Đang dùng hình vỏ cell mô phỏng theo màu & thông số.</span>') +
          '</div>' +
        '</div>' +
        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Đánh giá thực tế & Ghi chú của Shop</label>' +
          '<textarea id="cl-f-note" rows="3" class="ntt-cl-textarea" placeholder="Nhận xét thực tế khi đóng pin, độ bền, lưu ý cho khách...">' + escapeHtml(c.shopNote) + '</textarea>' +
        '</div>' +
        '<div class="ntt-cl-form-full" style="display:flex;gap:8px;justify-content:flex-end;margin-top:4px;">' +
          '<button type="button" id="cl-f-cancel" class="ntt-cl-btn ntt-cl-btn-secondary">Hủy</button>' +
          '<button type="submit" class="ntt-cl-btn ntt-cl-btn-primary">💾 Lưu Cell Pin</button>' +
        '</div>' +
      '</form>';

    openModal(editingCellId ? '✏️ Chỉnh sửa Cell Pin' : '➕ Thêm Cell Pin mới', html);

    const fileInput = document.getElementById('cl-f-file');
    const clearImgBtn = document.getElementById('cl-f-clear-img');
    const previewDiv = document.getElementById('cl-f-img-preview');
    const cancelBtn = document.getElementById('cl-f-cancel');
    const formEl = document.getElementById('ntt-cl-cell-form');

    if (fileInput) {
      fileInput.addEventListener('change', async function () {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        try {
          if (previewDiv) previewDiv.innerHTML = '<span style="font-size:11px;color:#0284c7;font-weight:700;">Đang nén ảnh...</span>';
          const compressed = await compressImageFile(file, 420, 0.78);
          formImageData = compressed;
          if (previewDiv) {
            previewDiv.innerHTML = '<img src="' + escapeHtml(compressed) + '" alt="Preview" style="max-height:96px;border-radius:10px;border:1px solid #cbd5e1;" />';
          }
        } catch (err) {
          safeToast(err && err.message ? err.message : 'Lỗi nén ảnh');
          if (previewDiv) previewDiv.innerHTML = '<span style="font-size:11px;color:#dc2626;">Không nén được ảnh này.</span>';
        }
      });
    }

    if (clearImgBtn) {
      clearImgBtn.addEventListener('click', function () {
        formImageData = '';
        if (fileInput) fileInput.value = '';
        if (previewDiv) {
          previewDiv.innerHTML = '<span style="font-size:11px;color:#64748b;">Đã xóa ảnh, sẽ dùng hình vỏ cell mô phỏng.</span>';
        }
      });
    }

    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    if (formEl) {
      formEl.addEventListener('submit', function (ev) {
        ev.preventDefault();
        const nameVal = (document.getElementById('cl-f-name').value || '').trim();
        const shortVal = (document.getElementById('cl-f-short').value || '').trim() || nameVal;
        const brandVal = (document.getElementById('cl-f-brand').value || '').trim() || 'Khác';
        const sizeVal = (document.getElementById('cl-f-size').value || '18650').trim();
        const capVal = parseFloat(document.getElementById('cl-f-cap').value) || 0;
        const disVal = parseFloat(document.getElementById('cl-f-dis').value) || 0;
        const pulseVal = parseFloat(document.getElementById('cl-f-pulse').value) || 0;
        const irVal = (document.getElementById('cl-f-ir').value || '').trim();
        const chemVal = (document.getElementById('cl-f-chem').value || '').trim() || 'INR';
        const colorVal = (document.getElementById('cl-f-color').value || '#0d9488').trim();
        const voltVal = (document.getElementById('cl-f-volt').value || '').trim();
        const chargeVal = (document.getElementById('cl-f-charge').value || '').trim();
        const weightVal = (document.getElementById('cl-f-weight').value || '').trim();
        const originVal = (document.getElementById('cl-f-origin').value || '').trim();
        const noteVal = (document.getElementById('cl-f-note').value || '').trim();

        const irNums = irVal.match(/(\d+(?:\.\d+)?)/g);
        const irMinNum = irNums && irNums[0] ? parseFloat(irNums[0]) : '';
        const irMaxNum = irNums && irNums[1] ? parseFloat(irNums[1]) : irMinNum;

        const record = {
          id: editingCellId || ('cell_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
          name: nameVal,
          shortName: shortVal,
          brand: brandVal,
          size: sizeVal,
          capacityMah: capVal,
          dischargeContA: disVal,
          dischargePulseA: pulseVal,
          irMin: irMinNum,
          irMax: irMaxNum,
          irText: irVal,
          voltage: voltVal,
          chargeSpec: chargeVal,
          chemistry: chemVal,
          weight: weightVal,
          cycleLife: existing ? (existing.cycleLife || '') : '≥ 300 chu kỳ',
          origin: originVal,
          wrapColor: colorVal,
          image: formImageData,
          shopNote: noteVal
        };

        if (editingCellId) {
          cellsList = cellsList.map(function (item) {
            return item.id === editingCellId ? record : item;
          });
        } else {
          cellsList.unshift(record);
        }

        saveCellsLocal(cellsList);
        closeModal();
        renderFilters();
        renderCellsGrid();
        updateCompareBar();
        syncCellsToCloud(cellsList, true);
      });
    }
  }

  function handleDeleteCell(cellId, btnEl) {
    if (isCustomerMode()) return;

    if (pendingDeleteCellId !== cellId) {
      pendingDeleteCellId = cellId;
      if (btnEl) {
        btnEl.classList.add('confirming');
        btnEl.textContent = '!';
        btnEl.title = 'Bấm thêm lần nữa để xóa';
      }
      safeToast('Bấm nút xóa thêm 1 lần nữa để xác nhận xóa cell pin này.');
      if (pendingDeleteTimer) clearTimeout(pendingDeleteTimer);
      pendingDeleteTimer = setTimeout(function () {
        pendingDeleteCellId = null;
        if (btnEl) {
          btnEl.classList.remove('confirming');
          btnEl.textContent = '🗑️';
          btnEl.title = 'Xóa cell';
        }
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

  // ===== GẮN SỰ KIỆN CHO PANEL =====
  function bindPanelEvents() {
    const searchInput = document.getElementById('ntt-cl-search-input');
    const clearSearchBtn = document.getElementById('ntt-cl-clear-search');
    const addBtn = document.getElementById('ntt-cl-add-btn');
    const selBrand = document.getElementById('ntt-cl-sel-brand');
    const selNeed = document.getElementById('ntt-cl-sel-need');
    const selCap = document.getElementById('ntt-cl-sel-cap');
    const selSort = document.getElementById('ntt-cl-sel-sort');
    const openCmpBtn = document.getElementById('ntt-cl-open-compare-btn');
    const runCmpBtn = document.getElementById('ntt-cl-run-cmp-btn');
    const clearCmpBtn = document.getElementById('ntt-cl-clear-cmp-btn');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value || '';
        if (clearSearchBtn) {
          clearSearchBtn.classList.toggle('visible', searchQuery.length > 0);
        }
        renderActiveFilterChips();
        renderCellsGrid();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        clearSearchBtn.classList.remove('visible');
        renderActiveFilterChips();
        renderCellsGrid();
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        openCellFormModal(null);
      });
    }

    if (selBrand) {
      selBrand.addEventListener('change', function () {
        filterBrand = selBrand.value || 'ALL';
        renderFilters();
        renderCellsGrid();
      });
    }

    if (selNeed) {
      selNeed.addEventListener('change', function () {
        filterNeed = selNeed.value || 'ALL';
        renderFilters();
        renderCellsGrid();
      });
    }

    if (selCap) {
      selCap.addEventListener('change', function () {
        filterCap = selCap.value || 'ALL';
        renderFilters();
        renderCellsGrid();
      });
    }

    if (selSort) {
      selSort.addEventListener('change', function () {
        sortBy = selSort.value || 'DEFAULT';
        renderFilters();
        renderCellsGrid();
      });
    }

    if (openCmpBtn) openCmpBtn.addEventListener('click', openCompareModal);
    if (runCmpBtn) runCmpBtn.addEventListener('click', openCompareModal);
    if (clearCmpBtn) {
      clearCmpBtn.addEventListener('click', function () {
        compareIds = [];
        updateCompareBar();
        renderCellsGrid();
      });
    }
  }

  // ===== TÍCH HỢP VÀO THANH TAB DƯỚI CỦA INDEX.HTML =====
  function setOtherSectionsHidden(hide) {
    const mainEl = document.querySelector('main');
    if (!mainEl) return;
    Array.prototype.forEach.call(mainEl.children, function (child) {
      if (!child || child.id === TAB_ID) return;
      if (hide) {
        if (!child.hasAttribute('data-ntt-cl-prev-display')) {
          child.setAttribute('data-ntt-cl-prev-display', child.style.display || '');
        }
        child.style.display = 'none';
      } else if (child.hasAttribute('data-ntt-cl-prev-display')) {
        child.style.display = child.getAttribute('data-ntt-cl-prev-display');
        child.removeAttribute('data-ntt-cl-prev-display');
      }
    });
  }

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

    const rawColor = (lblComp && lblComp.color) || (btnComp && btnComp.color) || '';
    const isWhiteLike =
      rawColor === 'rgb(255, 255, 255)' ||
      rawColor === 'rgba(255, 255, 255, 1)' ||
      rawColor.toLowerCase() === '#ffffff' ||
      rawColor.toLowerCase() === '#fff';

    const fallbackIdleColor = isDarkModeActive() ? '#cbd5e1' : '#334155';

    return {
      color: !preferActive && isWhiteLike ? fallbackIdleColor : (rawColor || fallbackIdleColor),
      fontSize: '10px',
      fontWeight: (lblComp && lblComp.fontWeight) || (btnComp && btnComp.fontWeight) || '700'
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

    if (isTabOpen && !locked) {
      tabBtn.classList.add('ntt-cl-nav-active');
      tabBtn.style.setProperty('background', 'linear-gradient(135deg, #0284c7, #2563eb)', 'important');
      tabBtn.style.setProperty('color', '#ffffff', 'important');
      tabBtn.style.setProperty('border-radius', '16px', 'important');
      tabBtn.style.setProperty('font-weight', '700', 'important');
      if (labelEl) {
        labelEl.style.setProperty('color', '#ffffff', 'important');
        labelEl.style.setProperty('font-size', '10px', 'important');
        labelEl.style.setProperty('font-weight', '700', 'important');
      }
    } else {
      tabBtn.classList.remove('ntt-cl-nav-active');
      tabBtn.style.removeProperty('background');
      tabBtn.style.removeProperty('border-radius');
      const idleColor = isDarkModeActive() ? '#94a3b8' : '#64748b';
      tabBtn.style.setProperty('color', idleColor, 'important');
      tabBtn.style.setProperty('font-weight', '700', 'important');
      if (labelEl) {
        labelEl.style.setProperty('color', idleColor, 'important');
        labelEl.style.setProperty('font-size', '10px', 'important');
        labelEl.style.setProperty('font-weight', '700', 'important');
      }
    }
  }

  function deactivateOtherBottomTabs() {
    const tabBtn = document.getElementById(TAB_BTN_ID);
    const container = tabBtn && tabBtn.parentElement ? tabBtn.parentElement : findBottomTabContainer();
    if (!container) return;

    const siblings = Array.prototype.slice.call(container.children || []).filter(function (el) {
      return el && el.id !== TAB_BTN_ID && (el.tagName === 'BUTTON' || el.getAttribute('role') === 'tab');
    });

    siblings.forEach(function (el) {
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
        el.style.setProperty('background', 'transparent', 'important');
        el.style.setProperty('background-image', 'none', 'important');
        el.style.setProperty('background-color', 'transparent', 'important');
        el.style.setProperty('box-shadow', 'none', 'important');
      }
    });
  }

  function restoreOtherBottomTabsStyle() {
    const tabBtn = document.getElementById(TAB_BTN_ID);
    const container = tabBtn && tabBtn.parentElement ? tabBtn.parentElement : findBottomTabContainer();
    if (!container) return;

    const siblings = Array.prototype.slice.call(container.children || []).filter(function (el) {
      return el && el.id !== TAB_BTN_ID && (el.tagName === 'BUTTON' || el.getAttribute('role') === 'tab');
    });

    siblings.forEach(function (el) {
      if (el && el.style) {
        el.style.removeProperty('background');
        el.style.removeProperty('background-image');
        el.style.removeProperty('background-color');
        el.style.removeProperty('box-shadow');
      }
    });
  }

  function scheduleCellTabSync() {
    [0, 30, 80, 180, 350].forEach(function (delayMs) {
      setTimeout(function () {
        if (isTabOpen) {
          deactivateOtherBottomTabs();
          updateBottomTabAppearance();
        } else {
          restoreOtherBottomTabsStyle();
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
    restoreOtherBottomTabsStyle();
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
        [30, 120, 260].forEach(function (ms) {
          setTimeout(function () {
            if (!isTabOpen) {
              restoreOtherBottomTabsStyle();
              updateBottomTabAppearance();
            }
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
          restoreOtherBottomTabsStyle();
        }
        const res = origSwitch.apply(this, arguments);
        setTimeout(function () {
          restoreOtherBottomTabsStyle();
          updateBottomTabAppearance();
        }, 40);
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
