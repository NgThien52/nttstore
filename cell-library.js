/**
 * NTT Store - Module Thư viện Thông tin Cell Pin (cell-library.js)
 * Tính năng:
 * - Tích hợp trực tiếp thành 1 tab "Cell pin" ngay trong thanh điều hướng (App Shop & App Khách).
 * - Đầy đủ thông số chuyên sâu (Dung lượng, Dòng xả, Nội trở, Điện áp, Sạc, Trọng lượng, Chu kỳ, Phù hợp máy, Đánh giá Shop).
 * - Hỗ trợ tải ảnh thật từ điện thoại/máy tính kèm tự động nén nhẹ (~25–45KB/ảnh) hoặc dán link ảnh.
 * - Tìm kiếm, phân loại đa tiêu chí (Size / Hãng / Nhu cầu / Trạng thái & Hóa học / Sắp xếp) và So sánh 2 Cell cạnh nhau.
 * - Tự động đồng bộ thời gian thực qua Firebase Realtime Database (Bảo mật Mức 2, dùng chung phiên đăng nhập với firebase-sync.js).
 */
(function () {
  'use strict';

  // ===== CẤU HÌNH FIREBASE & LƯU TRỮ (DÙNG CHUNG VỚI FIREBASE-SYNC.JS) =====
  const FIREBASE_DB_URL = 'https://ntt-store-44e54-default-rtdb.asia-southeast1.firebasedatabase.app';
  const FIREBASE_API_KEY = 'AIzaSyBBTXzFWJMZBQWv0SQRYjgAcR9yuJIz6LY';
  const FIREBASE_ROOT_NODE = 'ntt_store_v1';
  const FIREBASE_CELLS_NODE = 'cells';
  const AUTH_STORAGE_KEY = 'ntt_store_fb_auth_v1';
  const LOCAL_CELLS_KEY = 'ntt_store_cell_library_v1';

  // ===== DANH SÁCH 7 CELL MẪU NẠP SẴN BAN ĐẦU =====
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
      voltage: '3.6V / 4.2V / 2.5V',
      chargeSpec: 'Chuẩn 1.25A / Nhanh 4A',
      chemistry: 'INR (NMC)',
      weight: '~45g',
      cycleLife: '500 – 800 chu kỳ',
      origin: 'Hàn Quốc / Malaysia (Vỏ xanh lá)',
      purposes: ['Khoan / Bắn vít', 'Cưa / Bù lông vừa'],
      status: 'available',
      wrapColor: '#16a34a',
      image: '',
      shopNote: 'Cell quốc dân cực kỳ bền bỉ, ít tụt áp, tuổi thọ rất cao. Rất phù hợp đóng pin 10 cell - 15 cell cho máy khoan, bắn vít và máy gia đình.'
    },
    {
      id: 'cell_eve_25p',
      name: 'EVE INR18650-25P',
      shortName: 'EVE 25P',
      brand: 'EVE',
      size: '18650',
      capacityMah: 2500,
      dischargeContA: 30,
      dischargePulseA: 40,
      irMin: 11,
      irMax: 13,
      irText: '11 – 13 mΩ',
      voltage: '3.6V / 4.2V / 2.5V',
      chargeSpec: 'Chuẩn 1.25A / Nhanh 4A',
      chemistry: 'INR (Xả siêu cao)',
      weight: '~46g',
      cycleLife: '500 – 700 chu kỳ',
      origin: 'Trung Quốc chính hãng EVE (Vỏ xanh ngọc)',
      purposes: ['Máy mài / Cắt tải nặng', 'Khoan / Bắn vít', 'Bù lông / Bê tông'],
      status: 'available',
      wrapColor: '#0d9488',
      image: '',
      shopNote: 'Dòng xả liên tục lên tới 30A, nội trở rất thấp, chạy máy mài góc hay khoan rút lõi ít nóng và không bị ngắt mạch. Giá thành cực tốt trong phân khúc xả cao.'
    },
    {
      id: 'cell_sony_vtc6',
      name: 'Sony / Murata US18650VTC6',
      shortName: 'Sony VTC6',
      brand: 'Sony / Murata',
      size: '18650',
      capacityMah: 3000,
      dischargeContA: 20,
      dischargePulseA: 30,
      irMin: 12,
      irMax: 14,
      irText: '12 – 14 mΩ',
      voltage: '3.6V / 4.2V / 2.0V',
      chargeSpec: 'Chuẩn 1.5A / Nhanh 3A',
      chemistry: 'INR (NMC cao cấp)',
      weight: '~46.5g',
      cycleLife: '600 – 1000 chu kỳ',
      origin: 'Nhật Bản / Singapore (Vỏ xanh đậm)',
      purposes: ['Khoan / Bắn vít', 'Quạt / Đèn / Loa', 'Cưa / Bù lông vừa'],
      status: 'available',
      wrapColor: '#15803d',
      image: '',
      shopNote: 'Dung lượng 3000mAh thật kết hợp dòng xả tốt (15A liên tục, tối đa 30A khi có kiểm soát nhiệt). Cực kỳ trâu bò cho khách cần dùng lâu cả ngày.'
    },
    {
      id: 'cell_eve_20p',
      name: 'EVE INR18650-20P',
      shortName: 'EVE 20P',
      brand: 'EVE',
      size: '18650',
      capacityMah: 2000,
      dischargeContA: 30,
      dischargePulseA: 40,
      irMin: 11,
      irMax: 13,
      irText: '11 – 13 mΩ',
      voltage: '3.6V / 4.2V / 2.5V',
      chargeSpec: 'Chuẩn 1A / Nhanh 4A',
      chemistry: 'INR (Xả siêu cao)',
      weight: '~44g',
      cycleLife: '600 – 800 chu kỳ',
      origin: 'Trung Quốc chính hãng EVE (Vỏ xanh xám)',
      purposes: ['Máy mài / Cắt tải nặng', 'Khoan / Bắn vít', 'Bù lông / Bê tông'],
      status: 'available',
      wrapColor: '#0284c7',
      image: '',
      shopNote: 'Chuyên trị tải nặng với chi phí tiết kiệm. Khối 10 cell đạt 4Ah nhưng xả cực khỏe, rất hợp cho anh em thợ dùng máy mài, máy cắt cầm tay.'
    },
    {
      id: 'cell_lishen_2000',
      name: 'Lishen LR18650LA (Xám 2000mAh)',
      shortName: 'Lishen Xám 2000',
      brand: 'Lishen',
      size: '18650',
      capacityMah: 2000,
      dischargeContA: 20,
      dischargePulseA: 30,
      irMin: 13,
      irMax: 15,
      irText: '13 – 15 mΩ',
      voltage: '3.6V / 4.2V / 2.5V',
      chargeSpec: 'Chuẩn 1A / Nhanh 2A',
      chemistry: 'INR (Xả cao phổ thông)',
      weight: '~44g',
      cycleLife: '500 – 600 chu kỳ',
      origin: 'Trung Quốc chính hãng Lishen (Vỏ xám)',
      purposes: ['Khoan / Bắn vít', 'Quạt / Đèn / Loa'],
      status: 'available',
      wrapColor: '#64748b',
      image: '',
      shopNote: 'Lựa chọn ngon - bổ - rẻ được nhiều khách tin dùng nhất cho máy khoan bắn vít phổ thông, pin 5 cell - 10 cell chi phí mềm mà độ ổn định rất tốt.'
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
      irMin: 10,
      irMax: 12,
      irText: '10 – 12 mΩ',
      voltage: '3.6V / 4.2V / 2.5V',
      chargeSpec: 'Chuẩn 2A / Nhanh 6A',
      chemistry: 'INR (21700 Xả cao)',
      weight: '~68g',
      cycleLife: '500 – 800 chu kỳ',
      origin: 'Hàn Quốc / Malaysia (Vỏ xanh tím nhạt)',
      purposes: ['Máy mài / Cắt tải nặng', 'Bù lông / Bê tông', 'Khoan / Bắn vít'],
      status: 'available',
      wrapColor: '#6366f1',
      image: '',
      shopNote: 'Đóng khối 5 cell 21700 gọn nhẹ nhưng dung lượng đạt ngay 4Ah và xả 35A mạnh mẽ. Cực kỳ mát pin khi lắp máy mài, máy đục bê tông pin.'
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
      voltage: '3.6V / 4.2V / 2.5V',
      chargeSpec: 'Chuẩn 4.2A / Nhanh 8.4A',
      chemistry: 'INR (Hiệu năng đỉnh cao)',
      weight: '~67g',
      cycleLife: '600 – 800 chu kỳ',
      origin: 'Đài Loan chính hãng Molicel (Vỏ xám trắng)',
      purposes: ['Máy mài / Cắt tải nặng', 'Bù lông / Bê tông'],
      status: 'preorder',
      wrapColor: '#475569',
      image: '',
      shopNote: 'Vua dòng xả trong phân khúc 21700 (xả thật 45A liên tục, nội trở siêu thấp dưới 11mΩ). Chuyên đóng pin siêu tải cho máy công cụ hạng nặng và cưa xích pin.'
    }
  ];

  const ALL_PURPOSES = [
    'Khoan / Bắn vít',
    'Máy mài / Cắt tải nặng',
    'Bù lông / Bê tông',
    'Cưa / Bù lông vừa',
    'Quạt / Đèn / Loa',
    'Xe điện / Lưu trữ'
  ];

  const STATUS_META = {
    available: { label: 'Sẵn hàng đóng', cls: 'ntt-cl-status-ok' },
    preorder: { label: 'Đặt trước', cls: 'ntt-cl-status-warn' },
    out: { label: 'Tạm hết hàng', cls: 'ntt-cl-status-out' }
  };

  // ===== TRẠNG THÁI ỨNG DỤNG =====
  let cellsList = [];
  let searchQuery = '';
  let filterSize = 'ALL';
  let filterBrand = 'ALL';
  let filterNeed = 'ALL';
  let filterStatusChem = 'ALL';
  let sortBy = 'DEFAULT';
  let compareIds = [];
  let activeDetailId = null;
  let editingCellId = null;
  let formImageData = '';
  let deleteConfirmId = null;
  let deleteResetTimer = null;
  let cellsEventSource = null;
  let cellsReconnectTimer = null;
  let isApplyingCloud = false;
  let syncStatusText = 'Đang đồng bộ...';
  let syncStatusKind = 'info';
  let cachedTabContainer = null;
  let cachedPanelsHost = null;
  let isCellTabOpen = false;
  let isDarkThemeActive = false;

  // ===== TIỆN ÍCH CƠ BẢN =====
  function isCustomerMode() {
    try {
      // Đọc trực tiếp biến global let isCustomerPreviewActive từ index.html
      if (typeof isCustomerPreviewActive !== 'undefined' && isCustomerPreviewActive) {
        return true;
      }
      if (typeof window.isCustomerPreviewActive !== 'undefined' && window.isCustomerPreviewActive) {
        return true;
      }
      const params = new URLSearchParams(window.location.search);
      if (params.get('khach') === '1') {
        return true;
      }
      // Dự phòng: kiểm tra nút tab "Định giá" bị ẩn ở chế độ Khách
      if (cachedTabContainer) {
        const calcBtn = Array.from(cachedTabContainer.children).find(function (b) {
          return b.tagName === 'BUTTON' && (b.textContent || '').indexOf('Định giá') !== -1;
        });
        if (calcBtn && (calcBtn.classList.contains('hidden') || window.getComputedStyle(calcBtn).display === 'none')) {
          return true;
        }
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  function isElementVisible(el) {
    if (!el) return false;
    if (el.classList && el.classList.contains('hidden')) return false;
    const st = window.getComputedStyle(el);
    return st.display !== 'none' && st.visibility !== 'hidden';
  }

  function hasVisibleLockInButton(btn) {
    if (!btn || !isElementVisible(btn)) return false;
    const walker = document.createTreeWalker(btn, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.indexOf('🔒') !== -1 || node.nodeValue.indexOf('🔐') !== -1)) {
        let cur = node.parentElement;
        let visible = true;
        while (cur && cur !== btn) {
          if (!isElementVisible(cur)) {
            visible = false;
            break;
          }
          cur = cur.parentElement;
        }
        if (visible) return true;
      }
    }
    return false;
  }

  function isCustomerVipActive() {
    // 1. Kiểm tra hàm VIP gốc trong index.html nếu có
    try {
      if (typeof isCustomerVipUnlocked === 'function') return Boolean(isCustomerVipUnlocked());
    } catch (e) {}
    try {
      if (typeof isVipUnlocked === 'function') return Boolean(isVipUnlocked());
    } catch (e) {}
    try {
      if (typeof hasActiveCustomerVipSession === 'function') return Boolean(hasActiveCustomerVipSession());
    } catch (e) {}
    try {
      if (typeof getCustomerVipSession === 'function') {
        const sess = getCustomerVipSession();
        return Boolean(sess && (!sess.expiresAt || sess.expiresAt > Date.now()));
      }
    } catch (e) {}

    // 2. Đồng bộ chính xác theo ổ khóa 🔒 trên 2 tab VIP gốc ("Công suất" & "Kiến thức")
    if (cachedTabContainer) {
      const vipTabs = Array.from(cachedTabContainer.children).filter(function (b) {
        if (b.tagName !== 'BUTTON' || b.id === 'ntt-cl-nav-tab') return false;
        const txt = (b.textContent || '').trim();
        return txt.indexOf('Kiến thức') !== -1 || txt.indexOf('Công suất') !== -1;
      });
      if (vipTabs.length > 0) {
        const anyLocked = vipTabs.some(function (b) {
          return hasVisibleLockInButton(b);
        });
        return !anyLocked;
      }
    }

    // 3. Dự phòng kiểm tra phiên VIP trong localStorage
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || '';
        if (/vip|customer.*session|customer.*auth/i.test(k) && k !== AUTH_STORAGE_KEY) {
          const raw = localStorage.getItem(k);
          if (!raw) continue;
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object' && parsed.phone && parsed.expiresAt && parsed.expiresAt > Date.now()) {
            return true;
          }
        }
      }
    } catch (e) {}

    return false;
  }

  function isCellTabLocked() {
    return isCustomerMode() && !isCustomerVipActive();
  }

  function triggerNativeVipLoginModal() {
    const fnNames = [
      'openCustomerAuthModal',
      'openCustomerLoginModal',
      'openVipLoginModal',
      'openCustomerVipModal',
      'showCustomerAuthModal'
    ];
    for (let i = 0; i < fnNames.length; i++) {
      try {
        if (typeof window[fnNames[i]] === 'function') {
          window[fnNames[i]]();
          return true;
        }
      } catch (e) {}
    }
    try { if (typeof openCustomerAuthModal === 'function') { openCustomerAuthModal(); return true; } } catch (e) {}
    try { if (typeof openCustomerLoginModal === 'function') { openCustomerLoginModal(); return true; } } catch (e) {}
    try { if (typeof openVipLoginModal === 'function') { openVipLoginModal(); return true; } } catch (e) {}

    // Tìm nút mở khung đăng nhập VIP trên giao diện gốc
    try {
      const btns = Array.from(document.querySelectorAll('button'));
      const vipBtn = btns.find(function (b) {
        if (b.id === 'ntt-cl-nav-tab') return false;
        const oc = (b.getAttribute('onclick') || '').toLowerCase();
        const id = (b.id || '').toLowerCase();
        return (
          oc.indexOf('customerauth') !== -1 ||
          oc.indexOf('viplogin') !== -1 ||
          oc.indexOf('customerlogin') !== -1 ||
          id.indexOf('customer-auth') !== -1 ||
          id.indexOf('vip-login') !== -1
        );
      });
      if (vipBtn) {
        vipBtn.click();
        return true;
      }
    } catch (e) {}

    // Mở trực tiếp modal đăng nhập Khách VIP nếu tìm thấy trong DOM
    try {
      const modals = Array.from(document.querySelectorAll('[id*="modal"]'));
      const vipModal = modals.find(function (m) {
        const id = (m.id || '').toLowerCase();
        return (
          id.indexOf('customer-auth') !== -1 ||
          id.indexOf('customer-login') !== -1 ||
          id.indexOf('vip-login') !== -1 ||
          id.indexOf('vip-auth') !== -1
        );
      });
      if (vipModal) {
        vipModal.classList.remove('hidden');
        return true;
      }
    } catch (e) {}

    return false;
  }

  function syncCustomerAccessUI() {
    const cust = isCustomerMode();
    const locked = isCellTabLocked();

    // 1. Hiện / ẩn ổ khóa 🔒 trên tab "Cell pin" đồng bộ với "Công suất 🔒" & "Kiến thức 🔒"
    const lockSpan = document.getElementById('ntt-cl-tab-lock');
    if (lockSpan) {
      lockSpan.style.display = locked ? 'inline' : 'none';
    }
    const navTab = document.getElementById('ntt-cl-nav-tab');
    if (navTab) {
      navTab.setAttribute('data-locked', locked ? '1' : '0');
    }

    // 2. Ẩn nút "Thêm cell" & nhãn Cloud kỹ thuật ở App Khách
    const addBtn = document.getElementById('ntt-cl-top-add-btn');
    if (addBtn) {
      addBtn.style.display = cust ? 'none' : 'inline-flex';
    }
    const syncBadge = document.getElementById('ntt-cl-sync-badge');
    if (syncBadge) {
      syncBadge.style.display = cust ? 'none' : 'inline-block';
    }

    // 3. Nếu đang mở tab Cell pin mà khách chưa có VIP (hoặc vừa hết VIP / chuyển sang xem thử Khách) -> khóa & đóng ngay
    if (isCellTabOpen && locked) {
      closeCellLibrary();
      ['ntt-cl-modal-form', 'ntt-cl-modal-detail', 'ntt-cl-modal-compare'].forEach(function (mid) {
        const m = document.getElementById(mid);
        if (m) m.classList.remove('open');
      });
    } else if (isCellTabOpen) {
      renderCellsGrid();
    }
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
      if (typeof window.showToast === 'function') {
        window.showToast(msg);
        return;
      }
    } catch (e) {}

    // Toast dự phòng nếu trang chính không có showToast
    let box = document.getElementById('ntt-cl-fallback-toast');
    if (!box) {
      box = document.createElement('div');
      box.id = 'ntt-cl-fallback-toast';
      box.className = 'ntt-cl-toast';
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.classList.add('show');
    clearTimeout(box._t);
    box._t = setTimeout(function () {
      box.classList.remove('show');
    }, 2800);
  }

  function normalizeFirebaseArray(val) {
    if (val === false || val === null || val === undefined) return [];
    if (Array.isArray(val)) return val.filter(function (x) { return x && typeof x === 'object'; });
    if (typeof val === 'object') {
      return Object.values(val).filter(function (x) { return x && typeof x === 'object'; });
    }
    return [];
  }

  function parseAvgIr(cell) {
    const minV = parseFloat(cell.irMin);
    const maxV = parseFloat(cell.irMax);
    if (!isNaN(minV) && !isNaN(maxV)) return (minV + maxV) / 2;
    if (!isNaN(minV)) return minV;
    const m = String(cell.irText || '').match(/(\d+(?:\.\d+)?)/g);
    if (m && m.length >= 2) return (parseFloat(m[0]) + parseFloat(m[1])) / 2;
    if (m && m.length === 1) return parseFloat(m[0]);
    return NaN;
  }

  function getCellIrDisplay(cell) {
    if (cell.irText && String(cell.irText).trim()) return String(cell.irText).trim();
    const minV = parseFloat(cell.irMin);
    const maxV = parseFloat(cell.irMax);
    if (!isNaN(minV) && !isNaN(maxV)) return minV + ' – ' + maxV + ' mΩ';
    if (!isNaN(minV)) return minV + ' mΩ';
    return 'Đang cập nhật';
  }

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_CELLS));
  }

  function loadLocalCells() {
    try {
      const raw = localStorage.getItem(LOCAL_CELLS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          cellsList = parsed;
          return;
        }
      }
    } catch (e) {}
    cellsList = cloneDefaults();
    saveLocalCellsOnly();
  }

  function saveLocalCellsOnly() {
    try {
      localStorage.setItem(LOCAL_CELLS_KEY, JSON.stringify(cellsList));
    } catch (e) {}
    updateHomeEntryCount();
  }

  // ===== TỰ ĐỘNG ĐỒNG BỘ CHẾ ĐỘ SÁNG / XƯỞNG TỐI VỚI INDEX.HTML =====
  function detectAppDarkMode() {
    try {
      const htmlCls = (document.documentElement.className || '').toLowerCase();
      const bodyCls = (document.body.className || '').toLowerCase();
      const htmlTheme = (document.documentElement.getAttribute('data-theme') || '').toLowerCase();
      const bodyTheme = (document.body.getAttribute('data-theme') || '').toLowerCase();
      if (
        htmlCls.indexOf('dark') !== -1 ||
        bodyCls.indexOf('dark') !== -1 ||
        htmlTheme === 'dark' ||
        bodyTheme === 'dark'
      ) {
        return true;
      }

      // Kiểm tra độ sáng màu nền thực tế của body / html
      const checkElBg = function (el) {
        if (!el) return null;
        const bg = window.getComputedStyle(el).backgroundColor || '';
        const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
        if (!m) return null;
        const alpha = m[4] !== undefined ? parseFloat(m[4]) : 1;
        if (alpha <= 0.1) return null;
        const lum = 0.299 * parseInt(m[1], 10) + 0.587 * parseInt(m[2], 10) + 0.114 * parseInt(m[3], 10);
        return lum < 128;
      };

      const bodyDark = checkElBg(document.body);
      if (bodyDark !== null) return bodyDark;
      const htmlDark = checkElBg(document.documentElement);
      if (htmlDark !== null) return htmlDark;
    } catch (e) {}
    return false;
  }

  function syncThemeClass() {
    isDarkThemeActive = detectAppDarkMode();
    const targets = [
      document.getElementById('ntt-cl-panel'),
      document.getElementById('ntt-cl-compare-bar'),
      document.getElementById('ntt-cl-modal-detail'),
      document.getElementById('ntt-cl-modal-compare'),
      document.getElementById('ntt-cl-modal-form')
    ];
    targets.forEach(function (el) {
      if (el) el.classList.toggle('ntt-cl-is-dark', isDarkThemeActive);
    });
    if (cachedTabContainer) {
      cachedTabContainer.classList.toggle('ntt-cl-tabbar-dark', isDarkThemeActive);
    }
  }

  function watchThemeChanges() {
    syncThemeClass();
    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(function () {
      syncThemeClass();
    });
    const opts = { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] };
    if (document.documentElement) observer.observe(document.documentElement, opts);
    if (document.body) observer.observe(document.body, opts);

    // Kiểm tra lại nhẹ sau khi người dùng bấm nút chuyển Sáng/Tối ở thanh Header
    document.addEventListener('click', function () {
      setTimeout(syncThemeClass, 60);
    }, true);
  }

  // ===== ĐỒNG BỘ FIREBASE BẢO MẬT MỨC 2 (DÙNG CHUNG PHIÊN ĐĂNG NHẬP) =====
  function getStoredShopAuth() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.refreshToken ? parsed : null;
    } catch (e) {
      return null;
    }
  }

  async function getValidAuthToken(forceRefresh) {
    const auth = getStoredShopAuth();
    if (!auth) return null;
    if (!forceRefresh && auth.idToken && auth.expiresAt && Date.now() < auth.expiresAt - 120000) {
      return auth.idToken;
    }
    try {
      const res = await fetch(
        'https://securetoken.googleapis.com/v1/token?key=' + encodeURIComponent(FIREBASE_API_KEY),
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(auth.refreshToken)
        }
      );
      const data = await res.json();
      if (!res.ok || !data || !data.id_token) return null;
      const expiresInSec = parseInt(data.expires_in, 10) || 3600;
      const updated = Object.assign({}, auth, {
        idToken: data.id_token,
        refreshToken: data.refresh_token || auth.refreshToken,
        expiresAt: Date.now() + expiresInSec * 1000
      });
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated));
      return updated.idToken;
    } catch (e) {
      return null;
    }
  }

  function setCellsSyncStatus(text, kind) {
    syncStatusText = text;
    syncStatusKind = kind || 'info';
    const badge = document.getElementById('ntt-cl-sync-badge');
    if (badge) {
      badge.textContent = text;
      badge.className = 'ntt-cl-sync-badge ntt-cl-sync-' + syncStatusKind;
    }
  }

  async function syncCellsToFirebase(showNotice) {
    if (isApplyingCloud || isCustomerMode()) return;
    try {
      let token = await getValidAuthToken(false);
      if (!token) {
        setCellsSyncStatus('🔒 Chưa đăng nhập Shop (lưu máy)', 'warn');
        if (showNotice) {
          safeToast('🔒 Đã lưu trên máy! Hãy đăng nhập Chủ Shop ở cuối Trang chủ để đẩy lên Cloud.');
        }
        return;
      }

      setCellsSyncStatus('Đang đồng bộ...', 'info');
      const payload = cellsList.length === 0 ? false : cellsList;
      const buildUrl = function (tk) {
        return FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '/' + FIREBASE_CELLS_NODE + '.json?auth=' + encodeURIComponent(tk);
      };

      let res = await fetch(buildUrl(token), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.status === 401) {
        token = await getValidAuthToken(true);
        if (token) {
          res = await fetch(buildUrl(token), {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        }
      }

      if (res.status === 401 || res.status === 403) {
        setCellsSyncStatus('🔒 Cần đăng nhập lại Shop', 'warn');
        if (showNotice) safeToast('🔒 Phiên đăng nhập hết hạn, hãy đăng nhập lại Chủ Shop!');
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);

      const now = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      setCellsSyncStatus('✓ Cloud ' + now, 'ok');
    } catch (err) {
      setCellsSyncStatus('Offline (đã lưu máy)', 'err');
    }
  }

  function applyCloudCellsData(val) {
    if (val === undefined) return;
    // Nếu trên Cloud chưa từng có nhánh cells
    if (val === null) {
      if (!isCustomerMode() && getStoredShopAuth()) {
        // Tự động đẩy danh sách mẫu hiện tại lên Cloud lần đầu
        syncCellsToFirebase(false);
      } else {
        setCellsSyncStatus('Sẵn sàng (dữ liệu mẫu)', 'ok');
      }
      return;
    }

    const list = normalizeFirebaseArray(val);
    isApplyingCloud = true;
    try {
      cellsList = list;
      saveLocalCellsOnly();
      renderIfOpen();
      const now = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      setCellsSyncStatus('✓ Cloud ' + now, 'ok');
    } finally {
      isApplyingCloud = false;
    }
  }

  async function fetchCellsFromFirebase() {
    try {
      const res = await fetch(
        FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '/' + FIREBASE_CELLS_NODE + '.json',
        { cache: 'no-store' }
      );
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      applyCloudCellsData(data);
    } catch (e) {
      setCellsSyncStatus('Offline (dùng dữ liệu máy)', 'err');
    }
  }

  function startCellsRealtimeSync() {
    fetchCellsFromFirebase();
    if (typeof EventSource === 'undefined') return;
    if (cellsEventSource) {
      try { cellsEventSource.close(); } catch (e) {}
    }

    try {
      cellsEventSource = new EventSource(
        FIREBASE_DB_URL + '/' + FIREBASE_ROOT_NODE + '/' + FIREBASE_CELLS_NODE + '.json'
      );

      cellsEventSource.addEventListener('put', function (ev) {
        try {
          const payload = JSON.parse(ev.data);
          if (!payload) return;
          if (payload.path === '/') {
            applyCloudCellsData(payload.data);
          } else {
            fetchCellsFromFirebase();
          }
        } catch (e) {}
      });

      cellsEventSource.addEventListener('patch', function () {
        fetchCellsFromFirebase();
      });

      cellsEventSource.onerror = function () {
        try { cellsEventSource.close(); } catch (e) {}
        cellsEventSource = null;
        if (cellsReconnectTimer) clearTimeout(cellsReconnectTimer);
        cellsReconnectTimer = setTimeout(function () {
          if (navigator.onLine) startCellsRealtimeSync();
        }, 6000);
      };
    } catch (e) {}
  }

  /**
   * Gắn móc an toàn vào nút "Đẩy lên Cloud" & "Tải từ Cloud" của firebase-sync.js
   * để đảm bảo khi bấm Đẩy toàn bộ không bao giờ bị mất nhánh Thư viện Cell Pin.
   */
  function hookMainCloudButtons() {
    if (typeof window.pushAllDataToFirebase === 'function' && !window.pushAllDataToFirebase.__cellsWrapped) {
      const origPush = window.pushAllDataToFirebase;
      const wrappedPush = async function () {
        const res = await origPush.apply(this, arguments);
        await syncCellsToFirebase(false);
        return res;
      };
      wrappedPush.__cellsWrapped = true;
      window.pushAllDataToFirebase = wrappedPush;
    }

    if (typeof window.fetchAllDataFromFirebase === 'function' && !window.fetchAllDataFromFirebase.__cellsWrapped) {
      const origFetch = window.fetchAllDataFromFirebase;
      const wrappedFetch = async function () {
        const res = await origFetch.apply(this, arguments);
        await fetchCellsFromFirebase();
        return res;
      };
      wrappedFetch.__cellsWrapped = true;
      window.fetchAllDataFromFirebase = wrappedFetch;
    }
  }

  // ===== TẠO ẢNH CELL VECTOR SẮC NÉT KHI CHƯA TẢI ẢNH THẬT =====
  function buildCellIllustration(cell, large) {
    if (cell.image && String(cell.image).trim()) {
      return (
        '<img src="' + escapeHtml(cell.image) + '" alt="' + escapeHtml(cell.name) + '" ' +
        'class="ntt-cl-photo' + (large ? ' ntt-cl-photo-lg' : '') + '" loading="lazy" />'
      );
    }
    const wrap = escapeHtml(cell.wrapColor || '#0d9488');
    const title = escapeHtml(cell.shortName || cell.name || 'Cell Pin');
    const sub = escapeHtml((cell.capacityMah || 0) + 'mAh • ' + (cell.dischargeContA || 0) + 'A');
    const sizeTxt = escapeHtml(cell.size || '18650');
    const gradId = 'nttClGrad_' + escapeHtml(String(cell.id || 'x').replace(/[^a-zA-Z0-9_-]/g, '')) + (large ? '_lg' : '');

    return (
      '<div class="ntt-cl-vector-wrap' + (large ? ' ntt-cl-vector-lg' : '') + '">' +
        '<svg class="ntt-cl-vector-svg" viewBox="0 0 240 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="' + gradId + '" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="' + wrap + '" stop-opacity="0.88"/>' +
              '<stop offset="32%" stop-color="' + wrap + '" stop-opacity="1"/>' +
              '<stop offset="100%" stop-color="#0f172a" stop-opacity="0.92"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<rect x="14" y="22" width="10" height="56" rx="3" fill="#94a3b8"/>' +
          '<rect x="210" y="30" width="16" height="40" rx="5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>' +
          '<rect x="22" y="16" width="190" height="68" rx="11" fill="url(#' + gradId + ')"/>' +
          '<rect x="24" y="19" width="186" height="10" rx="5" fill="#ffffff" fill-opacity="0.22"/>' +
          '<rect x="197" y="16" width="5" height="68" fill="#ffffff" fill-opacity="0.22"/>' +
          '<text x="36" y="45" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="14" font-weight="800">' + title + '</text>' +
          '<text x="36" y="64" fill="#e2e8f0" font-family="system-ui,-apple-system,sans-serif" font-size="11.5" font-weight="700">' + sub + '</text>' +
          '<rect x="36" y="70" width="46" height="11" rx="4" fill="#0f172a" fill-opacity="0.38"/>' +
          '<text x="59" y="78.5" text-anchor="middle" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="8.5" font-weight="800">' + sizeTxt + '</text>' +
          '<text x="190" y="55" text-anchor="middle" fill="#ffffff" font-family="system-ui,-apple-system,sans-serif" font-size="16" font-weight="900">+</text>' +
        '</svg>' +
      '</div>'
    );
  }

  // ===== TỰ ĐỘNG NÉN ẢNH SIÊU NHẸ (~25–45KB) TRƯỚC KHI LƯU CLOUD =====
  function compressImageFile(file) {
    return new Promise(function (resolve, reject) {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        reject(new Error('Vui lòng chọn đúng tệp hình ảnh!'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = function () {
        reject(new Error('Không đọc được tệp ảnh này!'));
      };
      reader.onload = function (ev) {
        const img = new Image();
        img.onerror = function () {
          reject(new Error('Ảnh bị lỗi hoặc không được hỗ trợ!'));
        };
        img.onload = function () {
          try {
            const maxDim = 480;
            let w = img.width || maxDim;
            let h = img.height || maxDim;
            if (w > maxDim || h > maxDim) {
              if (w >= h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            let dataUrl = canvas.toDataURL('image/jpeg', 0.78);
            if (dataUrl.length > 90000) {
              dataUrl = canvas.toDataURL('image/jpeg', 0.62);
            }
            resolve(dataUrl);
          } catch (e) {
            reject(new Error('Lỗi nén ảnh, vui lòng thử ảnh khác!'));
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ===== CHÈN CSS RIÊNG BIỆT (HỖ TRỢ SÁNG / TỐI & MỌI MÀN HÌNH) =====
  function injectStyles() {
    if (document.getElementById('ntt-cell-lib-styles')) return;
    const style = document.createElement('style');
    style.id = 'ntt-cell-lib-styles';
    style.textContent = `
      /* ===== TÍCH HỢP TAB "CELL PIN" VÀO THANH ĐIỀU HƯỚNG ===== */
      .ntt-cl-tabbar-7 {
        display: flex !important;
        flex-wrap: nowrap !important;
        align-items: stretch !important;
        justify-content: space-between !important;
        overflow-x: auto;
        scrollbar-width: none;
        gap: 2px !important;
      }
      .ntt-cl-tabbar-7::-webkit-scrollbar {
        display: none;
      }
      .ntt-cl-tabbar-7 > button:not(.hidden) {
        flex: 1 1 0% !important;
        min-width: 46px !important;
        padding-left: 2px !important;
        padding-right: 2px !important;
        white-space: nowrap !important;
      }
      @media (max-width: 420px) {
        .ntt-cl-tabbar-7 > button:not(.hidden) {
          font-size: 9.5px !important;
          min-width: 44px !important;
        }
        .ntt-cl-tabbar-7 > button:not(.hidden) span {
          font-size: 9.5px !important;
        }
      }

      .ntt-cl-nav-tab {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 3px;
        border: none;
        background: transparent;
        color: #64748b;
        border-radius: 16px;
        padding: 7px 4px;
        font-size: 11px;
        font-weight: 700;
        line-height: 1.15;
        cursor: pointer;
        transition: all 0.18s ease;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }
      .ntt-cl-nav-tab:active {
        transform: scale(0.95);
      }
      .ntt-cl-nav-tab svg {
        width: 19px;
        height: 19px;
        flex-shrink: 0;
      }

      /* Khi đang mở tab Cell pin: làm mờ trạng thái active của các tab khác, bật gradient xanh cho tab Cell pin */
      .ntt-cl-tabbar-cell-open > button:not(#ntt-cl-nav-tab):not(.hidden) {
        background: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
        color: #64748b !important;
      }
      .ntt-cl-tabbar-cell-open > button:not(#ntt-cl-nav-tab):not(.hidden) svg,
      .ntt-cl-tabbar-cell-open > button:not(#ntt-cl-nav-tab):not(.hidden) span {
        color: #64748b !important;
      }
      .ntt-cl-tabbar-cell-open > #ntt-cl-nav-tab {
        background: linear-gradient(135deg, #0284c7 0%, #2563eb 55%, #4f46e5 100%) !important;
        color: #ffffff !important;
        box-shadow: 0 6px 16px -4px rgba(37, 99, 235, 0.5) !important;
      }
      .ntt-cl-tabbar-cell-open > #ntt-cl-nav-tab svg,
      .ntt-cl-tabbar-cell-open > #ntt-cl-nav-tab span {
        color: #ffffff !important;
      }
      .ntt-cl-tabbar-dark .ntt-cl-nav-tab,
      .ntt-cl-tabbar-dark.ntt-cl-tabbar-cell-open > button:not(#ntt-cl-nav-tab):not(.hidden),
      .ntt-cl-tabbar-dark.ntt-cl-tabbar-cell-open > button:not(#ntt-cl-nav-tab):not(.hidden) svg,
      .ntt-cl-tabbar-dark.ntt-cl-tabbar-cell-open > button:not(#ntt-cl-nav-tab):not(.hidden) span {
        color: #94a3b8 !important;
      }

      /* ===== TAB NỘI DUNG THƯ VIỆN CELL PIN (NẰM THẲNG TRONG <main> NHƯ 6 TAB GỐC) ===== */
      #ntt-cl-panel {
        width: 100%;
        padding-bottom: 108px;
        animation: nttClFadeIn 0.16s ease-out;
      }
      #ntt-cl-panel.hidden {
        display: none !important;
      }
      @keyframes nttClFadeIn {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .ntt-cl-top-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 18px;
        padding: 13px;
        margin-bottom: 12px;
        box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
      }
      .ntt-cl-top-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 11px;
        flex-wrap: wrap;
      }
      .ntt-cl-top-title {
        font-size: 15px;
        font-weight: 800;
        color: #0f172a;
        line-height: 1.25;
      }
      .ntt-cl-top-sub {
        font-size: 11px;
        font-weight: 600;
        color: #64748b;
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 2px;
      }
      .ntt-cl-sync-badge {
        font-size: 10px;
        font-weight: 800;
        padding: 1px 7px;
        border-radius: 6px;
      }
      .ntt-cl-sync-ok { background: #dcfce7; color: #166534; }
      .ntt-cl-sync-warn { background: #fef3c7; color: #92400e; }
      .ntt-cl-sync-err { background: #ffe4e6; color: #be123c; }
      .ntt-cl-sync-info { background: #e0f2fe; color: #0369a1; }

      .ntt-cl-header-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }
      .ntt-cl-btn-top {
        height: 33px;
        padding: 0 11px;
        border-radius: 10px;
        border: none;
        font-size: 11.5px;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        transition: transform 0.12s ease;
      }
      .ntt-cl-btn-top:active { transform: scale(0.95); }
      .ntt-cl-btn-add {
        background: #10b981;
        color: #ffffff;
      }
      .ntt-cl-btn-compare-top {
        background: #f1f5f9;
        color: #1e293b;
        border: 1px solid #cbd5e1;
      }

      /* ===== TÌM KIẾM & BỘ LỌC ===== */
      .ntt-cl-search-wrap {
        position: relative;
        margin-bottom: 10px;
      }
      .ntt-cl-search-input {
        width: 100%;
        height: 40px;
        padding: 0 36px 0 36px;
        border-radius: 12px;
        border: 1px solid #cbd5e1 !important;
        background: #f8fafc !important;
        color: #0f172a !important;
        font-size: 13px;
        font-weight: 600;
        outline: none;
        box-sizing: border-box;
      }
      .ntt-cl-search-input:focus {
        border-color: #0284c7 !important;
        background: #ffffff !important;
        box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
      }
      .ntt-cl-search-icon {
        position: absolute;
        left: 11px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 14px;
        opacity: 0.65;
        pointer-events: none;
      }
      .ntt-cl-search-clear {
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
        font-weight: 800;
        font-size: 13px;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
      }
      .ntt-cl-search-clear.show { display: flex; }

      .ntt-cl-pills-row {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 4px;
        scrollbar-width: none;
      }
      .ntt-cl-pills-row::-webkit-scrollbar { display: none; }
      .ntt-cl-pills-row + .ntt-cl-pills-row { margin-top: 5px; }

      .ntt-cl-pill {
        flex-shrink: 0;
        padding: 5px 11px;
        border-radius: 999px;
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        color: #334155;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: all 0.14s ease;
      }
      .ntt-cl-pill.active {
        background: #0284c7;
        border-color: #0284c7;
        color: #ffffff;
      }

      /* ===== BỘ LỌC PHÂN LOẠI CHỈNH CHU (LƯỚI 2x2 TRÊN MOBILE / 4 CỘT TRÊN PC) ===== */
      .ntt-cl-filter-section {
        margin-top: 8px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .ntt-cl-size-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .ntt-cl-size-chip {
        padding: 5px 11px;
        border-radius: 999px;
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        color: #334155;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: all 0.14s ease;
      }
      .ntt-cl-size-chip .ntt-cl-chip-cnt {
        font-size: 10px;
        font-weight: 800;
        padding: 1px 5px;
        border-radius: 999px;
        background: #e2e8f0;
        color: #475569;
      }
      .ntt-cl-size-chip.active {
        background: #0284c7;
        border-color: #0284c7;
        color: #ffffff;
      }
      .ntt-cl-size-chip.active .ntt-cl-chip-cnt {
        background: rgba(255, 255, 255, 0.24);
        color: #ffffff;
      }

      .ntt-cl-filter-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }
      @media (min-width: 640px) {
        .ntt-cl-filter-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
      .ntt-cl-filter-field {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .ntt-cl-filter-lbl {
        font-size: 10px;
        font-weight: 800;
        color: #64748b;
        padding-left: 2px;
        text-transform: uppercase;
        letter-spacing: 0.02em;
      }
      .ntt-cl-filter-select {
        width: 100%;
        height: 34px;
        border-radius: 10px;
        border: 1px solid #cbd5e1 !important;
        background: #f8fafc !important;
        color: #0f172a !important;
        font-size: 11.5px;
        font-weight: 700;
        padding: 0 8px;
        outline: none;
        cursor: pointer;
        box-sizing: border-box;
        text-overflow: ellipsis;
      }
      .ntt-cl-filter-select:focus,
      .ntt-cl-filter-select.is-filtered {
        border-color: #0284c7 !important;
        background: #f0f9ff !important;
        color: #0369a1 !important;
      }

      .ntt-cl-active-filters {
        display: none;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        padding-top: 6px;
        border-top: 1px dashed #e2e8f0;
      }
      .ntt-cl-active-filters.show {
        display: flex;
      }
      .ntt-cl-active-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px 8px;
        border-radius: 999px;
        background: #e0f2fe;
        color: #0369a1;
        border: 1px solid #bae6fd;
        font-size: 11px;
        font-weight: 700;
      }
      .ntt-cl-active-chip button {
        border: none;
        background: transparent;
        color: inherit;
        font-size: 13px;
        font-weight: 900;
        line-height: 1;
        cursor: pointer;
        padding: 0 2px;
      }
      .ntt-cl-clear-all-btn {
        margin-left: auto;
        border: none;
        background: #fee2e2;
        color: #be123c;
        font-size: 11px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        cursor: pointer;
      }

      /* ===== LƯỚI THẺ CELL PIN ===== */
      .ntt-cl-grid {
        display: grid;
        grid-template-columns: repeat(1, minmax(0, 1fr));
        gap: 12px;
      }
      @media (min-width: 560px) {
        .ntt-cl-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      .ntt-cl-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);
        display: flex;
        flex-direction: column;
        transition: transform 0.14s ease, border-color 0.14s ease;
      }
      .ntt-cl-card.selected-compare {
        border-color: #0284c7;
        box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.25);
      }

      .ntt-cl-card-media {
        position: relative;
        height: 132px;
        background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        cursor: pointer;
      }
      .ntt-cl-photo {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .ntt-cl-photo-lg {
        width: 100%;
        max-height: 240px;
        object-fit: contain;
        background: #0f172a;
        border-radius: 14px;
      }
      .ntt-cl-vector-wrap {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 10px 18px;
        box-sizing: border-box;
      }
      .ntt-cl-vector-lg {
        height: 150px;
        background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
        border-radius: 14px;
      }
      .ntt-cl-vector-svg {
        width: 100%;
        max-width: 220px;
        height: auto;
        filter: drop-shadow(0 6px 10px rgba(15, 23, 42, 0.18));
      }

      .ntt-cl-media-badges {
        position: absolute;
        top: 8px;
        left: 8px;
        right: 8px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
        pointer-events: none;
      }
      .ntt-cl-size-badge {
        background: rgba(15, 23, 42, 0.78);
        color: #ffffff;
        font-size: 10.5px;
        font-weight: 800;
        padding: 3px 8px;
        border-radius: 8px;
        backdrop-filter: blur(4px);
      }
      .ntt-cl-status-pill {
        font-size: 10px;
        font-weight: 800;
        padding: 3px 8px;
        border-radius: 999px;
      }
      .ntt-cl-status-ok { background: #dcfce7; color: #166534; border: 1px solid #86efac; }
      .ntt-cl-status-warn { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
      .ntt-cl-status-out { background: #ffe4e6; color: #9f1239; border: 1px solid #fda4af; }

      .ntt-cl-card-body {
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 1;
      }
      .ntt-cl-brand-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: 11px;
        font-weight: 700;
        color: #0284c7;
      }
      .ntt-cl-card-name {
        font-size: 15px;
        font-weight: 800;
        color: #0f172a;
        line-height: 1.25;
        cursor: pointer;
      }
      .ntt-cl-metrics {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
      }
      .ntt-cl-metric-box {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 6px 4px;
        text-align: center;
      }
      .ntt-cl-metric-lbl {
        font-size: 9.5px;
        font-weight: 700;
        color: #64748b;
        text-transform: uppercase;
      }
      .ntt-cl-metric-val {
        font-size: 12px;
        font-weight: 800;
        color: #0f172a;
        margin-top: 2px;
      }
      .ntt-cl-metric-val.highlight-a { color: #d97706; }
      .ntt-cl-metric-val.highlight-cap { color: #0284c7; }
      .ntt-cl-metric-val.highlight-ir { color: #059669; }

      .ntt-cl-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .ntt-cl-tag {
        font-size: 10.5px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 6px;
        background: #eff6ff;
        color: #1d4ed8;
        border: 1px solid #dbeafe;
      }

      .ntt-cl-card-note {
        font-size: 11.5px;
        color: #475569;
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .ntt-cl-card-actions {
        margin-top: auto;
        padding-top: 8px;
        border-top: 1px solid #f1f5f9;
        display: flex;
        gap: 6px;
      }
      .ntt-cl-btn {
        height: 34px;
        border-radius: 10px;
        border: none;
        font-size: 11.5px;
        font-weight: 800;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 0 10px;
        transition: transform 0.12s ease;
      }
      .ntt-cl-btn:active { transform: scale(0.96); }
      .ntt-cl-btn-primary {
        flex: 1;
        background: #0284c7;
        color: #ffffff;
      }
      .ntt-cl-btn-outline {
        background: #f1f5f9;
        color: #334155;
        border: 1px solid #cbd5e1;
      }
      .ntt-cl-btn-outline.active {
        background: #e0f2fe;
        color: #0369a1;
        border-color: #38bdf8;
      }
      .ntt-cl-btn-edit {
        background: #fef3c7;
        color: #92400e;
        border: 1px solid #fcd34d;
      }
      .ntt-cl-btn-danger {
        background: #ffe4e6;
        color: #be123c;
        border: 1px solid #fda4af;
      }

      /* ===== THANH SO SÁNH NỔI Ở ĐÁY ===== */
      .ntt-cl-compare-bar {
        position: fixed;
        left: 12px;
        right: 12px;
        bottom: 84px;
        z-index: 45;
        max-width: 756px;
        margin: 0 auto;
        background: #0f172a;
        color: #ffffff;
        border-radius: 16px;
        padding: 10px 12px;
        box-shadow: 0 12px 30px rgba(15, 23, 42, 0.35);
        border: 1px solid rgba(56, 189, 248, 0.4);
        display: none;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .ntt-cl-compare-bar.show { display: flex; }
      .ntt-cl-compare-bar-info {
        font-size: 12px;
        font-weight: 700;
        min-width: 0;
        flex: 1;
        line-height: 1.35;
      }
      .ntt-cl-compare-bar-btns {
        display: flex;
        gap: 6px;
        flex-shrink: 0;
      }

      /* ===== MODAL CHI TIẾT / SO SÁNH / THÊM SỬA ===== */
      .ntt-cl-modal {
        position: fixed;
        inset: 0;
        z-index: 9600;
        background: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(4px);
        display: none;
        align-items: flex-end;
        justify-content: center;
        padding: 0;
      }
      @media (min-width: 600px) {
        .ntt-cl-modal {
          align-items: center;
          padding: 16px;
        }
      }
      .ntt-cl-modal.open { display: flex; }

      .ntt-cl-modal-box {
        width: 100%;
        max-width: 640px;
        max-height: 92vh;
        background: #ffffff;
        color: #0f172a;
        border-radius: 20px 20px 0 0;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 20px 45px rgba(15, 23, 42, 0.35);
      }
      @media (min-width: 600px) {
        .ntt-cl-modal-box { border-radius: 20px; }
      }

      .ntt-cl-modal-head {
        padding: 13px 16px;
        border-bottom: 1px solid #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        background: #f8fafc;
      }
      .ntt-cl-modal-title {
        font-size: 15px;
        font-weight: 800;
        color: #0f172a;
      }
      .ntt-cl-modal-close {
        width: 32px;
        height: 32px;
        border-radius: 10px;
        border: 1px solid #cbd5e1;
        background: #ffffff;
        color: #334155;
        font-size: 18px;
        font-weight: 800;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ntt-cl-modal-content {
        padding: 14px 16px 20px 16px;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
        flex: 1;
      }

      /* Bảng thông số chi tiết */
      .ntt-cl-spec-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12.5px;
        margin-top: 10px;
      }
      .ntt-cl-spec-table tr {
        border-bottom: 1px solid #f1f5f9;
      }
      .ntt-cl-spec-table td {
        padding: 8px 4px;
        vertical-align: top;
      }
      .ntt-cl-spec-table td:first-child {
        color: #64748b;
        font-weight: 700;
        width: 42%;
      }
      .ntt-cl-spec-table td:last-child {
        color: #0f172a;
        font-weight: 700;
        text-align: right;
      }

      .ntt-cl-review-box {
        margin-top: 12px;
        padding: 12px;
        border-radius: 14px;
        background: #f0f9ff;
        border: 1px solid #bae6fd;
      }
      .ntt-cl-review-title {
        font-size: 12px;
        font-weight: 800;
        color: #0369a1;
        margin-bottom: 4px;
      }
      .ntt-cl-review-text {
        font-size: 12.5px;
        color: #0c4a6e;
        line-height: 1.5;
      }

      /* Bảng so sánh 2 cell */
      .ntt-cl-cmp-selects {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        margin-bottom: 12px;
      }
      .ntt-cl-select, .ntt-cl-input, .ntt-cl-textarea {
        width: 100%;
        border-radius: 10px;
        border: 1px solid #cbd5e1 !important;
        background: #f8fafc !important;
        color: #0f172a !important;
        font-size: 12.5px;
        font-weight: 600;
        padding: 8px 10px;
        box-sizing: border-box;
        outline: none;
      }
      .ntt-cl-input:focus, .ntt-cl-select:focus, .ntt-cl-textarea:focus {
        border-color: #0284c7 !important;
        background: #ffffff !important;
      }
      .ntt-cl-cmp-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
      }
      .ntt-cl-cmp-table th, .ntt-cl-cmp-table td {
        padding: 8px 6px;
        border-bottom: 1px solid #e2e8f0;
        text-align: center;
        vertical-align: middle;
      }
      .ntt-cl-cmp-table th:first-child, .ntt-cl-cmp-table td:first-child {
        text-align: left;
        font-weight: 700;
        color: #64748b;
        width: 28%;
      }
      .ntt-cl-cmp-win {
        background: #ecfdf5;
        color: #047857 !important;
        font-weight: 800 !important;
        border-radius: 8px;
      }
      .ntt-cl-cmp-verdict {
        margin-top: 12px;
        padding: 11px 12px;
        border-radius: 12px;
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        color: #065f46;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.5;
      }

      /* Form thêm / sửa cell */
      .ntt-cl-form-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .ntt-cl-form-full { grid-column: 1 / -1; }
      .ntt-cl-label {
        display: block;
        font-size: 11px;
        font-weight: 800;
        color: #475569;
        margin-bottom: 4px;
      }
      .ntt-cl-purpose-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .ntt-cl-purpose-chk {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 9px;
        border-radius: 8px;
        border: 1px solid #cbd5e1;
        background: #f8fafc;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .ntt-cl-img-preview-box {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px;
        border-radius: 12px;
        background: #f8fafc;
        border: 1px dashed #94a3b8;
      }
      .ntt-cl-img-thumb {
        width: 74px;
        height: 74px;
        border-radius: 10px;
        object-fit: cover;
        background: #e2e8f0;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        font-size: 26px;
      }

      .ntt-cl-empty {
        text-align: center;
        padding: 36px 16px;
        background: #ffffff;
        border-radius: 16px;
        border: 1px dashed #cbd5e1;
        color: #64748b;
        font-size: 13px;
        font-weight: 700;
      }

      .ntt-cl-toast {
        position: fixed;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%) translateY(16px);
        background: #0f172a;
        color: #ffffff;
        padding: 10px 16px;
        border-radius: 12px;
        font-size: 12.5px;
        font-weight: 700;
        z-index: 99999;
        opacity: 0;
        pointer-events: none;
        transition: all 0.2s ease;
        box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        max-width: 90vw;
        text-align: center;
      }
      .ntt-cl-toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      /* ===== CHẾ ĐỘ XƯỞNG TỐI ĐỒNG BỘ 100% VỚI INDEX.HTML (.ntt-cl-is-dark) ===== */
      .ntt-cl-is-dark .ntt-cl-top-card,
      .ntt-cl-is-dark .ntt-cl-card,
      .ntt-cl-is-dark .ntt-cl-modal-box,
      .ntt-cl-is-dark .ntt-cl-empty {
        background: #111827;
        border-color: #1f2937;
        color: #f1f5f9;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.28);
      }
      .ntt-cl-is-dark .ntt-cl-modal-head {
        background: #0b1120;
        border-color: #1f2937;
      }
      .ntt-cl-is-dark .ntt-cl-modal-close {
        background: #1e293b;
        border-color: #334155;
        color: #e2e8f0;
      }
      .ntt-cl-is-dark .ntt-cl-top-title,
      .ntt-cl-is-dark .ntt-cl-card-name,
      .ntt-cl-is-dark .ntt-cl-modal-title,
      .ntt-cl-is-dark .ntt-cl-metric-val,
      .ntt-cl-is-dark .ntt-cl-spec-table td:last-child,
      .ntt-cl-is-dark .ntt-cl-cmp-table th,
      .ntt-cl-is-dark .ntt-cl-cmp-table td {
        color: #f8fafc;
      }
      .ntt-cl-is-dark .ntt-cl-top-sub,
      .ntt-cl-is-dark .ntt-cl-label,
      .ntt-cl-is-dark .ntt-cl-metric-lbl,
      .ntt-cl-is-dark .ntt-cl-spec-table td:first-child,
      .ntt-cl-is-dark .ntt-cl-cmp-table td:first-child,
      .ntt-cl-is-dark .ntt-cl-cmp-table th:first-child {
        color: #94a3b8;
      }
      .ntt-cl-is-dark .ntt-cl-sync-ok { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; }
      .ntt-cl-is-dark .ntt-cl-sync-warn { background: rgba(245, 158, 11, 0.2); color: #fcd34d; }
      .ntt-cl-is-dark .ntt-cl-sync-err { background: rgba(244, 63, 94, 0.2); color: #fda4af; }
      .ntt-cl-is-dark .ntt-cl-sync-info { background: rgba(56, 189, 248, 0.2); color: #7dd3fc; }

      .ntt-cl-is-dark .ntt-cl-btn-compare-top,
      .ntt-cl-is-dark .ntt-cl-btn-outline {
        background: #1e293b;
        color: #e2e8f0;
        border-color: #334155;
      }
      .ntt-cl-is-dark .ntt-cl-btn-outline.active {
        background: rgba(2, 132, 199, 0.25);
        color: #7dd3fc;
        border-color: #38bdf8;
      }
      .ntt-cl-is-dark .ntt-cl-btn-edit {
        background: rgba(245, 158, 11, 0.18);
        color: #fcd34d;
        border-color: rgba(245, 158, 11, 0.38);
      }
      .ntt-cl-is-dark .ntt-cl-btn-danger {
        background: rgba(244, 63, 94, 0.18);
        color: #fda4af;
        border-color: rgba(244, 63, 94, 0.38);
      }

      .ntt-cl-is-dark .ntt-cl-metric-box,
      .ntt-cl-is-dark .ntt-cl-pill,
      .ntt-cl-is-dark .ntt-cl-purpose-chk,
      .ntt-cl-is-dark .ntt-cl-img-preview-box {
        background: #0b1120;
        border-color: #1f2937;
        color: #cbd5e1;
      }
      .ntt-cl-is-dark .ntt-cl-pill.active {
        background: #0284c7;
        border-color: #0284c7;
        color: #ffffff;
      }
      .ntt-cl-is-dark .ntt-cl-size-chip {
        background: #0b1120;
        border-color: #1f2937;
        color: #cbd5e1;
      }
      .ntt-cl-is-dark .ntt-cl-size-chip .ntt-cl-chip-cnt {
        background: #1e293b;
        color: #94a3b8;
      }
      .ntt-cl-is-dark .ntt-cl-size-chip.active {
        background: #0284c7;
        border-color: #0284c7;
        color: #ffffff;
      }
      .ntt-cl-is-dark .ntt-cl-size-chip.active .ntt-cl-chip-cnt {
        background: rgba(255, 255, 255, 0.22);
        color: #ffffff;
      }
      .ntt-cl-is-dark .ntt-cl-filter-lbl {
        color: #94a3b8;
      }
      .ntt-cl-is-dark .ntt-cl-filter-select {
        background: #0b1120 !important;
        border-color: #334155 !important;
        color: #f1f5f9 !important;
      }
      .ntt-cl-is-dark .ntt-cl-filter-select:focus,
      .ntt-cl-is-dark .ntt-cl-filter-select.is-filtered {
        background: rgba(2, 132, 199, 0.16) !important;
        border-color: #38bdf8 !important;
        color: #7dd3fc !important;
      }
      .ntt-cl-is-dark .ntt-cl-active-filters {
        border-color: #1f2937;
      }
      .ntt-cl-is-dark .ntt-cl-active-chip {
        background: rgba(2, 132, 199, 0.22);
        color: #7dd3fc;
        border-color: rgba(56, 189, 248, 0.35);
      }
      .ntt-cl-is-dark .ntt-cl-clear-all-btn {
        background: rgba(244, 63, 94, 0.2);
        color: #fda4af;
      }
      .ntt-cl-is-dark .ntt-cl-search-input,
      .ntt-cl-is-dark .ntt-cl-input,
      .ntt-cl-is-dark .ntt-cl-select,
      .ntt-cl-is-dark .ntt-cl-textarea {
        background: #0b1120 !important;
        border-color: #334155 !important;
        color: #f1f5f9 !important;
      }
      .ntt-cl-is-dark .ntt-cl-search-input:focus,
      .ntt-cl-is-dark .ntt-cl-input:focus,
      .ntt-cl-is-dark .ntt-cl-select:focus,
      .ntt-cl-is-dark .ntt-cl-textarea:focus {
        background: #0f172a !important;
        border-color: #38bdf8 !important;
      }
      .ntt-cl-is-dark .ntt-cl-search-clear {
        background: #334155;
        color: #f1f5f9;
      }
      .ntt-cl-is-dark .ntt-cl-card-media,
      .ntt-cl-is-dark .ntt-cl-vector-lg {
        background: linear-gradient(135deg, #0b1120 0%, #172033 100%);
      }
      .ntt-cl-is-dark .ntt-cl-metric-val.highlight-cap { color: #38bdf8; }
      .ntt-cl-is-dark .ntt-cl-metric-val.highlight-a { color: #fbbf24; }
      .ntt-cl-is-dark .ntt-cl-metric-val.highlight-ir { color: #34d399; }
      .ntt-cl-is-dark .ntt-cl-brand-row { color: #38bdf8; }
      .ntt-cl-is-dark .ntt-cl-tag {
        background: rgba(59, 130, 246, 0.16);
        color: #93c5fd;
        border-color: rgba(59, 130, 246, 0.3);
      }
      .ntt-cl-is-dark .ntt-cl-card-note { color: #cbd5e1; }
      .ntt-cl-is-dark .ntt-cl-card-actions,
      .ntt-cl-is-dark .ntt-cl-spec-table tr,
      .ntt-cl-is-dark .ntt-cl-cmp-table th,
      .ntt-cl-is-dark .ntt-cl-cmp-table td {
        border-color: #1f2937;
      }
      .ntt-cl-is-dark .ntt-cl-status-ok {
        background: rgba(16, 185, 129, 0.2);
        color: #6ee7b7;
        border-color: rgba(16, 185, 129, 0.4);
      }
      .ntt-cl-is-dark .ntt-cl-status-warn {
        background: rgba(245, 158, 11, 0.2);
        color: #fcd34d;
        border-color: rgba(245, 158, 11, 0.4);
      }
      .ntt-cl-is-dark .ntt-cl-status-out {
        background: rgba(244, 63, 94, 0.2);
        color: #fda4af;
        border-color: rgba(244, 63, 94, 0.4);
      }
      .ntt-cl-is-dark .ntt-cl-review-box {
        background: rgba(2, 132, 199, 0.14);
        border-color: rgba(56, 189, 248, 0.3);
      }
      .ntt-cl-is-dark .ntt-cl-review-title { color: #7dd3fc; }
      .ntt-cl-is-dark .ntt-cl-review-text { color: #e0f2fe; }
      .ntt-cl-is-dark .ntt-cl-cmp-win {
        background: rgba(16, 185, 129, 0.22);
        color: #6ee7b7 !important;
      }
      .ntt-cl-is-dark .ntt-cl-cmp-verdict {
        background: rgba(16, 185, 129, 0.14);
        border-color: rgba(16, 185, 129, 0.35);
        color: #a7f3d0;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== TÌM KHUNG CHỨA CÁC TAB TRONG <main> & THANH ĐIỀU HƯỚNG =====
  function findTabPanelsHost() {
    const aiEl = document.getElementById('ai-config-status-text');
    const mainEl = document.querySelector('main');

    if (mainEl) {
      let host = mainEl;
      // Nếu <main> có đúng 1 div bọc toàn bộ các tab panel thì bước vào trong để cùng cấp với 6 tab gốc
      while (
        host.children.length === 1 &&
        host.firstElementChild &&
        host.firstElementChild.tagName === 'DIV' &&
        host.firstElementChild.id !== 'ntt-cl-panel'
      ) {
        host = host.firstElementChild;
      }
      return host;
    }

    if (aiEl) {
      let curr = aiEl.parentElement;
      while (curr && curr.parentElement && curr.parentElement !== document.body) {
        const siblings = Array.from(curr.parentElement.children);
        const hiddenCount = siblings.filter(function (el) {
          return el !== curr && el.classList.contains('hidden');
        }).length;
        if (hiddenCount >= 2) return curr.parentElement;
        curr = curr.parentElement;
      }
    }
    return document.body;
  }

  function findBottomTabContainer() {
    const keywords = ['Trang chủ', 'Sản phẩm', 'Kiến thức', 'Định giá', 'Công suất'];
    const buttons = Array.from(document.querySelectorAll('button'));
    for (let i = 0; i < buttons.length; i++) {
      const btn = buttons[i];
      const txt = (btn.textContent || '').trim();
      const matched = keywords.some(function (k) { return txt.indexOf(k) !== -1; });
      if (!matched || !btn.parentElement) continue;
      const parent = btn.parentElement;
      const siblingButtons = Array.from(parent.children).filter(function (el) {
        return el.tagName === 'BUTTON';
      });
      if (siblingButtons.length >= 4) {
        return parent;
      }
    }
    return null;
  }

  function injectBottomTabButton() {
    if (document.getElementById('ntt-cl-nav-tab')) {
      syncCustomerAccessUI();
      return;
    }

    cachedTabContainer = findBottomTabContainer();
    if (!cachedTabContainer) return;

    cachedTabContainer.classList.add('ntt-cl-tabbar-7');

    // Khi bấm sang bất kỳ tab gốc nào khác -> tự đóng tab Cell pin mượt mà
    if (!cachedTabContainer.__nttClClickBound) {
      cachedTabContainer.__nttClClickBound = true;
      cachedTabContainer.addEventListener('click', function (ev) {
        const clickedBtn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
        if (clickedBtn && clickedBtn.id !== 'ntt-cl-nav-tab') {
          closeCellLibrary();
        }
      }, true);
    }

    // Tạo nút tab "Cell pin" đồng bộ 100% với 6 tab gốc (có ổ khóa 🔒 khi khách chưa có VIP)
    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.id = 'ntt-cl-nav-tab';
    tabBtn.className = 'ntt-cl-nav-tab';
    tabBtn.setAttribute('aria-label', 'Thư viện Cell pin');
    tabBtn.innerHTML =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="6" y="4" width="12" height="18" rx="2" ry="2"></rect>' +
        '<line x1="10" y1="2" x2="14" y2="2"></line>' +
        '<line x1="12" y1="9" x2="12" y2="13"></line>' +
        '<line x1="10" y1="11" x2="14" y2="11"></line>' +
        '<line x1="10" y1="17" x2="14" y2="17"></line>' +
      '</svg>' +
      '<span>Cell pin<span id="ntt-cl-tab-lock" style="display:none;"> 🔒</span></span>';

    tabBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (isCellTabLocked()) {
        safeToast('🔒 Thư viện Cell Pin dành riêng cho Khách VIP! Vui lòng đăng nhập VIP để mở khóa.');
        triggerNativeVipLoginModal();
        return;
      }
      openCellLibrary();
    });

    cachedTabContainer.appendChild(tabBtn);

    // Tự động theo dõi mọi thay đổi trạng thái VIP / Chế độ Khách trên thanh tab gốc
    if (typeof MutationObserver !== 'undefined' && !cachedTabContainer.__nttClVipObserved) {
      cachedTabContainer.__nttClVipObserved = true;
      let syncTimer = null;
      const tabObs = new MutationObserver(function () {
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(syncCustomerAccessUI, 40);
      });
      tabObs.observe(cachedTabContainer, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class', 'style'],
        characterData: true
      });
    }

    syncThemeClass();
    syncCustomerAccessUI();
  }

  function hookSwitchInputMode() {
    if (typeof window.switchInputMode === 'function' && !window.switchInputMode.__nttClWrapped) {
      const origSwitch = window.switchInputMode;
      const wrappedSwitch = function () {
        closeCellLibrary();
        return origSwitch.apply(this, arguments);
      };
      wrappedSwitch.__nttClWrapped = true;
      window.switchInputMode = wrappedSwitch;
    }

    ['applyCustomerViewMode', 'updateCustomerAuthUI'].forEach(function (fnName) {
      if (typeof window[fnName] === 'function' && !window[fnName].__nttClWrapped) {
        const origFn = window[fnName];
        const wrappedFn = function () {
          const res = origFn.apply(this, arguments);
          setTimeout(syncCustomerAccessUI, 30);
          return res;
        };
        wrappedFn.__nttClWrapped = true;
        window[fnName] = wrappedFn;
      }
    });
  }

  function updateHomeEntryCount() {
    const countEl = document.getElementById('ntt-cl-total-count');
    if (countEl && isCellTabOpen) {
      countEl.textContent = getFilteredCells().length + '/' + cellsList.length + ' mẫu cell';
    }
  }

  // ===== KHỞI TẠO TAB NỘI DUNG CELL PIN TRONG <main> & CÁC MODAL =====
  function ensureLibraryPanel() {
    if (document.getElementById('ntt-cl-panel')) return;

    cachedPanelsHost = findTabPanelsHost();

    // 1. Tạo panel nội dung đặt thẳng trong <main> (giữ nguyên thanh Header NTT Store phía trên)
    const panel = document.createElement('section');
    panel.id = 'ntt-cl-panel';
    panel.className = 'hidden';
    panel.innerHTML =
      '<div class="ntt-cl-top-card">' +
        '<div class="ntt-cl-top-head">' +
          '<div style="min-width:0;">' +
            '<div class="ntt-cl-top-title">🔋 Thư viện Cell Pin</div>' +
            '<div class="ntt-cl-top-sub">' +
              '<span id="ntt-cl-total-count">0 mẫu cell</span>' +
              '<span id="ntt-cl-sync-badge" class="ntt-cl-sync-badge ntt-cl-sync-info">Đang đồng bộ...</span>' +
            '</div>' +
          '</div>' +
          '<div class="ntt-cl-header-actions">' +
            '<button type="button" id="ntt-cl-top-compare-btn" class="ntt-cl-btn-top ntt-cl-btn-compare-top">⚖️ So sánh</button>' +
            '<button type="button" id="ntt-cl-top-add-btn" class="ntt-cl-btn-top ntt-cl-btn-add" style="display:none;">➕ Thêm cell</button>' +
          '</div>' +
        '</div>' +
        '<div class="ntt-cl-search-wrap">' +
          '<span class="ntt-cl-search-icon">🔍</span>' +
          '<input type="text" id="ntt-cl-search" class="ntt-cl-search-input" placeholder="Tìm Samsung 25R, EVE 25P, VTC6, máy mài, 21700..." />' +
          '<button type="button" id="ntt-cl-search-clear" class="ntt-cl-search-clear" title="Xóa từ khóa">×</button>' +
        '</div>' +
        '<div class="ntt-cl-filter-section">' +
          '<div id="ntt-cl-size-pills" class="ntt-cl-size-bar"></div>' +
          '<div class="ntt-cl-filter-grid">' +
            '<div class="ntt-cl-filter-field">' +
              '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-brand">🏭 Hãng SX</label>' +
              '<select id="ntt-cl-sel-brand" class="ntt-cl-filter-select"></select>' +
            '</div>' +
            '<div class="ntt-cl-filter-field">' +
              '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-need">⚡ Nhu cầu / Xả</label>' +
              '<select id="ntt-cl-sel-need" class="ntt-cl-filter-select"></select>' +
            '</div>' +
            '<div class="ntt-cl-filter-field">' +
              '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-status">📦 Trạng thái / Loại</label>' +
              '<select id="ntt-cl-sel-status" class="ntt-cl-filter-select"></select>' +
            '</div>' +
            '<div class="ntt-cl-filter-field">' +
              '<label class="ntt-cl-filter-lbl" for="ntt-cl-sel-sort">↕️ Sắp xếp</label>' +
              '<select id="ntt-cl-sel-sort" class="ntt-cl-filter-select"></select>' +
            '</div>' +
          '</div>' +
          '<div id="ntt-cl-active-filters" class="ntt-cl-active-filters"></div>' +
        '</div>' +
      '</div>' +
      '<div id="ntt-cl-grid" class="ntt-cl-grid"></div>';

    cachedPanelsHost.appendChild(panel);

    // 2. Tạo thanh so sánh nổi & 3 modal con (gắn vào body để luôn nổi trên cùng)
    if (!document.getElementById('ntt-cl-compare-bar')) {
      const floatingWrap = document.createElement('div');
      floatingWrap.id = 'ntt-cl-floating-root';
      floatingWrap.innerHTML =
        '<div id="ntt-cl-compare-bar" class="ntt-cl-compare-bar">' +
          '<div id="ntt-cl-compare-bar-text" class="ntt-cl-compare-bar-info"></div>' +
          '<div class="ntt-cl-compare-bar-btns">' +
            '<button type="button" id="ntt-cl-compare-clear" class="ntt-cl-btn" style="background:rgba(255,255,255,0.14);color:#fff;">Hủy</button>' +
            '<button type="button" id="ntt-cl-compare-go" class="ntt-cl-btn" style="background:#0ea5e9;color:#fff;">So sánh ngay</button>' +
          '</div>' +
        '</div>' +

        '<div id="ntt-cl-modal-detail" class="ntt-cl-modal">' +
          '<div class="ntt-cl-modal-box">' +
            '<div class="ntt-cl-modal-head">' +
              '<div id="ntt-cl-detail-title" class="ntt-cl-modal-title">Chi tiết Cell Pin</div>' +
              '<button type="button" id="ntt-cl-detail-close" class="ntt-cl-modal-close">×</button>' +
            '</div>' +
            '<div id="ntt-cl-detail-body" class="ntt-cl-modal-content"></div>' +
          '</div>' +
        '</div>' +

        '<div id="ntt-cl-modal-compare" class="ntt-cl-modal">' +
          '<div class="ntt-cl-modal-box">' +
            '<div class="ntt-cl-modal-head">' +
              '<div class="ntt-cl-modal-title">⚖️ So sánh 2 Cell Pin</div>' +
              '<button type="button" id="ntt-cl-compare-close" class="ntt-cl-modal-close">×</button>' +
            '</div>' +
            '<div id="ntt-cl-compare-body" class="ntt-cl-modal-content"></div>' +
          '</div>' +
        '</div>' +

        '<div id="ntt-cl-modal-form" class="ntt-cl-modal">' +
          '<div class="ntt-cl-modal-box">' +
            '<div class="ntt-cl-modal-head">' +
              '<div id="ntt-cl-form-title" class="ntt-cl-modal-title">➕ Thêm Cell Pin mới</div>' +
              '<button type="button" id="ntt-cl-form-close" class="ntt-cl-modal-close">×</button>' +
            '</div>' +
            '<div id="ntt-cl-form-body" class="ntt-cl-modal-content"></div>' +
          '</div>' +
        '</div>';

      document.body.appendChild(floatingWrap);
    }

    bindPanelEvents();
    syncThemeClass();
  }

  function bindPanelEvents() {
    const searchInput = document.getElementById('ntt-cl-search');
    const clearBtn = document.getElementById('ntt-cl-search-clear');
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value || '';
      clearBtn.classList.toggle('show', searchQuery.trim().length > 0);
      renderCellsGrid();
    });
    clearBtn.addEventListener('click', function () {
      searchQuery = '';
      searchInput.value = '';
      clearBtn.classList.remove('show');
      renderCellsGrid();
      searchInput.focus();
    });

    const selBrand = document.getElementById('ntt-cl-sel-brand');
    const selNeed = document.getElementById('ntt-cl-sel-need');
    const selStatus = document.getElementById('ntt-cl-sel-status');
    const selSort = document.getElementById('ntt-cl-sel-sort');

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
    if (selStatus) {
      selStatus.addEventListener('change', function () {
        filterStatusChem = selStatus.value || 'ALL';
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

    document.getElementById('ntt-cl-top-compare-btn').addEventListener('click', function () {
      openCompareModal();
    });

    const addBtn = document.getElementById('ntt-cl-top-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        openCellFormModal(null);
      });
    }

    document.getElementById('ntt-cl-compare-clear').addEventListener('click', function () {
      compareIds = [];
      updateCompareBar();
      renderCellsGrid();
    });

    document.getElementById('ntt-cl-compare-go').addEventListener('click', function () {
      openCompareModal(compareIds[0], compareIds[1]);
    });

    // Đóng 3 modal khi bấm nút X hoặc bấm ra ngoài nền mờ
    [
      { modalId: 'ntt-cl-modal-detail', closeId: 'ntt-cl-detail-close' },
      { modalId: 'ntt-cl-modal-compare', closeId: 'ntt-cl-compare-close' },
      { modalId: 'ntt-cl-modal-form', closeId: 'ntt-cl-form-close' }
    ].forEach(function (cfg) {
      const m = document.getElementById(cfg.modalId);
      const cBtn = document.getElementById(cfg.closeId);
      if (cBtn && m) {
        cBtn.addEventListener('click', function () {
          m.classList.remove('open');
        });
      }
      if (m) {
        m.addEventListener('click', function (ev) {
          if (ev.target === m) m.classList.remove('open');
        });
      }
    });
  }

  // ===== RENDER BỘ LỌC PHÂN LOẠI CHỈNH CHU =====
  function resetAllFilters() {
    searchQuery = '';
    filterSize = 'ALL';
    filterBrand = 'ALL';
    filterNeed = 'ALL';
    filterStatusChem = 'ALL';
    sortBy = 'DEFAULT';
    const input = document.getElementById('ntt-cl-search');
    if (input) input.value = '';
    const clr = document.getElementById('ntt-cl-search-clear');
    if (clr) clr.classList.remove('show');
    renderFilters();
    renderCellsGrid();
  }

  function renderFilters() {
    const sizeRow = document.getElementById('ntt-cl-size-pills');
    const selBrand = document.getElementById('ntt-cl-sel-brand');
    const selNeed = document.getElementById('ntt-cl-sel-need');
    const selStatus = document.getElementById('ntt-cl-sel-status');
    const selSort = document.getElementById('ntt-cl-sel-sort');
    const activeRow = document.getElementById('ntt-cl-active-filters');
    if (!sizeRow || !selBrand || !selNeed || !selStatus || !selSort) return;

    // 1. Thống kê số lượng theo Size & Hãng
    const sizeCounts = {};
    const brandCounts = {};
    const sizes = [];
    const brands = [];

    cellsList.forEach(function (c) {
      if (c.size) {
        if (!sizeCounts[c.size]) sizes.push(c.size);
        sizeCounts[c.size] = (sizeCounts[c.size] || 0) + 1;
      }
      if (c.brand) {
        if (!brandCounts[c.brand]) brands.push(c.brand);
        brandCounts[c.brand] = (brandCounts[c.brand] || 0) + 1;
      }
    });

    if (filterSize !== 'ALL' && !sizeCounts[filterSize]) filterSize = 'ALL';
    if (filterBrand !== 'ALL' && !brandCounts[filterBrand]) filterBrand = 'ALL';

    // Vẽ thanh Size gọn gàng kèm số lượng
    sizeRow.innerHTML =
      '<button type="button" class="ntt-cl-size-chip' + (filterSize === 'ALL' ? ' active' : '') + '" data-size="ALL">' +
        '<span>📏 Tất cả</span><span class="ntt-cl-chip-cnt">' + cellsList.length + '</span>' +
      '</button>' +
      sizes.map(function (s) {
        return (
          '<button type="button" class="ntt-cl-size-chip' + (filterSize === s ? ' active' : '') + '" data-size="' + escapeHtml(s) + '">' +
            '<span>' + escapeHtml(s) + '</span><span class="ntt-cl-chip-cnt">' + sizeCounts[s] + '</span>' +
          '</button>'
        );
      }).join('');

    sizeRow.querySelectorAll('[data-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterSize = btn.getAttribute('data-size') || 'ALL';
        renderFilters();
        renderCellsGrid();
      });
    });

    // 2. Dropdown Hãng SX
    selBrand.innerHTML =
      '<option value="ALL">Tất cả hãng (' + brands.length + ')</option>' +
      brands.map(function (b) {
        return '<option value="' + escapeHtml(b) + '">' + escapeHtml(b) + ' (' + brandCounts[b] + ')</option>';
      }).join('');
    selBrand.value = filterBrand;
    selBrand.classList.toggle('is-filtered', filterBrand !== 'ALL');

    // 3. Dropdown Nhu cầu / Dòng xả
    const needOptions = [
      { key: 'ALL', label: 'Mọi nhu cầu' },
      { key: 'HIGH_DISCHARGE', label: '🔥 Xả siêu cao (≥30A)' },
      { key: 'BALANCED', label: '🔧 Cân bằng (20–29A)' },
      { key: 'HIGH_CAP', label: '🔋 Dung lượng cao (≥3000)' },
      { key: 'LOW_STORAGE', label: '💡 Đèn / Quạt / Lưu trữ' }
    ];
    selNeed.innerHTML = needOptions.map(function (n) {
      return '<option value="' + n.key + '">' + n.label + '</option>';
    }).join('');
    selNeed.value = filterNeed;
    selNeed.classList.toggle('is-filtered', filterNeed !== 'ALL');

    // 4. Dropdown Trạng thái & Hóa học cell
    const statusOptions = [
      { key: 'ALL', label: 'Tất cả' },
      { key: 'STATUS_available', label: '✅ Sẵn hàng đóng' },
      { key: 'STATUS_preorder', label: '⏳ Đặt trước' },
      { key: 'STATUS_out', label: '⛔ Tạm hết hàng' },
      { key: 'CHEM_LIION', label: '⚡ Li-ion 3.7V (INR/NMC)' },
      { key: 'CHEM_LFP', label: '🛡️ Sắt LiFePO4 (3.2V)' }
    ];
    selStatus.innerHTML = statusOptions.map(function (st) {
      return '<option value="' + st.key + '">' + st.label + '</option>';
    }).join('');
    selStatus.value = filterStatusChem;
    selStatus.classList.toggle('is-filtered', filterStatusChem !== 'ALL');

    // 5. Dropdown Sắp xếp
    const sortOptions = [
      { key: 'DEFAULT', label: 'Mặc định' },
      { key: 'DIS_DESC', label: '⚡ Xả mạnh nhất' },
      { key: 'CAP_DESC', label: '🔋 Dung lượng cao nhất' },
      { key: 'IR_ASC', label: '🎯 Nội trở thấp nhất' },
      { key: 'NAME_ASC', label: '🔤 Tên A → Z' }
    ];
    selSort.innerHTML = sortOptions.map(function (so) {
      return '<option value="' + so.key + '">' + so.label + '</option>';
    }).join('');
    selSort.value = sortBy;
    selSort.classList.toggle('is-filtered', sortBy !== 'DEFAULT');

    // 6. Thanh thẻ bộ lọc đang bật (có nút × gỡ nhanh từng mục)
    if (activeRow) {
      const chips = [];
      if (filterSize !== 'ALL') {
        chips.push({ key: 'size', text: 'Size: ' + filterSize });
      }
      if (filterBrand !== 'ALL') {
        chips.push({ key: 'brand', text: 'Hãng: ' + filterBrand });
      }
      if (filterNeed !== 'ALL') {
        const foundN = needOptions.find(function (x) { return x.key === filterNeed; });
        chips.push({ key: 'need', text: foundN ? foundN.label : filterNeed });
      }
      if (filterStatusChem !== 'ALL') {
        const foundS = statusOptions.find(function (x) { return x.key === filterStatusChem; });
        chips.push({ key: 'status', text: foundS ? foundS.label : filterStatusChem });
      }
      if (sortBy !== 'DEFAULT') {
        const foundSo = sortOptions.find(function (x) { return x.key === sortBy; });
        chips.push({ key: 'sort', text: 'Xếp: ' + (foundSo ? foundSo.label : sortBy) });
      }

      if (chips.length > 0) {
        activeRow.innerHTML =
          chips.map(function (ch) {
            return (
              '<span class="ntt-cl-active-chip">' +
                '<span>' + escapeHtml(ch.text) + '</span>' +
                '<button type="button" data-clear-filter="' + ch.key + '" title="Gỡ lọc">×</button>' +
              '</span>'
            );
          }).join('') +
          '<button type="button" id="ntt-cl-clear-all-filters" class="ntt-cl-clear-all-btn">Đặt lại</button>';
        activeRow.classList.add('show');

        activeRow.querySelectorAll('[data-clear-filter]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const k = btn.getAttribute('data-clear-filter');
            if (k === 'size') filterSize = 'ALL';
            else if (k === 'brand') filterBrand = 'ALL';
            else if (k === 'need') filterNeed = 'ALL';
            else if (k === 'status') filterStatusChem = 'ALL';
            else if (k === 'sort') sortBy = 'DEFAULT';
            renderFilters();
            renderCellsGrid();
          });
        });

        const clearAllBtn = document.getElementById('ntt-cl-clear-all-filters');
        if (clearAllBtn) {
          clearAllBtn.addEventListener('click', resetAllFilters);
        }
      } else {
        activeRow.innerHTML = '';
        activeRow.classList.remove('show');
      }
    }
  }

  function getFilteredCells() {
    const q = searchQuery.trim().toLowerCase();
    const list = cellsList.filter(function (c) {
      if (filterSize !== 'ALL' && c.size !== filterSize) return false;
      if (filterBrand !== 'ALL' && c.brand !== filterBrand) return false;

      const disA = parseFloat(c.dischargeContA) || 0;
      const cap = parseFloat(c.capacityMah) || 0;
      const purposesTxt = (c.purposes || []).join(' ').toLowerCase();

      if (filterNeed === 'HIGH_DISCHARGE' && disA < 30) return false;
      if (filterNeed === 'BALANCED' && (disA < 20 || disA > 29)) return false;
      if (filterNeed === 'HIGH_CAP' && cap < 3000) return false;
      if (filterNeed === 'LOW_STORAGE') {
        const isStorage = disA < 20 || purposesTxt.indexOf('quạt') !== -1 || purposesTxt.indexOf('lưu trữ') !== -1 || purposesTxt.indexOf('đèn') !== -1;
        if (!isStorage) return false;
      }

      if (filterStatusChem !== 'ALL') {
        const chemStr = (String(c.chemistry || '') + ' ' + String(c.voltage || '')).toLowerCase();
        const isLfp = chemStr.indexOf('lifepo4') !== -1 || chemStr.indexOf('lfp') !== -1 || chemStr.indexOf('3.2v') !== -1 || chemStr.indexOf('sắt') !== -1;
        if (filterStatusChem === 'STATUS_available' && (c.status || 'available') !== 'available') return false;
        if (filterStatusChem === 'STATUS_preorder' && c.status !== 'preorder') return false;
        if (filterStatusChem === 'STATUS_out' && c.status !== 'out') return false;
        if (filterStatusChem === 'CHEM_LFP' && !isLfp) return false;
        if (filterStatusChem === 'CHEM_LIION' && isLfp) return false;
      }

      if (q) {
        const haystack = [
          c.name, c.shortName, c.brand, c.size, c.origin, c.shopNote, c.chemistry,
          (c.purposes || []).join(' '),
          String(c.capacityMah || ''),
          String(c.dischargeContA || '') + 'a'
        ].join(' ').toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (sortBy === 'DIS_DESC') {
      list.sort(function (a, b) {
        return (parseFloat(b.dischargeContA) || 0) - (parseFloat(a.dischargeContA) || 0);
      });
    } else if (sortBy === 'CAP_DESC') {
      list.sort(function (a, b) {
        return (parseFloat(b.capacityMah) || 0) - (parseFloat(a.capacityMah) || 0);
      });
    } else if (sortBy === 'IR_ASC') {
      list.sort(function (a, b) {
        const ia = parseAvgIr(a);
        const ib = parseAvgIr(b);
        return (isNaN(ia) ? 9999 : ia) - (isNaN(ib) ? 9999 : ib);
      });
    } else if (sortBy === 'NAME_ASC') {
      list.sort(function (a, b) {
        return String(a.name || '').localeCompare(String(b.name || ''), 'vi');
      });
    }

    return list;
  }

  // ===== MỞ / ĐÓNG TAB CELL PIN =====
  function openCellLibrary() {
    if (isCellTabLocked()) {
      safeToast('🔒 Thư viện Cell Pin dành riêng cho Khách VIP! Vui lòng đăng nhập VIP để mở khóa.');
      triggerNativeVipLoginModal();
      return;
    }

    ensureLibraryPanel();
    const panel = document.getElementById('ntt-cl-panel');
    syncCustomerAccessUI();

    if (!isCellTabOpen && cachedPanelsHost) {
      // Ẩn tạm các tab panel đang mở trong <main> để chỉ hiển thị tab Cell pin
      Array.from(cachedPanelsHost.children).forEach(function (el) {
        if (el === panel) return;
        const style = window.getComputedStyle(el);
        if (!el.classList.contains('hidden') && style.display !== 'none') {
          el.setAttribute('data-ntt-cl-hidden', '1');
          el.classList.add('hidden');
        }
      });
    }

    isCellTabOpen = true;
    panel.classList.remove('hidden');
    syncThemeClass();
    setCellsSyncStatus(syncStatusText, syncStatusKind);
    renderFilters();
    renderCellsGrid();
    updateCompareBar();

    if (cachedTabContainer) {
      cachedTabContainer.classList.add('ntt-cl-tabbar-cell-open');
    }

    try {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }

  function closeCellLibrary() {
    if (!isCellTabOpen) return;
    isCellTabOpen = false;

    const panel = document.getElementById('ntt-cl-panel');
    if (panel) panel.classList.add('hidden');

    const compareBar = document.getElementById('ntt-cl-compare-bar');
    if (compareBar) compareBar.classList.remove('show');

    // Khôi phục lại panel gốc trước khi chuyển sang tab khác
    if (cachedPanelsHost) {
      Array.from(cachedPanelsHost.children).forEach(function (el) {
        if (el.getAttribute('data-ntt-cl-hidden') === '1') {
          el.removeAttribute('data-ntt-cl-hidden');
          el.classList.remove('hidden');
        }
      });
    }

    if (cachedTabContainer) {
      cachedTabContainer.classList.remove('ntt-cl-tabbar-cell-open');
    }
  }

  function renderIfOpen() {
    if (!isCellTabOpen) return;
    syncThemeClass();
    renderFilters();
    renderCellsGrid();
    updateCompareBar();
    const detailModal = document.getElementById('ntt-cl-modal-detail');
    if (detailModal && detailModal.classList.contains('open') && activeDetailId) {
      const stillExists = cellsList.some(function (c) { return c.id === activeDetailId; });
      if (stillExists) {
        openDetailModal(activeDetailId);
      } else {
        detailModal.classList.remove('open');
      }
    }
  }

  // ===== RENDER BỘ LỌC =====
  function renderFilters() {
    const sizeRow = document.getElementById('ntt-cl-size-pills');
    const brandRow = document.getElementById('ntt-cl-brand-pills');
    const needRow = document.getElementById('ntt-cl-need-pills');
    if (!sizeRow || !brandRow || !needRow) return;

    const sizes = ['ALL'];
    const brands = ['ALL'];
    cellsList.forEach(function (c) {
      if (c.size && sizes.indexOf(c.size) === -1) sizes.push(c.size);
      if (c.brand && brands.indexOf(c.brand) === -1) brands.push(c.brand);
    });

    sizeRow.innerHTML = sizes.map(function (s) {
      const label = s === 'ALL' ? '📏 Mọi kích thước' : 'Size ' + s;
      return '<button type="button" class="ntt-cl-pill' + (filterSize === s ? ' active' : '') + '" data-size="' + escapeHtml(s) + '">' + escapeHtml(label) + '</button>';
    }).join('');

    brandRow.innerHTML = brands.map(function (b) {
      const label = b === 'ALL' ? '🏭 Tất cả hãng' : b;
      return '<button type="button" class="ntt-cl-pill' + (filterBrand === b ? ' active' : '') + '" data-brand="' + escapeHtml(b) + '">' + escapeHtml(label) + '</button>';
    }).join('');

    const needs = [
      { key: 'ALL', label: '⚡ Mọi nhu cầu' },
      { key: 'HIGH_DISCHARGE', label: '🔥 Xả siêu cao (≥30A • Máy mài/Cắt)' },
      { key: 'BALANCED', label: '🔧 Cân bằng (20–25A • Khoan/Vít)' },
      { key: 'HIGH_CAP', label: '🔋 Dung lượng cao (≥3000mAh)' }
    ];
    needRow.innerHTML = needs.map(function (n) {
      return '<button type="button" class="ntt-cl-pill' + (filterNeed === n.key ? ' active' : '') + '" data-need="' + n.key + '">' + n.label + '</button>';
    }).join('');

    sizeRow.querySelectorAll('[data-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterSize = btn.getAttribute('data-size');
        renderFilters();
        renderCellsGrid();
      });
    });
    brandRow.querySelectorAll('[data-brand]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBrand = btn.getAttribute('data-brand');
        renderFilters();
        renderCellsGrid();
      });
    });
    needRow.querySelectorAll('[data-need]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterNeed = btn.getAttribute('data-need');
        renderFilters();
        renderCellsGrid();
      });
    });
  }

  function getFilteredCells() {
    const q = searchQuery.trim().toLowerCase();
    return cellsList.filter(function (c) {
      if (filterSize !== 'ALL' && c.size !== filterSize) return false;
      if (filterBrand !== 'ALL' && c.brand !== filterBrand) return false;
      if (filterNeed === 'HIGH_DISCHARGE' && (parseFloat(c.dischargeContA) || 0) < 30) return false;
      if (filterNeed === 'BALANCED') {
        const a = parseFloat(c.dischargeContA) || 0;
        if (a < 15 || a > 25) return false;
      }
      if (filterNeed === 'HIGH_CAP' && (parseFloat(c.capacityMah) || 0) < 3000) return false;

      if (q) {
        const haystack = [
          c.name, c.shortName, c.brand, c.size, c.origin, c.shopNote,
          (c.purposes || []).join(' '),
          String(c.capacityMah || ''),
          String(c.dischargeContA || '') + 'a'
        ].join(' ').toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  // ===== RENDER DANH SÁCH THẺ CELL PIN =====
  function renderCellsGrid() {
    const grid = document.getElementById('ntt-cl-grid');
    const countEl = document.getElementById('ntt-cl-total-count');
    if (!grid) return;

    const filtered = getFilteredCells();
    if (countEl) {
      countEl.textContent = filtered.length + '/' + cellsList.length + ' mẫu cell';
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="ntt-cl-empty" style="grid-column:1/-1;">' +
          '<div style="font-size:28px;margin-bottom:6px;">🔎</div>' +
          '<div>Không tìm thấy cell pin nào khớp bộ lọc hiện tại.</div>' +
          '<button type="button" id="ntt-cl-reset-filters" class="ntt-cl-btn ntt-cl-btn-primary" style="margin-top:10px;">Hiện tất cả Cell Pin</button>' +
        '</div>';
      const resetBtn = document.getElementById('ntt-cl-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', resetAllFilters);
      }
      return;
    }

    const isShop = !isCustomerMode();

    grid.innerHTML = filtered.map(function (cell) {
      const st = STATUS_META[cell.status] || STATUS_META.available;
      const isSelected = compareIds.indexOf(cell.id) !== -1;
      const tagsHtml = (cell.purposes || []).slice(0, 3).map(function (p) {
        return '<span class="ntt-cl-tag">' + escapeHtml(p) + '</span>';
      }).join('');

      return (
        '<article class="ntt-cl-card' + (isSelected ? ' selected-compare' : '') + '">' +
          '<div class="ntt-cl-card-media" data-open-detail="' + escapeHtml(cell.id) + '">' +
            buildCellIllustration(cell, false) +
            '<div class="ntt-cl-media-badges">' +
              '<span class="ntt-cl-size-badge">' + escapeHtml(cell.size || '18650') + '</span>' +
              '<span class="ntt-cl-status-pill ' + st.cls + '">' + escapeHtml(st.label) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="ntt-cl-card-body">' +
            '<div class="ntt-cl-brand-row">' +
              '<span>' + escapeHtml(cell.brand || 'Chính hãng') + '</span>' +
              '<span style="color:#64748b;font-weight:700;">' + escapeHtml(cell.chemistry || 'INR') + '</span>' +
            '</div>' +
            '<div class="ntt-cl-card-name" data-open-detail="' + escapeHtml(cell.id) + '">' + escapeHtml(cell.name) + '</div>' +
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
            (tagsHtml ? '<div class="ntt-cl-tags">' + tagsHtml + '</div>' : '') +
            (cell.shopNote ? '<div class="ntt-cl-card-note">💬 ' + escapeHtml(cell.shopNote) + '</div>' : '') +
            '<div class="ntt-cl-card-actions">' +
              '<button type="button" class="ntt-cl-btn ntt-cl-btn-primary" data-open-detail="' + escapeHtml(cell.id) + '">Xem chi tiết</button>' +
              '<button type="button" class="ntt-cl-btn ntt-cl-btn-outline' + (isSelected ? ' active' : '') + '" data-toggle-compare="' + escapeHtml(cell.id) + '">' +
                (isSelected ? '✓ Đã chọn' : '⚖️ So sánh') +
              '</button>' +
              (isShop ? '<button type="button" class="ntt-cl-btn ntt-cl-btn-edit" data-edit-cell="' + escapeHtml(cell.id) + '" title="Chỉnh sửa">✏️</button>' : '') +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-open-detail]').forEach(function (el) {
      el.addEventListener('click', function () {
        openDetailModal(el.getAttribute('data-open-detail'));
      });
    });
    grid.querySelectorAll('[data-toggle-compare]').forEach(function (el) {
      el.addEventListener('click', function () {
        toggleCompareCell(el.getAttribute('data-toggle-compare'));
      });
    });
    grid.querySelectorAll('[data-edit-cell]').forEach(function (el) {
      el.addEventListener('click', function () {
        openCellFormModal(el.getAttribute('data-edit-cell'));
      });
    });
  }

  // ===== CHỌN & SO SÁNH 2 CELL =====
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
    const txt = document.getElementById('ntt-cl-compare-bar-text');
    const topBtn = document.getElementById('ntt-cl-top-compare-btn');
    if (!bar || !txt) return;

    // Loại bỏ ID không còn tồn tại
    compareIds = compareIds.filter(function (id) {
      return cellsList.some(function (c) { return c.id === id; });
    });

    if (topBtn) {
      topBtn.textContent = compareIds.length > 0 ? ('⚖️ So sánh (' + compareIds.length + ')') : '⚖️ So sánh';
    }

    if (!isCellTabOpen || compareIds.length === 0) {
      bar.classList.remove('show');
      return;
    }

    const names = compareIds.map(function (id) {
      const c = cellsList.find(function (x) { return x.id === id; });
      return c ? (c.shortName || c.name) : '';
    });

    if (compareIds.length === 1) {
      txt.innerHTML = '⚖️ Đã chọn <strong>' + escapeHtml(names[0]) + '</strong> — chọn thêm 1 cell nữa để so sánh!';
    } else {
      txt.innerHTML = '⚖️ <strong>' + escapeHtml(names[0]) + '</strong> vs <strong>' + escapeHtml(names[1]) + '</strong>';
    }
    bar.classList.add('show');
  }

  // ===== MODAL CHI TIẾT CELL PIN =====
  function openDetailModal(cellId) {
    const cell = cellsList.find(function (c) { return c.id === cellId; });
    if (!cell) return;
    activeDetailId = cellId;
    deleteConfirmId = null;

    const modal = document.getElementById('ntt-cl-modal-detail');
    const titleEl = document.getElementById('ntt-cl-detail-title');
    const bodyEl = document.getElementById('ntt-cl-detail-body');
    const st = STATUS_META[cell.status] || STATUS_META.available;
    const isShop = !isCustomerMode();
    const isSelected = compareIds.indexOf(cell.id) !== -1;

    titleEl.textContent = cell.name;

    const tagsHtml = (cell.purposes || []).map(function (p) {
      return '<span class="ntt-cl-tag">' + escapeHtml(p) + '</span>';
    }).join('');

    bodyEl.innerHTML =
      '<div style="position:relative;margin-bottom:12px;">' +
        buildCellIllustration(cell, true) +
        '<div class="ntt-cl-media-badges">' +
          '<span class="ntt-cl-size-badge">' + escapeHtml(cell.size || '18650') + ' • ' + escapeHtml(cell.brand || '') + '</span>' +
          '<span class="ntt-cl-status-pill ' + st.cls + '">' + escapeHtml(st.label) + '</span>' +
        '</div>' +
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

      (tagsHtml ? '<div style="margin-bottom:8px;"><div class="ntt-cl-label">Phù hợp với máy:</div><div class="ntt-cl-tags">' + tagsHtml + '</div></div>' : '') +

      '<table class="ntt-cl-spec-table">' +
        '<tr><td>Hãng sản xuất</td><td>' + escapeHtml(cell.brand || '—') + '</td></tr>' +
        '<tr><td>Kích thước chuẩn</td><td>' + escapeHtml(cell.size || '—') + '</td></tr>' +
        '<tr><td>Dòng xả tức thời (Max)</td><td>' + (cell.dischargePulseA ? escapeHtml(cell.dischargePulseA) + 'A' : '—') + '</td></tr>' +
        '<tr><td>Điện áp (Danh định/Đầy/Ngắt)</td><td>' + escapeHtml(cell.voltage || '3.6V / 4.2V / 2.5V') + '</td></tr>' +
        '<tr><td>Dòng sạc chuẩn / nhanh</td><td>' + escapeHtml(cell.chargeSpec || '—') + '</td></tr>' +
        '<tr><td>Hóa học cell</td><td>' + escapeHtml(cell.chemistry || 'INR') + '</td></tr>' +
        '<tr><td>Trọng lượng</td><td>' + escapeHtml(cell.weight || '—') + '</td></tr>' +
        '<tr><td>Tuổi thọ chu kỳ</td><td>' + escapeHtml(cell.cycleLife || '—') + '</td></tr>' +
        '<tr><td>Xuất xứ & nhận biết</td><td>' + escapeHtml(cell.origin || '—') + '</td></tr>' +
      '</table>' +

      (cell.shopNote
        ? '<div class="ntt-cl-review-box">' +
            '<div class="ntt-cl-review-title">⭐ Đánh giá thực tế từ NTT Store</div>' +
            '<div class="ntt-cl-review-text">' + escapeHtml(cell.shopNote) + '</div>' +
          '</div>'
        : '') +

      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">' +
        '<button type="button" id="ntt-cl-detail-zalo" class="ntt-cl-btn ntt-cl-btn-primary" style="flex:1;min-width:170px;height:40px;">💬 Hỏi đóng pin cell này</button>' +
        '<button type="button" id="ntt-cl-detail-cmp" class="ntt-cl-btn ntt-cl-btn-outline' + (isSelected ? ' active' : '') + '" style="height:40px;">' + (isSelected ? '✓ Đã chọn so sánh' : '⚖️ So sánh') + '</button>' +
      '</div>' +

      (isShop
        ? '<div style="display:flex;gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;">' +
            '<button type="button" id="ntt-cl-detail-edit" class="ntt-cl-btn ntt-cl-btn-edit" style="flex:1;height:38px;">✏️ Sửa thông tin</button>' +
            '<button type="button" id="ntt-cl-detail-delete" class="ntt-cl-btn ntt-cl-btn-danger" style="flex:1;height:38px;">🗑️ Xóa cell này</button>' +
          '</div>'
        : '');

    document.getElementById('ntt-cl-detail-zalo').addEventListener('click', function () {
      consultViaZalo(cell);
    });
    document.getElementById('ntt-cl-detail-cmp').addEventListener('click', function () {
      toggleCompareCell(cell.id);
      openDetailModal(cell.id);
    });

    if (isShop) {
      document.getElementById('ntt-cl-detail-edit').addEventListener('click', function () {
        modal.classList.remove('open');
        openCellFormModal(cell.id);
      });
      const delBtn = document.getElementById('ntt-cl-detail-delete');
      delBtn.addEventListener('click', function () {
        if (deleteConfirmId !== cell.id) {
          deleteConfirmId = cell.id;
          delBtn.textContent = '⚠️ Bấm lại để xác nhận xóa';
          clearTimeout(deleteResetTimer);
          deleteResetTimer = setTimeout(function () {
            deleteConfirmId = null;
            delBtn.textContent = '🗑️ Xóa cell này';
          }, 3500);
          return;
        }
        deleteCellById(cell.id);
        modal.classList.remove('open');
      });
    }

    modal.classList.add('open');
  }

  function consultViaZalo(cell) {
    const msg = 'Chào NTT Store, mình muốn tư vấn đóng pin sử dụng cell ' + cell.name +
      ' (' + (cell.capacityMah || 0) + 'mAh, xả ' + (cell.dischargeContA || 0) + 'A).';

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(function () {});
      }
    } catch (e) {}

    // Lấy số Zalo / SĐT từ cấu hình Shop của index.html nếu có
    let phone = '';
    try {
      if (typeof window.storeInfo !== 'undefined' && window.storeInfo) {
        phone = String(window.storeInfo.zalo || window.storeInfo.phone || '').replace(/\D/g, '');
      }
    } catch (e) {}

    if (phone) {
      safeToast('📋 Đã chép tên cell! Đang mở Zalo tư vấn...');
      window.open('https://zalo.me/' + phone, '_blank', 'noopener');
    } else {
      safeToast('📋 Đã chép tin nhắn hỏi đóng pin "' + (cell.shortName || cell.name) + '"!');
    }
  }

  // ===== MODAL SO SÁNH 2 CELL CẠNH NHAU =====
  function openCompareModal(idA, idB) {
    if (cellsList.length < 2) {
      safeToast('Cần ít nhất 2 mẫu cell trong thư viện để so sánh!');
      return;
    }
    const selA = idA || compareIds[0] || cellsList[0].id;
    const selB = idB || compareIds[1] || (cellsList.find(function (c) { return c.id !== selA; }) || cellsList[0]).id;

    const modal = document.getElementById('ntt-cl-modal-compare');
    const bodyEl = document.getElementById('ntt-cl-compare-body');

    const optionsHtml = function (selectedId) {
      return cellsList.map(function (c) {
        return '<option value="' + escapeHtml(c.id) + '"' + (c.id === selectedId ? ' selected' : '') + '>' +
          escapeHtml((c.shortName || c.name) + ' (' + c.size + ')') +
        '</option>';
      }).join('');
    };

    const a = cellsList.find(function (c) { return c.id === selA; }) || cellsList[0];
    const b = cellsList.find(function (c) { return c.id === selB; }) || cellsList[1];

    const capA = parseFloat(a.capacityMah) || 0;
    const capB = parseFloat(b.capacityMah) || 0;
    const disA = parseFloat(a.dischargeContA) || 0;
    const disB = parseFloat(b.dischargeContA) || 0;
    const pulA = parseFloat(a.dischargePulseA) || 0;
    const pulB = parseFloat(b.dischargePulseA) || 0;
    const irA = parseAvgIr(a);
    const irB = parseAvgIr(b);

    // Kết luận gợi ý thông minh
    const notes = [];
    if (capA > capB) notes.push('• ' + (a.shortName || a.name) + ' trâu pin hơn (+' + (capA - capB) + ' mAh).');
    else if (capB > capA) notes.push('• ' + (b.shortName || b.name) + ' trâu pin hơn (+' + (capB - capA) + ' mAh).');

    if (disA > disB) notes.push('• ' + (a.shortName || a.name) + ' chịu tải nặng khỏe hơn (xả ' + disA + 'A vs ' + disB + 'A).');
    else if (disB > disA) notes.push('• ' + (b.shortName || b.name) + ' chịu tải nặng khỏe hơn (xả ' + disB + 'A vs ' + disA + 'A).');

    if (!isNaN(irA) && !isNaN(irB) && irA !== irB) {
      const winnerIr = irA < irB ? (a.shortName || a.name) : (b.shortName || b.name);
      notes.push('• ' + winnerIr + ' có nội trở thấp hơn → ít nóng và ít tụt áp khi tải nặng.');
    }
    if (notes.length === 0) {
      notes.push('• Hai mẫu cell này có thông số tương đương nhau, bạn có thể chọn theo tình trạng sẵn hàng và mức giá đóng pin.');
    }

    bodyEl.innerHTML =
      '<div class="ntt-cl-cmp-selects">' +
        '<div><label class="ntt-cl-label">Cell thứ 1</label><select id="ntt-cl-cmp-sel-a" class="ntt-cl-select">' + optionsHtml(a.id) + '</select></div>' +
        '<div><label class="ntt-cl-label">Cell thứ 2</label><select id="ntt-cl-cmp-sel-b" class="ntt-cl-select">' + optionsHtml(b.id) + '</select></div>' +
      '</div>' +

      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">' +
        '<div style="height:86px;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;background:#f8fafc;">' + buildCellIllustration(a, false) + '</div>' +
        '<div style="height:86px;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;background:#f8fafc;">' + buildCellIllustration(b, false) + '</div>' +
      '</div>' +

      '<table class="ntt-cl-cmp-table">' +
        '<thead><tr><th>Thông số</th><th>' + escapeHtml(a.shortName || a.name) + '</th><th>' + escapeHtml(b.shortName || b.name) + '</th></tr></thead>' +
        '<tbody>' +
          '<tr><td>Kích thước</td><td>' + escapeHtml(a.size) + '</td><td>' + escapeHtml(b.size) + '</td></tr>' +
          '<tr><td>Dung lượng</td><td class="' + (capA > capB ? 'ntt-cl-cmp-win' : '') + '">' + capA + ' mAh' + (capA > capB ? ' ✓' : '') + '</td><td class="' + (capB > capA ? 'ntt-cl-cmp-win' : '') + '">' + capB + ' mAh' + (capB > capA ? ' ✓' : '') + '</td></tr>' +
          '<tr><td>Xả liên tục</td><td class="' + (disA > disB ? 'ntt-cl-cmp-win' : '') + '">' + disA + 'A' + (disA > disB ? ' ✓' : '') + '</td><td class="' + (disB > disA ? 'ntt-cl-cmp-win' : '') + '">' + disB + 'A' + (disB > disA ? ' ✓' : '') + '</td></tr>' +
          '<tr><td>Xả tức thời</td><td class="' + (pulA > pulB ? 'ntt-cl-cmp-win' : '') + '">' + (pulA ? pulA + 'A' : '—') + (pulA > pulB ? ' ✓' : '') + '</td><td class="' + (pulB > pulA ? 'ntt-cl-cmp-win' : '') + '">' + (pulB ? pulB + 'A' : '—') + (pulB > pulA ? ' ✓' : '') + '</td></tr>' +
          '<tr><td>Nội trở (nhỏ tốt hơn)</td><td class="' + (!isNaN(irA) && !isNaN(irB) && irA < irB ? 'ntt-cl-cmp-win' : '') + '">' + escapeHtml(getCellIrDisplay(a)) + (!isNaN(irA) && !isNaN(irB) && irA < irB ? ' ✓' : '') + '</td><td class="' + (!isNaN(irA) && !isNaN(irB) && irB < irA ? 'ntt-cl-cmp-win' : '') + '">' + escapeHtml(getCellIrDisplay(b)) + (!isNaN(irA) && !isNaN(irB) && irB < irA ? ' ✓' : '') + '</td></tr>' +
          '<tr><td>Dòng sạc</td><td>' + escapeHtml(a.chargeSpec || '—') + '</td><td>' + escapeHtml(b.chargeSpec || '—') + '</td></tr>' +
          '<tr><td>Trọng lượng</td><td>' + escapeHtml(a.weight || '—') + '</td><td>' + escapeHtml(b.weight || '—') + '</td></tr>' +
          '<tr><td>Chu kỳ sạc</td><td>' + escapeHtml(a.cycleLife || '—') + '</td><td>' + escapeHtml(b.cycleLife || '—') + '</td></tr>' +
          '<tr><td>Phù hợp máy</td><td>' + escapeHtml((a.purposes || []).join(', ') || '—') + '</td><td>' + escapeHtml((b.purposes || []).join(', ') || '—') + '</td></tr>' +
          '<tr><td>Trạng thái</td><td>' + escapeHtml((STATUS_META[a.status] || STATUS_META.available).label) + '</td><td>' + escapeHtml((STATUS_META[b.status] || STATUS_META.available).label) + '</td></tr>' +
        '</tbody>' +
      '</table>' +

      '<div class="ntt-cl-cmp-verdict">' +
        '<div style="margin-bottom:4px;">💡 Gợi ý nhanh từ thông số:</div>' +
        notes.map(escapeHtml).join('<br/>') +
      '</div>';

    document.getElementById('ntt-cl-cmp-sel-a').addEventListener('change', function (ev) {
      openCompareModal(ev.target.value, b.id);
    });
    document.getElementById('ntt-cl-cmp-sel-b').addEventListener('change', function (ev) {
      openCompareModal(a.id, ev.target.value);
    });

    modal.classList.add('open');
  }

  // ===== MODAL THÊM / SỬA CELL PIN (CHỈ APP SHOP) =====
  function openCellFormModal(cellId) {
    if (isCustomerMode()) return;
    editingCellId = cellId;
    const cell = cellId ? cellsList.find(function (c) { return c.id === cellId; }) : null;
    formImageData = cell ? (cell.image || '') : '';

    const modal = document.getElementById('ntt-cl-modal-form');
    const titleEl = document.getElementById('ntt-cl-form-title');
    const bodyEl = document.getElementById('ntt-cl-form-body');

    titleEl.textContent = cell ? ('✏️ Sửa Cell: ' + (cell.shortName || cell.name)) : '➕ Thêm Cell Pin mới';

    const selectedPurposes = cell && Array.isArray(cell.purposes) ? cell.purposes : ['Khoan / Bắn vít'];
    const authLoggedIn = Boolean(getStoredShopAuth());

    bodyEl.innerHTML =
      (!authLoggedIn
        ? '<div style="margin-bottom:10px;padding:9px 11px;border-radius:10px;background:#fef3c7;border:1px solid #fcd34d;color:#92400e;font-size:11.5px;font-weight:700;display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<span>🔒 Bạn chưa đăng nhập Chủ Shop (chỉ lưu máy, chưa đẩy Cloud).</span>' +
            '<button type="button" id="ntt-cl-form-login-btn" class="ntt-cl-btn" style="background:#f59e0b;color:#fff;height:28px;font-size:11px;">Đăng nhập</button>' +
          '</div>'
        : '') +
      '<form id="ntt-cl-cell-form" class="ntt-cl-form-grid">' +
        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Ảnh thật của Cell Pin (tự nén siêu nhẹ ~30KB)</label>' +
          '<div class="ntt-cl-img-preview-box">' +
            '<div id="ntt-cl-form-thumb" class="ntt-cl-img-thumb">' +
              (formImageData ? '<img src="' + escapeHtml(formImageData) + '" style="width:100%;height:100%;object-fit:cover;"/>' : '🔋') +
            '</div>' +
            '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;">' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                '<label class="ntt-cl-btn ntt-cl-btn-primary" style="flex:none;height:32px;cursor:pointer;">📷 Chọn ảnh từ máy<input type="file" id="ntt-cl-img-file" accept="image/*" style="display:none;"/></label>' +
                '<button type="button" id="ntt-cl-img-remove" class="ntt-cl-btn ntt-cl-btn-outline" style="height:32px;">Xóa ảnh</button>' +
              '</div>' +
              '<input type="url" id="ntt-cl-img-url" class="ntt-cl-input" placeholder="Hoặc dán đường link ảnh https://..." value="' + (formImageData && formImageData.startsWith('http') ? escapeHtml(formImageData) : '') + '" />' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Tên đầy đủ của Cell *</label>' +
          '<input type="text" id="ntt-cl-f-name" class="ntt-cl-input" required placeholder="VD: Samsung INR18650-25R" value="' + escapeHtml(cell ? cell.name : '') + '" />' +
        '</div>' +

        '<div>' +
          '<label class="ntt-cl-label">Tên gọi ngắn</label>' +
          '<input type="text" id="ntt-cl-f-short" class="ntt-cl-input" placeholder="VD: Samsung 25R" value="' + escapeHtml(cell ? cell.shortName : '') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Hãng sản xuất *</label>' +
          '<input type="text" id="ntt-cl-f-brand" class="ntt-cl-input" required placeholder="VD: Samsung, EVE, Sony..." value="' + escapeHtml(cell ? cell.brand : '') + '" />' +
        '</div>' +

        '<div>' +
          '<label class="ntt-cl-label">Kích thước (Size) *</label>' +
          '<select id="ntt-cl-f-size" class="ntt-cl-select">' +
            ['18650', '21700', '26650', '32650', '32700', 'Khác'].map(function (sz) {
              return '<option value="' + sz + '"' + ((cell ? cell.size : '18650') === sz ? ' selected' : '') + '>' + sz + '</option>';
            }).join('') +
          '</select>' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Trạng thái tại Shop</label>' +
          '<select id="ntt-cl-f-status" class="ntt-cl-select">' +
            '<option value="available"' + (!cell || cell.status === 'available' ? ' selected' : '') + '>Sẵn hàng đóng</option>' +
            '<option value="preorder"' + (cell && cell.status === 'preorder' ? ' selected' : '') + '>Đặt trước</option>' +
            '<option value="out"' + (cell && cell.status === 'out' ? ' selected' : '') + '>Tạm hết hàng</option>' +
          '</select>' +
        '</div>' +

        '<div>' +
          '<label class="ntt-cl-label">Dung lượng (mAh) *</label>' +
          '<input type="number" id="ntt-cl-f-cap" class="ntt-cl-input" required min="100" step="50" placeholder="VD: 2500" value="' + escapeHtml(cell ? cell.capacityMah : '') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dòng xả liên tục (A) *</label>' +
          '<input type="number" id="ntt-cl-f-dis" class="ntt-cl-input" required min="1" step="1" placeholder="VD: 20" value="' + escapeHtml(cell ? cell.dischargeContA : '') + '" />' +
        '</div>' +

        '<div>' +
          '<label class="ntt-cl-label">Dòng xả tức thời / Max (A)</label>' +
          '<input type="number" id="ntt-cl-f-pulse" class="ntt-cl-input" min="1" step="1" placeholder="VD: 30" value="' + escapeHtml(cell ? cell.dischargePulseA : '') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Nội trở chuẩn (mΩ)</label>' +
          '<input type="text" id="ntt-cl-f-ir" class="ntt-cl-input" placeholder="VD: 12 – 14 mΩ" value="' + escapeHtml(cell ? getCellIrDisplay(cell) : '') + '" />' +
        '</div>' +

        '<div>' +
          '<label class="ntt-cl-label">Điện áp (Danh định/Đầy/Ngắt)</label>' +
          '<input type="text" id="ntt-cl-f-volt" class="ntt-cl-input" placeholder="3.6V / 4.2V / 2.5V" value="' + escapeHtml(cell ? cell.voltage : '3.6V / 4.2V / 2.5V') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Dòng sạc chuẩn / nhanh</label>' +
          '<input type="text" id="ntt-cl-f-charge" class="ntt-cl-input" placeholder="Chuẩn 1.25A / Nhanh 4A" value="' + escapeHtml(cell ? cell.chargeSpec : '') + '" />' +
        '</div>' +

        '<div>' +
          '<label class="ntt-cl-label">Hóa học cell</label>' +
          '<input type="text" id="ntt-cl-f-chem" class="ntt-cl-input" placeholder="INR (NMC) / LiFePO4..." value="' + escapeHtml(cell ? cell.chemistry : 'INR (NMC)') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Trọng lượng</label>' +
          '<input type="text" id="ntt-cl-f-weight" class="ntt-cl-input" placeholder="VD: ~45g" value="' + escapeHtml(cell ? cell.weight : '') + '" />' +
        '</div>' +

        '<div>' +
          '<label class="ntt-cl-label">Tuổi thọ chu kỳ</label>' +
          '<input type="text" id="ntt-cl-f-cycle" class="ntt-cl-input" placeholder="VD: 500 – 800 chu kỳ" value="' + escapeHtml(cell ? cell.cycleLife : '') + '" />' +
        '</div>' +
        '<div>' +
          '<label class="ntt-cl-label">Màu vỏ cell (khi chưa có ảnh)</label>' +
          '<input type="color" id="ntt-cl-f-color" class="ntt-cl-input" style="height:36px;padding:3px;" value="' + escapeHtml(cell ? (cell.wrapColor || '#0d9488') : '#0d9488') + '" />' +
        '</div>' +

        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Xuất xứ & Đặc điểm nhận biết</label>' +
          '<input type="text" id="ntt-cl-f-origin" class="ntt-cl-input" placeholder="VD: Hàn Quốc / Malaysia (Vỏ xanh lá)" value="' + escapeHtml(cell ? cell.origin : '') + '" />' +
        '</div>' +

        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Phù hợp với máy gì?</label>' +
          '<div class="ntt-cl-purpose-grid">' +
            ALL_PURPOSES.map(function (p) {
              const checked = selectedPurposes.indexOf(p) !== -1;
              return '<label class="ntt-cl-purpose-chk"><input type="checkbox" name="ntt-cl-purpose" value="' + escapeHtml(p) + '"' + (checked ? ' checked' : '') + '/><span>' + escapeHtml(p) + '</span></label>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Đánh giá thực tế & Khuyên dùng từ NTT Store</label>' +
          '<textarea id="ntt-cl-f-note" class="ntt-cl-textarea" rows="3" placeholder="Ghi chú trải nghiệm thực tế của shop về độ bền, dòng xả, máy nên dùng...">' + escapeHtml(cell ? cell.shopNote : '') + '</textarea>' +
        '</div>' +

        '<div class="ntt-cl-form-full" style="display:flex;gap:8px;margin-top:4px;">' +
          '<button type="submit" class="ntt-cl-btn ntt-cl-btn-primary" style="flex:1;height:42px;font-size:13px;">💾 Lưu & Đồng bộ Cloud</button>' +
        '</div>' +
      '</form>';

    const loginBtn = document.getElementById('ntt-cl-form-login-btn');
    if (loginBtn) {
      loginBtn.addEventListener('click', function () {
        if (typeof window.openShopCloudAuthModal === 'function') {
          window.openShopCloudAuthModal(false);
        } else {
          safeToast('Hãy kéo xuống cuối Trang chủ để đăng nhập Chủ Shop!');
        }
      });
    }

    const fileInput = document.getElementById('ntt-cl-img-file');
    const urlInput = document.getElementById('ntt-cl-img-url');
    const thumbBox = document.getElementById('ntt-cl-form-thumb');
    const removeBtn = document.getElementById('ntt-cl-img-remove');

    function updateThumb(src) {
      formImageData = src || '';
      thumbBox.innerHTML = formImageData
        ? '<img src="' + escapeHtml(formImageData) + '" style="width:100%;height:100%;object-fit:cover;"/>'
        : '🔋';
    }

    fileInput.addEventListener('change', async function () {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      try {
        safeToast('⏳ Đang nén ảnh tối ưu...');
        const compressed = await compressImageFile(f);
        urlInput.value = '';
        updateThumb(compressed);
        const kb = Math.round((compressed.length * 3) / 4 / 1024);
        safeToast('✓ Đã nén ảnh siêu nhẹ (~' + kb + ' KB)!');
      } catch (err) {
        safeToast(err.message || 'Không xử lý được ảnh!');
      }
    });

    urlInput.addEventListener('input', function () {
      const v = urlInput.value.trim();
      if (v.startsWith('http://') || v.startsWith('https://')) {
        updateThumb(v);
      } else if (!v) {
        updateThumb('');
      }
    });

    removeBtn.addEventListener('click', function () {
      fileInput.value = '';
      urlInput.value = '';
      updateThumb('');
    });

    document.getElementById('ntt-cl-cell-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      const nameVal = document.getElementById('ntt-cl-f-name').value.trim();
      const brandVal = document.getElementById('ntt-cl-f-brand').value.trim();
      if (!nameVal || !brandVal) {
        safeToast('Vui lòng nhập Tên Cell và Hãng sản xuất!');
        return;
      }

      const irRaw = document.getElementById('ntt-cl-f-ir').value.trim();
      const irNums = irRaw.match(/(\d+(?:\.\d+)?)/g);
      const irMin = irNums && irNums[0] ? parseFloat(irNums[0]) : '';
      const irMax = irNums && irNums[1] ? parseFloat(irNums[1]) : irMin;

      const purposes = [];
      bodyEl.querySelectorAll('input[name="ntt-cl-purpose"]:checked').forEach(function (chk) {
        purposes.push(chk.value);
      });

      const newObj = {
        id: editingCellId || ('cell_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6)),
        name: nameVal,
        shortName: document.getElementById('ntt-cl-f-short').value.trim() || nameVal,
        brand: brandVal,
        size: document.getElementById('ntt-cl-f-size').value,
        status: document.getElementById('ntt-cl-f-status').value,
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
        purposes: purposes,
        shopNote: document.getElementById('ntt-cl-f-note').value.trim(),
        image: formImageData || ''
      };

      if (editingCellId) {
        const idx = cellsList.findIndex(function (c) { return c.id === editingCellId; });
        if (idx !== -1) cellsList[idx] = newObj;
        else cellsList.unshift(newObj);
      } else {
        cellsList.unshift(newObj);
      }

      saveLocalCellsOnly();
      modal.classList.remove('open');
      renderFilters();
      renderCellsGrid();
      syncCellsToFirebase(true);
      safeToast(editingCellId ? '✓ Đã cập nhật thông tin cell!' : '✓ Đã thêm cell pin mới!');
    });

    modal.classList.add('open');
  }

  function deleteCellById(cellId) {
    if (isCustomerMode()) return;
    cellsList = cellsList.filter(function (c) { return c.id !== cellId; });
    compareIds = compareIds.filter(function (id) { return id !== cellId; });
    saveLocalCellsOnly();
    renderFilters();
    renderCellsGrid();
    updateCompareBar();
    syncCellsToFirebase(true);
    safeToast('🗑️ Đã xóa mẫu cell khỏi thư viện!');
  }

  // ===== KHỞI CHẠY MODULE =====
  function bootCellLibrary() {
    try {
      injectStyles();
      loadLocalCells();
      injectBottomTabButton();
      hookSwitchInputMode();
      watchThemeChanges();
      // Đợi nhẹ để firebase-sync.js gắn hàm toàn cục xong rồi bọc thêm nhánh cells
      setTimeout(function () {
        injectBottomTabButton();
        hookSwitchInputMode();
        hookMainCloudButtons();
        syncThemeClass();
        syncCustomerAccessUI();
        startCellsRealtimeSync();
      }, 280);
    } catch (err) {
      console.error('Lỗi khởi động Thư viện Cell Pin:', err);
    }
  }

  // Mở API toàn cục nếu cần gọi từ nút khác
  window.openCellLibrary = openCellLibrary;

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      fetchCellsFromFirebase();
      syncCustomerAccessUI();
    }
  });

  window.addEventListener('online', function () {
    startCellsRealtimeSync();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCellLibrary);
  } else {
    bootCellLibrary();
  }
})();
