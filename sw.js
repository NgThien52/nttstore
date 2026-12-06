<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta id="ntt-color-scheme" name="color-scheme" content="light" />
  <meta id="ntt-theme-color" name="theme-color" content="#ffffff" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="NTT Store" />
  <link rel="manifest" href="./manifest.json?v=7" />
  <link id="ntt-favicon-link" rel="icon" type="image/png" href="./logo.png" />
  <link id="ntt-apple-touch-icon" rel="apple-touch-icon" href="./logo.png" />
  <title>NTT Store - Chuyên Đóng Pin & Thiết Bị Công Cụ</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    * {
      font-family: 'Inter', sans-serif;
      -webkit-tap-highlight-color: transparent;
    }
    html {
      background-color: #f8fafc;
      color-scheme: light;
      min-height: 100%;
    }
    html.dark-workshop-html {
      background-color: #000000;
      color-scheme: dark;
    }
    body {
      min-height: 100dvh;
      background-color: #f1f5f9;
      background-image:
        radial-gradient(at 0% 0%, rgba(6, 182, 212, 0.16) 0px, transparent 50%),
        radial-gradient(at 100% 5%, rgba(168, 85, 247, 0.14) 0px, transparent 48%),
        radial-gradient(at 85% 65%, rgba(249, 115, 22, 0.12) 0px, transparent 50%),
        radial-gradient(at 15% 95%, rgba(16, 185, 129, 0.12) 0px, transparent 52%);
      background-attachment: fixed;
      color: #0f172a;
      overflow-x: hidden;
    }
    input[type="number"]::-webkit-inner-spin-button,
    input[type="number"]::-webkit-outer-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
    input[type="number"] {
      -moz-appearance: textfield;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    .pb-safe {
      padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
    }

    header {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(236, 254, 255, 0.92), rgba(245, 243, 255, 0.92)) !important;
      border-bottom: 1px solid rgba(165, 243, 252, 0.9) !important;
      box-shadow: 0 4px 20px -6px rgba(14, 165, 233, 0.14);
    }
    nav#floating-bottom-nav {
      background: transparent !important;
      border-top: none !important;
      box-shadow: none !important;
      pointer-events: none;
    }
    #bottom-nav-grid {
      pointer-events: auto;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(186, 230, 253, 0.95);
      border-radius: 1.5rem;
      padding: 0.3rem;
      box-shadow: 0 12px 32px -6px rgba(15, 23, 42, 0.16), 0 2px 8px -2px rgba(14, 165, 233, 0.12);
    }
    .nav-tab-active {
      background: linear-gradient(135deg, #0284c7 0%, #4f46e5 100%) !important;
      color: #ffffff !important;
      box-shadow: 0 4px 12px -2px rgba(79, 70, 229, 0.38);
      transform: translateY(-1px);
    }
    .modern-card-shadow {
      box-shadow: 0 8px 24px -8px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(14, 165, 233, 0.05);
    }
    @keyframes sheetSlideUp {
      from {
        opacity: 0;
        transform: translateY(26px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    div[id^="modal-"].flex > div {
      animation: sheetSlideUp 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }
    button:active {
      transform: scale(0.97);
    }
    .btn-primary-gradient {
      background: linear-gradient(135deg, #0284c7 0%, #2563eb 52%, #4f46e5 100%) !important;
      color: #ffffff !important;
      box-shadow: 0 6px 16px -4px rgba(37, 99, 235, 0.38);
    }
    .btn-primary-gradient:hover {
      filter: brightness(1.06);
    }
    .btn-amber-gradient {
      background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 55%, #ea580c 100%) !important;
      color: #090d16 !important;
      box-shadow: 0 6px 16px -4px rgba(245, 158, 11, 0.42);
    }

    body.dark-workshop {
      background-color: #000000;
      color: #f8fafc;
      background-image:
        radial-gradient(at 10% 0%, rgba(14, 165, 233, 0.14) 0px, transparent 45%),
        radial-gradient(at 90% 8%, rgba(245, 158, 11, 0.10) 0px, transparent 45%),
        radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 18px 18px;
    }
    body.dark-workshop header {
      background: rgba(5, 5, 8, 0.96) !important;
      border-color: rgba(255, 255, 255, 0.14) !important;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.85) !important;
    }
    body.dark-workshop #header-store-title {
      background: none !important;
      -webkit-text-fill-color: #ffffff !important;
      color: #ffffff !important;
    }
    body.dark-workshop header .bg-gradient-to-tr {
      background: linear-gradient(135deg, #0284c7, #2563eb, #4f46e5) !important;
      box-shadow: 0 0 14px rgba(56, 189, 248, 0.45) !important;
    }
    body.dark-workshop nav#floating-bottom-nav {
      background: transparent !important;
      border-color: transparent !important;
      box-shadow: none !important;
    }
    body.dark-workshop #bottom-nav-grid {
      background: rgba(11, 13, 18, 0.94) !important;
      border-color: rgba(56, 189, 248, 0.28) !important;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.92) !important;
    }
    body.dark-workshop .bg-white,
    body.dark-workshop .bg-white\/95,
    body.dark-workshop .bg-white\/90,
    body.dark-workshop .bg-white\/85,
    body.dark-workshop .bg-white\/80 {
      background-color: #0b0d12 !important;
      border-color: #1f2430 !important;
    }
    body.dark-workshop .tier-card-standard .bg-white\/85 {
      background-color: rgba(15, 23, 42, 0.78) !important;
      color: #dbeafe !important;
      border: 1px solid rgba(96, 165, 250, 0.35) !important;
    }
    body.dark-workshop .tier-card-plus .bg-white\/85 {
      background-color: rgba(6, 36, 33, 0.82) !important;
      color: #ccfbf1 !important;
      border: 1px solid rgba(45, 212, 191, 0.35) !important;
    }
    body.dark-workshop .tier-card-premium .bg-white\/85 {
      background-color: rgba(28, 10, 0, 0.85) !important;
      color: #fef08a !important;
      border: 1px solid rgba(254, 240, 138, 0.4) !important;
    }
    body.dark-workshop .bg-slate-50,
    body.dark-workshop .bg-slate-50\/80,
    body.dark-workshop .bg-slate-50\/90,
    body.dark-workshop details[class*="from-slate-50"] {
      background-image: none !important;
      background-color: #12151e !important;
      border-color: #262c3a !important;
    }
    body.dark-workshop .bg-slate-100 {
      background-color: #161a24 !important;
      border-color: #2a3142 !important;
    }
    body.dark-workshop [class*="from-sky-50"],
    body.dark-workshop [class*="from-indigo-50"],
    body.dark-workshop [class*="from-amber-50"],
    body.dark-workshop [class*="from-emerald-50"] {
      background-image: linear-gradient(135deg, #0b0d13 0%, #121622 100%) !important;
      background-color: #0b0d13 !important;
      border-color: rgba(56, 189, 248, 0.26) !important;
    }
    body.dark-workshop .bg-sky-50,
    body.dark-workshop .bg-sky-50\/70,
    body.dark-workshop .bg-sky-50\/80,
    body.dark-workshop .bg-sky-50\/90 {
      background-color: rgba(14, 165, 233, 0.16) !important;
      border-color: rgba(56, 189, 248, 0.35) !important;
    }
    body.dark-workshop .bg-indigo-50 {
      background-color: rgba(99, 102, 241, 0.18) !important;
      border-color: rgba(129, 140, 248, 0.35) !important;
    }
    body.dark-workshop .bg-emerald-50,
    body.dark-workshop .bg-emerald-100 {
      background-color: rgba(16, 185, 129, 0.18) !important;
      border-color: rgba(52, 211, 153, 0.35) !important;
    }
    body.dark-workshop .bg-amber-50,
    body.dark-workshop .bg-amber-50\/80,
    body.dark-workshop .bg-amber-100 {
      background-color: rgba(245, 158, 11, 0.18) !important;
      border-color: rgba(251, 191, 36, 0.38) !important;
    }
    body.dark-workshop .bg-rose-50,
    body.dark-workshop .bg-rose-100 {
      background-color: rgba(244, 63, 94, 0.18) !important;
      border-color: rgba(251, 113, 133, 0.35) !important;
    }
    body.dark-workshop .text-slate-950,
    body.dark-workshop .text-slate-900,
    body.dark-workshop .text-slate-800 {
      color: #f8fafc !important;
    }
    body.dark-workshop .text-slate-700,
    body.dark-workshop .text-slate-600 {
      color: #cbd5e1 !important;
    }
    body.dark-workshop .text-slate-500,
    body.dark-workshop .text-slate-400 {
      color: #94a3b8 !important;
    }
    body.dark-workshop .border-slate-200,
    body.dark-workshop .border-slate-200\/70,
    body.dark-workshop .border-slate-200\/80,
    body.dark-workshop .border-slate-200\/90,
    body.dark-workshop .border-slate-100,
    body.dark-workshop .border-sky-100,
    body.dark-workshop .border-sky-200,
    body.dark-workshop .border-sky-200\/75,
    body.dark-workshop .border-sky-200\/80,
    body.dark-workshop .border-sky-200\/90,
    body.dark-workshop .border-indigo-200,
    body.dark-workshop .border-emerald-200,
    body.dark-workshop .border-amber-200 {
      border-color: #334155 !important;
    }
    body.dark-workshop input,
    body.dark-workshop select,
    body.dark-workshop textarea {
      background-color: #0f172a !important;
      color: #f8fafc !important;
      border-color: #334155 !important;
    }
    body.dark-workshop .text-sky-600,
    body.dark-workshop .text-sky-700,
    body.dark-workshop .text-sky-800,
    body.dark-workshop .text-sky-900,
    body.dark-workshop .text-indigo-600,
    body.dark-workshop .text-indigo-700,
    body.dark-workshop .text-indigo-800,
    body.dark-workshop .text-indigo-900,
    body.dark-workshop .text-indigo-950 {
      color: #a5b4fc !important;
    }
    body.dark-workshop .text-amber-700,
    body.dark-workshop .text-amber-800,
    body.dark-workshop .text-amber-900 {
      color: #fbbf24 !important;
    }
    body.dark-workshop .text-emerald-600,
    body.dark-workshop .text-emerald-700,
    body.dark-workshop .text-emerald-800 {
      color: #34d399 !important;
    }
    body.dark-workshop .text-rose-500,
    body.dark-workshop .text-rose-600,
    body.dark-workshop .text-rose-700 {
      color: #fb7185 !important;
    }
    body.dark-workshop .bg-amber-300,
    body.dark-workshop .bg-amber-400,
    body.dark-workshop .bg-amber-500,
    body.dark-workshop .btn-amber-gradient {
      color: #090d16 !important;
    }
    body.dark-workshop #pricing-result-card .bg-white {
      background-color: #ffffff !important;
      color: #0c4a6e !important;
    }
    body.dark-workshop .ring-slate-900 {
      --tw-ring-color: #38bdf8 !important;
    }
    body.dark-workshop #ai-chat-messages {
      background-color: #0b1120 !important;
    }

    .tier-card-standard {
      background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 52%, #bfdbfe 100%);
      border-color: #1e3a8a !important;
      box-shadow: 0 6px 16px -4px rgba(30, 58, 138, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.9);
    }
    .tier-card-plus {
      background: linear-gradient(135deg, #ecfdf5 0%, #ccfbf1 52%, #99f6e4 100%);
      border-color: #0d9488 !important;
      box-shadow: 0 8px 18px -4px rgba(13, 148, 136, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.92);
    }
    .tier-card-premium {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #fef9c3 0%, #fde047 48%, #f59e0b 100%);
      border-color: #d97706 !important;
      box-shadow: 0 10px 24px -4px rgba(217, 119, 6, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.92);
    }
    .tier-card-premium::after {
      content: "";
      position: absolute;
      top: 0;
      left: -120%;
      width: 65%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), rgba(254, 249, 195, 0.72), transparent);
      transform: skewX(-22deg);
      animation: premiumShimmer 4s infinite;
      pointer-events: none;
    }
    @keyframes premiumShimmer {
      0%, 55% { left: -120%; }
      100% { left: 165%; }
    }
    .tier-card-premium .text-slate-600,
    .tier-card-premium .text-slate-700,
    .tier-card-premium .text-slate-800 {
      color: #451a03 !important;
    }

    .tier-badge-standard {
      background: linear-gradient(135deg, #1e3a8a 0%, #172554 100%) !important;
      color: #eff6ff !important;
      border: 1px solid rgba(147, 197, 253, 0.55);
      box-shadow: 0 2px 6px rgba(23, 37, 84, 0.3);
    }
    .tier-badge-plus {
      background: linear-gradient(135deg, #0d9488 0%, #0f766e 100%) !important;
      color: #f0fdfa !important;
      border: 1px solid rgba(94, 234, 212, 0.65);
      box-shadow: 0 2px 8px rgba(13, 148, 136, 0.32);
    }
    .tier-badge-premium {
      background: linear-gradient(135deg, #b45309 0%, #78350f 100%) !important;
      color: #fef9c3 !important;
      border: 1px solid rgba(254, 240, 138, 0.85);
      box-shadow: 0 2px 10px rgba(180, 83, 9, 0.35);
    }

    body.dark-workshop .tier-card-standard {
      background: linear-gradient(135deg, #071329 0%, #0f2347 55%, #173366 100%) !important;
      border-color: rgba(96, 165, 250, 0.65) !important;
      box-shadow: 0 8px 20px -6px rgba(15, 35, 71, 0.85), inset 0 1px 0 rgba(147, 197, 253, 0.18) !important;
    }
    body.dark-workshop .tier-card-standard .text-blue-900 {
      color: #93c5fd !important;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
    }
    body.dark-workshop .tier-card-plus {
      background: linear-gradient(135deg, #051f1d 0%, #093632 55%, #0e4d47 100%) !important;
      border-color: rgba(45, 212, 191, 0.65) !important;
      box-shadow: 0 8px 22px -6px rgba(13, 148, 136, 0.32), inset 0 1px 0 rgba(94, 234, 212, 0.2) !important;
    }
    body.dark-workshop .tier-card-plus .text-teal-900 {
      color: #5eead4 !important;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
    }
    body.dark-workshop .tier-card-premium {
      background: linear-gradient(135deg, #b45309 0%, #eab308 50%, #fde047 100%) !important;
      border-color: #fef08a !important;
      box-shadow: 0 10px 26px -6px rgba(250, 204, 21, 0.42), inset 0 1px 0 rgba(254, 249, 195, 0.7) !important;
    }
    body.dark-workshop .tier-card-premium .text-amber-950 {
      color: #1c0a00 !important;
    }
    body.dark-workshop .tier-card-premium .text-slate-600,
    body.dark-workshop .tier-card-premium .text-slate-700,
    body.dark-workshop .tier-card-premium .text-slate-800 {
      color: #291202 !important;
    }
    body.dark-workshop .tier-card-premium button.bg-white\/90 {
      background-color: #18181b !important;
      color: #fef08a !important;
      border-color: rgba(254, 240, 138, 0.4) !important;
    }
    body.dark-workshop .tier-card-premium button.bg-rose-50 {
      background-color: #9f1239 !important;
      color: #ffffff !important;
    }
    body.dark-workshop .tier-card-premium::after {
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.42), transparent);
    }
    body.dark-workshop .tier-badge-standard {
      background: linear-gradient(135deg, #60a5fa 0%, #2563eb 100%) !important;
      color: #050d1c !important;
    }
    body.dark-workshop .tier-badge-plus {
      background: linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%) !important;
      color: #041c1a !important;
    }
    body.dark-workshop .tier-badge-premium {
      background: linear-gradient(135deg, #451a03 0%, #1c0a00 100%) !important;
      color: #fef08a !important;
    }
    body.dark-workshop .ptier-btn[data-ptier="Premium"] {
      background: linear-gradient(135deg, #f59e0b 0%, #fde047 100%) !important;
      color: #1c0a00 !important;
      border-color: #fef08a !important;
      box-shadow: 0 2px 10px rgba(250, 204, 21, 0.35) !important;
    }
  </style>
</head>
<body class="min-h-screen text-slate-900 pb-28">
  <div id="customer-preview-banner" class="hidden sticky top-0 z-40 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 text-slate-950 px-3 py-2 shadow-sm">
    <div class="max-w-lg mx-auto flex items-center justify-between gap-2">
      <div class="text-xs font-extrabold flex items-center gap-1.5">
        <span>👁️ Đang xem thử giao diện App Khách hàng</span>
      </div>
      <button
        type="button"
        onclick="toggleCustomerPreview(false)"
        class="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold active:scale-95 transition shrink-0"
      >
        Thoát xem thử
      </button>
    </div>
  </div>

  <header class="sticky top-0 z-30 backdrop-blur-md px-3.5 py-2.5">
    <div class="max-w-lg mx-auto flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-9 h-9 rounded-xl bg-white text-slate-950 flex items-center justify-center shadow-md shadow-sky-500/20 border border-sky-200/80 overflow-hidden shrink-0">
          <svg class="w-full h-full p-0.5 block mx-auto" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="nttHdrGrad" x1="10" y1="60" x2="110" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#031B4E"/>
                <stop offset="52%" stop-color="#06459E"/>
                <stop offset="100%" stop-color="#0EA5E9"/>
              </linearGradient>
            </defs>
            <rect width="120" height="120" rx="22" fill="#FFFFFF"/>
            <g transform="translate(8, 0) skewX(-9)" fill="url(#nttHdrGrad)">
              <path d="M12 36H24L35 55V36H44V68H32L20 48V68H12V36Z"/>
              <path d="M48 36H74V43.5H65V68H56V43.5H48V36Z"/>
              <path d="M77 36H103V43.5H94V68H85V43.5H77V36Z"/>
            </g>
            <g fill="url(#nttHdrGrad)">
              <rect x="12" y="79.5" width="9" height="2" rx="1"/>
              <text x="60" y="83.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="10" letter-spacing="1.4">NTT STORE</text>
              <rect x="99" y="79.5" width="9" height="2" rx="1"/>
            </g>
          </svg>
        </div>
        <div class="min-w-0">
          <h1 id="header-store-title" class="text-sm sm:text-base font-black bg-gradient-to-r from-slate-900 via-sky-900 to-indigo-900 bg-clip-text text-transparent tracking-tight truncate">NTT Store</h1>
        </div>
      </div>

      <div id="customer-header-actions" class="hidden flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          id="btn-customer-auth-header"
          onclick="openCustomerLoginModal()"
          class="h-8 px-2.5 rounded-xl bg-white/90 hover:bg-white active:scale-95 border border-sky-200 text-sky-900 font-extrabold text-xs flex items-center gap-1 shadow-2xs transition"
          title="Đăng nhập VIP khách mua hàng"
        >
          <span id="customer-auth-header-icon">🔑</span>
          <span id="customer-auth-header-label">Đăng nhập VIP</span>
        </button>
        <button
          type="button"
          onclick="toggleDarkWorkshopMode()"
          class="w-8 h-8 rounded-xl bg-white/80 hover:bg-white active:scale-95 border border-sky-200/80 text-slate-700 font-bold text-xs flex items-center justify-center shadow-2xs transition"
          title="Chuyển giao diện Sáng / Tối xưởng"
        >
          <span class="theme-mode-icon">🌙</span>
        </button>
        <button
          type="button"
          onclick="openCustomerCartModal()"
          class="relative h-8 px-2.5 rounded-xl btn-amber-gradient active:scale-95 font-extrabold text-xs flex items-center gap-1 transition"
        >
          <span>🛒 Giỏ hàng</span>
          <span id="customer-header-cart-badge" class="min-w-[18px] h-[18px] px-1 rounded-full bg-slate-950 text-white text-[10px] font-black flex items-center justify-center">0</span>
        </button>
      </div>

      <div id="admin-header-actions" class="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onclick="toggleDarkWorkshopMode()"
          class="w-8 h-8 rounded-xl bg-white/80 hover:bg-white active:scale-95 border border-sky-200/80 text-slate-700 font-bold text-xs flex items-center justify-center shadow-2xs transition"
          title="Chuyển giao diện Sáng / Tối xưởng"
        >
          <span class="theme-mode-icon">🌙</span>
        </button>

        <button
          type="button"
          id="btn-toggle-edit-lock"
          onclick="handleLockButtonPress()"
          class="h-8 px-2 rounded-xl bg-white/80 hover:bg-white active:scale-95 border border-slate-200/80 text-slate-700 font-bold text-xs flex items-center gap-1 shadow-2xs transition"
          title="Khóa hoặc mở khóa toàn bộ chỉnh sửa bằng mật khẩu"
        >
          <span id="edit-lock-icon">🔓</span>
          <span id="edit-lock-label" class="hidden sm:inline">Mở</span>
        </button>

        <button
          type="button"
          id="btn-open-presets"
          onclick="openPresetModal()"
          class="h-8 px-2.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 active:scale-95 border border-indigo-200/80 text-indigo-700 font-bold text-xs flex items-center gap-1 transition"
          title="Tùy chỉnh nút bấm nhanh (Định giá & Công suất)"
        >
          <svg class="w-3.5 h-3.5 text-indigo-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Nút</span>
        </button>

        <button
          type="button"
          id="btn-open-history"
          onclick="openHistoryModal()"
          class="relative h-8 px-2.5 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 hover:from-sky-100 hover:to-indigo-100 active:scale-95 border border-sky-200/80 text-sky-800 font-bold text-xs flex items-center gap-1 transition"
          title="Lịch sử báo giá đã lưu"
        >
          <svg class="w-3.5 h-3.5 text-sky-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Lịch sử</span>
          <span id="history-badge" class="hidden min-w-[16px] h-4 px-1 rounded-full bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-[10px] font-black flex items-center justify-center">0</span>
        </button>

        <button
          type="button"
          id="btn-header-ac"
          onclick="resetAllInputs()"
          class="h-8 px-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 active:scale-95 text-white font-black text-xs shadow-2xs transition"
          title="Đưa tất cả số liệu về 0"
        >
          AC
        </button>
      </div>
    </div>
  </header>

  <main class="max-w-lg mx-auto px-3.5 pt-3.5 space-y-3.5">
    <div id="section-home" class="space-y-3.5">
      <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-4 shadow-xl shadow-blue-950/20 border border-sky-400/30">
        <div class="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-sky-500/20 blur-2xl"></div>
        <div class="pointer-events-none absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-amber-400/15 blur-2xl"></div>
        <div class="relative flex items-start justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div id="home-store-logo-box" class="w-14 h-14 rounded-2xl bg-white text-slate-950 flex items-center justify-center shadow-md ring-2 ring-amber-400/90 overflow-hidden shrink-0">
              <svg id="home-store-logo-svg" class="w-full h-full p-1 block mx-auto" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="nttLogoGrad" x1="10" y1="60" x2="110" y2="60" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#031B4E"/>
                    <stop offset="52%" stop-color="#06459E"/>
                    <stop offset="100%" stop-color="#0EA5E9"/>
                  </linearGradient>
                </defs>
                <rect width="120" height="120" rx="22" fill="#FFFFFF"/>
                <g transform="translate(8, 0) skewX(-9)" fill="url(#nttLogoGrad)">
                  <path d="M12 36H24L35 55V36H44V68H32L20 48V68H12V36Z"/>
                  <path d="M48 36H74V43.5H65V68H56V43.5H48V36Z"/>
                  <path d="M77 36H103V43.5H94V68H85V43.5H77V36Z"/>
                </g>
                <g fill="url(#nttLogoGrad)">
                  <rect x="12" y="79.5" width="9" height="2" rx="1"/>
                  <text x="60" y="83.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="10" letter-spacing="1.4">NTT STORE</text>
                  <rect x="99" y="79.5" width="9" height="2" rx="1"/>
                </g>
              </svg>
              <img id="home-store-logo-img" src="" alt="Logo NTT Store" class="hidden w-full h-full object-contain p-0.5 mx-auto" onload="if (this.naturalWidth > 0) { this.classList.remove('hidden'); var s = document.getElementById('home-store-logo-svg'); if (s) s.classList.add('hidden'); }" onerror="this.classList.add('hidden'); var s = document.getElementById('home-store-logo-svg'); if (s) s.classList.remove('hidden');" />
            </div>
            <div class="min-w-0">
              <h2 id="home-store-name" class="text-lg font-black tracking-tight text-white truncate">NTT Store</h2>
              <p id="home-store-tagline" class="text-xs font-medium text-sky-200/90 mt-0.5">Chuyên đóng pin máy công cụ • Cell chính hãng • Bảo hành 6 tháng</p>
            </div>
          </div>

          <button
            type="button"
            id="btn-edit-store-info"
            onclick="openStoreEditModal('info')"
            class="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-amber-300 text-xs font-extrabold flex items-center gap-1 shrink-0 transition"
          >
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Sửa</span>
          </button>
        </div>

        <div class="relative mt-3.5 pt-3 border-t border-white/10 space-y-2 text-xs">
          <div class="flex items-center justify-between gap-2 px-1">
            <span class="text-slate-300 shrink-0">Hotline / Zalo:</span>
            <button
              type="button"
              onclick="copyStorePhone()"
              class="font-extrabold text-amber-300 hover:text-amber-200 flex items-center gap-1.5 text-right"
            >
              <span id="home-store-phone">0900.000.000</span>
              <span class="px-1.5 py-0.5 rounded bg-white/15 text-[10px] text-white">Copy</span>
            </button>
          </div>
          <div class="flex items-center justify-between gap-2 px-1">
            <span class="text-slate-300 shrink-0">Địa chỉ:</span>
            <span id="home-store-address" class="font-bold text-slate-100 text-right truncate">TP. Hồ Chí Minh • Ship toàn quốc</span>
          </div>
          <div class="flex items-center justify-between gap-2 px-1">
            <span class="text-slate-300 shrink-0">Giờ làm việc:</span>
            <span id="home-store-hours" class="font-bold text-slate-100 text-right truncate">08:00 – 21:00 (T2 – CN)</span>
          </div>

          <button
            type="button"
            id="btn-customer-chat-zalo"
            onclick="openStoreZaloChat()"
            class="hidden mt-2 w-full h-10 rounded-xl bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 hover:brightness-105 active:scale-95 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md transition"
          >
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>Nhắn tin Zalo Shop</span>
          </button>

          <div id="customer-install-share-row" class="hidden mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              id="btn-customer-install-app"
              onclick="triggerInstallCustomerApp()"
              class="w-full h-10 rounded-xl btn-amber-gradient active:scale-95 font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <span>Tải App</span>
            </button>

            <button
              type="button"
              id="btn-customer-share-app"
              onclick="shareCustomerAppToFriends()"
              class="w-full h-10 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 border border-white/25 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span>Chia sẻ App</span>
            </button>
          </div>

          <div id="customer-auth-status-card" class="hidden mt-2.5 p-2.5 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div id="customer-auth-status-title" class="text-[11px] font-extrabold text-amber-300 truncate">🔒 Chế độ xem cơ bản (Chưa đăng nhập VIP)</div>
              <div id="customer-auth-status-sub" class="text-[10px] font-medium text-slate-200 truncate">Đăng nhập VIP bằng SĐT mua hàng để mở khóa Công suất, Kiến thức & Trợ lý AI</div>
              <div id="customer-auth-countdown-badge" class="hidden mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/25 border border-emerald-400/40 text-[10px] font-extrabold text-emerald-200"></div>
            </div>
            <button
              type="button"
              id="btn-customer-auth-card"
              onclick="openCustomerLoginModal()"
              class="px-3 py-1.5 rounded-xl bg-white text-slate-950 hover:bg-amber-300 active:scale-95 font-extrabold text-[11px] shrink-0 transition"
            >
              Đăng nhập VIP
            </button>
          </div>
        </div>
      </section>

      <section id="home-customer-machine-helper" class="hidden bg-gradient-to-br from-sky-50 via-white to-indigo-50/70 rounded-2xl p-3.5 border border-sky-200/80 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h3 class="text-xs sm:text-sm font-black text-slate-900">🛠️ Chọn nhanh Pin theo loại máy</h3>
            <p class="text-[11px] font-medium text-slate-500">Chạm vào máy bạn đang dùng để lọc đúng cấu hình</p>
          </div>
          <button
            type="button"
            onclick="switchInputMode('pricelist')"
            class="px-2.5 py-1 rounded-xl btn-primary-gradient font-extrabold text-[11px] shrink-0 transition"
          >
            Xem bảng giá
          </button>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <button type="button" onclick="jumpToMachinePreset('light')" class="p-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-left space-y-0.5 transition">
            <div class="font-extrabold text-slate-900">🔩 Khoan bắt vít nhẹ</div>
            <div class="text-[10px] text-slate-500 font-semibold">Khối 3–5 Cell gọn nhẹ</div>
          </button>
          <button type="button" onclick="jumpToMachinePreset('medium')" class="p-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-left space-y-0.5 transition">
            <div class="font-extrabold text-slate-900">🧱 Khoan tường / Bulong</div>
            <div class="text-[10px] text-slate-500 font-semibold">Xả 30A–60A khỏe bền</div>
          </button>
          <button type="button" onclick="jumpToMachinePreset('heavy')" class="p-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-left space-y-0.5 transition">
            <div class="font-extrabold text-slate-900">⚙️ Máy mài góc / Cắt sắt</div>
            <div class="text-[10px] text-slate-500 font-semibold">10–15 Cell xả cao 40A+</div>
          </button>
          <button type="button" onclick="jumpToMachinePreset('ultra')" class="p-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-left space-y-0.5 transition">
            <div class="font-extrabold text-slate-900">🪚 Cưa xích / Tải nặng</div>
            <div class="text-[10px] text-slate-500 font-semibold">21V 10–15 Cell siêu trâu</div>
          </button>
        </div>
      </section>

      <section id="home-customer-app-card" class="bg-gradient-to-br from-sky-50 via-white to-indigo-50/80 rounded-2xl p-3.5 border border-sky-200/80 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-9 h-9 rounded-xl btn-primary-gradient flex items-center justify-center shrink-0">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="min-w-0">
              <h3 class="text-xs sm:text-sm font-black text-slate-900">App Khách hàng</h3>
              <p class="text-[10px] font-bold text-slate-500 truncate">Khách VIP đã cấp quyền: <span id="vip-customers-count-badge" class="text-sky-700 font-black">0 khách</span></p>
            </div>
          </div>
          <button
            type="button"
            id="btn-manage-vip-customers"
            onclick="openVipCustomersModal()"
            class="px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-950 font-extrabold text-[11px] flex items-center gap-1 shadow-2xs shrink-0 transition"
          >
            <span>👥 Khách VIP</span>
          </button>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <button
            type="button"
            onclick="copyCustomerAppLink()"
            class="h-9 px-2 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-extrabold text-xs flex items-center justify-center gap-1 transition"
          >
            <span>🔗 Link</span>
          </button>
          <button
            type="button"
            onclick="openQrZoomModal({ title: 'QR App Khách hàng', desc: 'Quét mã để mở App Khách hàng NTT Store', qrValue: getCustomerAppShareUrl() })"
            class="h-9 px-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:brightness-105 active:scale-95 text-white font-extrabold text-xs flex items-center justify-center gap-1 transition"
          >
            <span>📱 QR</span>
          </button>
          <button
            type="button"
            onclick="toggleCustomerPreview(true)"
            class="h-9 px-2 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center justify-center gap-1 transition"
          >
            <span>👁️ Xem thử</span>
          </button>
        </div>
      </section>

      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h3 class="text-xs sm:text-sm font-black text-slate-900">Mã QR Cửa hàng & Thanh toán</h3>
            <p class="text-[11px] font-medium text-slate-500">Chạm vào mã QR để phóng to hoặc lưu ảnh</p>
          </div>
          <button
            type="button"
            id="btn-edit-qr-info"
            onclick="openStoreEditModal('qr')"
            class="px-2.5 py-1 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-extrabold text-[11px] shrink-0 transition"
          >
            + Thêm / Sửa QR
          </button>
        </div>
        <div id="home-qr-grid" class="grid grid-cols-2 sm:grid-cols-3 gap-2.5"></div>
      </section>

      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h3 id="home-faq-section-title" class="text-xs sm:text-sm font-black text-slate-900">Cam kết & Câu hỏi thường gặp</h3>
            <p class="text-[11px] font-medium text-slate-500">Nội dung hiển thị cho khách xem ở Trang chủ</p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <span id="home-faq-section-badge" class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-extrabold text-[10px]">Uy tín 100%</span>
            <button
              type="button"
              id="btn-edit-faq-info"
              onclick="openFaqEditModal()"
              class="px-2.5 py-1 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-extrabold text-[11px] transition"
            >
              Sửa nội dung
            </button>
          </div>
        </div>
        <div id="home-faq-list" class="space-y-2"></div>
      </section>

      <section id="home-utility-card" class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h3 class="text-xs sm:text-sm font-black text-slate-900">Tiện ích & Bảo mật</h3>
            <p class="text-[11px] font-medium text-slate-500">
              Bộ nhớ đang dùng: <span id="storage-usage-text" class="font-extrabold text-sky-700">1 KB</span> • <span id="pass-status-label">Chưa đặt mật khẩu</span>
            </p>
          </div>
          <span id="home-lock-status-text" class="px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] shrink-0">🔓 Đang mở sửa</span>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            id="btn-set-pass"
            onclick="openSetPasswordModal()"
            class="h-10 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <span>🔐 Mật khẩu khóa</span>
          </button>
          <button
            type="button"
            id="btn-open-ai-config"
            onclick="openAiConfigModal()"
            class="h-10 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:brightness-105 active:scale-95 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
          >
            <span>🤖 Cài đặt AI</span>
          </button>
        </div>
        <div class="text-[10px] font-semibold text-slate-500 truncate px-0.5">
          Trạng thái Trợ lý AI: <span id="ai-config-status-text" class="font-extrabold text-slate-600">Chế độ tại chỗ (Miễn phí 100%)</span>
        </div>
      </section>

      <div class="rounded-2xl bg-gradient-to-r from-sky-50 via-amber-50/80 to-indigo-50 border border-sky-200/80 p-3 text-center space-y-1">
        <div class="text-xs font-extrabold text-slate-800">🟡 Cảm ơn quý khách & anh em thợ đã tin tưởng đồng hành cùng shop! 🔵</div>
        <div class="text-[11px] font-black tracking-widest text-indigo-700">—— ⚡ NTT STORE ⚡ ——</div>
      </div>
    </div>

    <div id="section-detailed" class="hidden space-y-3">
      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-3 text-xs">
        <div class="flex items-center justify-between gap-2">
          <h2 class="text-sm font-black text-slate-900">Chi phí vật tư đóng pin</h2>
          <div class="flex items-center gap-1.5">
            <span id="detailed-margin-tier-hint" class="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 font-extrabold text-[11px]">Mốc lãi: 40%</span>
            <button
              type="button"
              id="btn-open-profit-rules"
              onclick="openProfitRulesModal()"
              class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-extrabold text-[11px] flex items-center gap-1 transition"
              title="Cài đặt quy luật tính % lợi nhuận theo giá cell & số hàng song song (P)"
            >
              <span>📐 Quy luật lãi</span>
            </button>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="font-extrabold text-slate-700">1. Hệ điện áp nối tiếp (S)</label>
            <span id="detailed-series-pack-hint" class="text-[11px] font-extrabold text-sky-700">Hệ 5S (21V) • 1P = 5 Cell</span>
          </div>
          <div class="grid grid-cols-5 gap-1.5">
            <button type="button" data-dseries="1" onclick="selectDetailedSeries(1)" class="dseries-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">1S 3.7V</button>
            <button type="button" data-dseries="2" onclick="selectDetailedSeries(2)" class="dseries-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">2S 7.4V</button>
            <button type="button" data-dseries="3" onclick="selectDetailedSeries(3)" class="dseries-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">3S 12.6V</button>
            <button type="button" data-dseries="4" onclick="selectDetailedSeries(4)" class="dseries-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">4S 16.8V</button>
            <button type="button" data-dseries="5" onclick="selectDetailedSeries(5)" class="dseries-btn h-9 rounded-xl btn-primary-gradient font-extrabold text-[11px] transition">5S 21V</button>
          </div>
          <input
            type="number"
            inputmode="numeric"
            id="input-detailed-series"
            placeholder="Hoặc nhập số S khác (VD: 6 cho 25.2V, 7 cho 29.4V)..."
            oninput="onCustomDetailedSeriesInput()"
            class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none font-bold text-slate-900"
          />
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="font-extrabold text-slate-700">2. Giá 1 Cell pin (đ)</label>
            <button type="button" onclick="clearSingleField('input-cell-price')" class="text-[11px] font-bold text-rose-500">Xóa</button>
          </div>
          <input
            type="number"
            inputmode="numeric"
            id="input-cell-price"
            placeholder="Nhập giá 1 cell (VD: 22000)"
            oninput="recalculateAll()"
            class="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none font-black text-base text-slate-900"
          />
          <div id="presets-cellPrice" class="flex flex-wrap gap-1.5"></div>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="font-extrabold text-slate-700">3. Số hàng song song (P) / Tổng Cell</label>
            <span id="detailed-parallel-badge" class="text-[11px] font-extrabold text-indigo-700">1P • 5 Cell</span>
          </div>
          <div id="detailed-parallel-buttons" class="grid grid-cols-5 gap-1.5">
            <button type="button" data-dparallel="1" onclick="selectDetailedParallel(1)" class="dparallel-btn h-9 rounded-xl btn-primary-gradient font-extrabold text-[11px] transition">1P (5C)</button>
            <button type="button" data-dparallel="2" onclick="selectDetailedParallel(2)" class="dparallel-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">2P (10C)</button>
            <button type="button" data-dparallel="3" onclick="selectDetailedParallel(3)" class="dparallel-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">3P (15C)</button>
            <button type="button" data-dparallel="4" onclick="selectDetailedParallel(4)" class="dparallel-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">4P (20C)</button>
            <button type="button" data-dparallel="5" onclick="selectDetailedParallel(5)" class="dparallel-btn h-9 rounded-xl bg-slate-100 text-slate-700 font-extrabold text-[11px] transition">5P (25C)</button>
          </div>
          <input
            type="number"
            inputmode="numeric"
            id="input-cell-qty"
            placeholder="Hoặc nhập tổng số Cell lẻ khác..."
            oninput="onCustomCellQtyInput()"
            class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none font-bold text-slate-900"
          />
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="font-extrabold text-slate-700">4. Vỏ pin + Mạch BMS + Kẽm (đ)</label>
            <button type="button" onclick="clearSingleField('input-shell-bms-price')" class="text-[11px] font-bold text-rose-500">Xóa</button>
          </div>
          <input
            type="number"
            inputmode="numeric"
            id="input-shell-bms-price"
            placeholder="VD: 65000"
            oninput="recalculateAll()"
            class="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none font-black text-base text-slate-900"
          />
          <div id="presets-shellBmsPrice" class="flex flex-wrap gap-1.5"></div>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <label class="font-extrabold text-slate-700">5. Phí ship / Phụ phí (đ)</label>
            <button type="button" onclick="clearSingleField('input-shipping-price')" class="text-[11px] font-bold text-rose-500">Xóa</button>
          </div>
          <input
            type="number"
            inputmode="numeric"
            id="input-shipping-price"
            placeholder="VD: 30000"
            oninput="recalculateAll()"
            class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none font-extrabold text-slate-900"
          />
          <div id="presets-shippingPrice" class="flex flex-wrap gap-1.5"></div>
        </div>
      </section>

      <section id="pricing-result-card" class="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-4 shadow-xl border border-sky-400/30 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span id="result-mode-badge" class="px-2.5 py-1 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-200 text-[11px] font-extrabold">Định giá • 5 Cell</span>
          <span class="px-2.5 py-1 rounded-xl bg-white/10 text-amber-300 text-[11px] font-extrabold">Tự động làm tròn</span>
        </div>

        <div class="flex items-end justify-between gap-2">
          <div>
            <div class="text-[11px] font-bold text-slate-300">Giá bán đề xuất</div>
            <div id="result-selling-price" class="text-2xl sm:text-3xl font-black text-amber-300 tracking-tight">0 đ</div>
          </div>
          <div class="text-right">
            <div class="text-[11px] font-bold text-slate-300">Lợi nhuận ròng</div>
            <div id="result-net-profit" class="text-sm sm:text-base font-black text-emerald-400">0 đ</div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
          <div class="p-2 rounded-xl bg-white/5">
            <div class="text-[10px] text-slate-300 font-semibold">Tổng chi phí vốn</div>
            <div id="result-total-cost" class="font-extrabold text-white mt-0.5">0 đ</div>
          </div>
          <div class="p-2 rounded-xl bg-white/5">
            <div class="text-[10px] text-slate-300 font-semibold">Biên lợi nhuận áp dụng</div>
            <div id="result-effective-margin" class="font-extrabold text-sky-300 mt-0.5">40%</div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-1.5 pt-0.5">
          <button
            type="button"
            onclick="copyQuoteMessage()"
            class="h-9 rounded-xl bg-white text-slate-900 hover:bg-sky-50 active:scale-95 font-extrabold text-xs transition"
          >
            Copy giá
          </button>
          <button
            type="button"
            onclick="saveCurrentQuoteToHistory()"
            class="h-9 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-extrabold text-xs transition"
          >
            Lưu đơn
          </button>
          <button
            type="button"
            onclick="openWarrantyModal()"
            class="h-9 rounded-xl btn-amber-gradient active:scale-95 font-extrabold text-xs transition"
          >
            Phiếu BH
          </button>
        </div>
      </section>
    </div>

    <div id="section-power" class="hidden space-y-3">
      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-3 text-xs">
        <h2 class="text-sm font-black text-slate-900">Thông số ghép khối Cell</h2>

        <div class="grid grid-cols-2 gap-2.5">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <label class="font-extrabold text-slate-700">Số chuỗi nối tiếp (S)</label>
              <button type="button" onclick="clearPowerField('input-power-s')" class="text-[10px] font-bold text-rose-500">Xóa</button>
            </div>
            <div class="grid grid-cols-3 gap-1">
              <button type="button" data-powers="3" onclick="selectPowerSeries(3)" class="powers-btn h-8 rounded-lg bg-slate-100 text-slate-700 font-extrabold text-xs">3S</button>
              <button type="button" data-powers="4" onclick="selectPowerSeries(4)" class="powers-btn h-8 rounded-lg bg-slate-100 text-slate-700 font-extrabold text-xs">4S</button>
              <button type="button" data-powers="5" onclick="selectPowerSeries(5)" class="powers-btn h-8 rounded-lg bg-slate-100 text-slate-700 font-extrabold text-xs">5S</button>
            </div>
            <input type="number" inputmode="numeric" id="input-power-s" placeholder="VD: 5" oninput="onCustomPowerSInput()" class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900" />
          </div>

          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <label class="font-extrabold text-slate-700">Số hàng song song (P)</label>
              <button type="button" onclick="clearPowerField('input-power-p')" class="text-[10px] font-bold text-rose-500">Xóa</button>
            </div>
            <div class="grid grid-cols-3 gap-1">
              <button type="button" data-powerp="1" onclick="selectPowerParallel(1)" class="powerp-btn h-8 rounded-lg bg-slate-100 text-slate-700 font-extrabold text-xs">1P</button>
              <button type="button" data-powerp="2" onclick="selectPowerParallel(2)" class="powerp-btn h-8 rounded-lg bg-slate-100 text-slate-700 font-extrabold text-xs">2P</button>
              <button type="button" data-powerp="3" onclick="selectPowerParallel(3)" class="powerp-btn h-8 rounded-lg bg-slate-100 text-slate-700 font-extrabold text-xs">3P</button>
            </div>
            <input type="number" inputmode="numeric" id="input-power-p" placeholder="VD: 2" oninput="onCustomPowerPInput()" class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900" />
          </div>
        </div>

        <div class="space-y-1.5">
          <label class="block font-extrabold text-slate-700">Dung lượng 1 Cell (mAh)</label>
          <input type="number" inputmode="numeric" id="input-power-mah" placeholder="VD: 2500" oninput="recalculatePower()" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900" />
          <div id="presets-powerMah" class="flex flex-wrap gap-1.5"></div>
        </div>

        <div class="space-y-1.5">
          <label class="block font-extrabold text-slate-700">Dòng xả liên tục 1 Cell (A)</label>
          <input type="number" inputmode="numeric" id="input-power-amp" placeholder="VD: 30" oninput="recalculatePower()" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900" />
          <div id="presets-powerAmp" class="flex flex-wrap gap-1.5"></div>
        </div>

        <div class="space-y-1.5">
          <label class="block font-extrabold text-slate-700">Công suất máy sử dụng (W) — để tính thời gian chạy</label>
          <input type="number" inputmode="numeric" id="input-power-load" placeholder="VD: 600" oninput="recalculatePower()" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900" />
          <div id="presets-powerLoad" class="flex flex-wrap gap-1.5"></div>
        </div>
      </section>

      <section class="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-4 shadow-xl border border-sky-400/30 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span id="power-pack-summary" class="px-2.5 py-1 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-200 text-[11px] font-extrabold">0S • 0P (0 Cell)</span>
          <span id="power-status-badge" class="px-2.5 py-1 rounded-xl bg-white/10 text-slate-200 text-[11px] font-extrabold">Chờ nhập số liệu</span>
        </div>

        <div class="flex items-end justify-between gap-2">
          <div>
            <div class="text-[11px] font-bold text-slate-300">Công suất xả tối đa</div>
            <div id="power-max-watt" class="text-2xl sm:text-3xl font-black text-amber-300 tracking-tight">0 W</div>
          </div>
          <div class="text-right">
            <div id="power-max-amp" class="text-xs font-extrabold text-emerald-400">Dòng xả: 0 A</div>
            <div id="power-voltage-val" class="text-xs font-bold text-sky-300 mt-0.5">0 V</div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-xs">
          <div class="p-2 rounded-xl bg-white/5">
            <div class="text-[10px] text-slate-300 font-semibold">Dung lượng & Năng lượng</div>
            <div id="power-capacity-val" class="font-extrabold text-white mt-0.5">0Ah • 0Wh</div>
          </div>
          <div class="p-2 rounded-xl bg-white/5">
            <div class="text-[10px] text-slate-300 font-semibold">Thời gian chạy máy ước tính</div>
            <div id="power-runtime-val" class="font-extrabold text-amber-300 mt-0.5">--</div>
          </div>
        </div>

        <div class="pt-1.5 space-y-2 text-[11px]">
          <div class="space-y-1">
            <div class="flex items-center justify-between font-bold text-slate-300">
              <span>Sức xả chịu tải nặng</span>
              <span id="power-bar-amp-label" class="text-emerald-300 font-extrabold">0A / 90A</span>
            </div>
            <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div id="power-bar-amp-fill" class="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-300 transition-all duration-300" style="width: 0%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex items-center justify-between font-bold text-slate-300">
              <span>Mức năng lượng dự trữ (Wh)</span>
              <span id="power-bar-wh-label" class="text-sky-300 font-extrabold">0Wh / 250Wh</span>
            </div>
            <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div id="power-bar-wh-fill" class="h-full rounded-full bg-gradient-to-r from-indigo-400 via-sky-400 to-teal-300 transition-all duration-300" style="width: 0%"></div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onclick="copyPowerSummary()"
          class="w-full h-9 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white font-extrabold text-xs transition"
        >
          Copy thông số kỹ thuật
        </button>
      </section>

      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-black text-slate-900">🔌 Tính thời gian sạc đầy ước tính</h3>
            <p class="text-[11px] font-medium text-slate-500">Tự lấy dung lượng khối pin ở trên hoặc nhập thủ công</p>
          </div>
          <span id="charge-safety-badge" class="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 font-extrabold text-[10px] shrink-0">Chờ nhập</span>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-bold text-slate-500 mb-1">Dung lượng pin (Ah)</label>
            <input
              type="number"
              step="0.1"
              inputmode="decimal"
              id="input-charge-ah"
              placeholder="VD: 4.0"
              oninput="this.dataset.manualEdited='1'; recalculateChargingTime();"
              class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900"
            />
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-500 mb-1">Dòng cục sạc (A)</label>
            <input
              type="number"
              step="0.5"
              inputmode="decimal"
              id="input-charge-amp"
              placeholder="VD: 2"
              oninput="recalculateChargingTime()"
              class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900"
            />
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="selectChargerAmp(1)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 font-extrabold text-[11px] text-slate-700">Sạc 1A</button>
          <button type="button" onclick="selectChargerAmp(1.5)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 font-extrabold text-[11px] text-slate-700">Sạc 1.5A</button>
          <button type="button" onclick="selectChargerAmp(2)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 font-extrabold text-[11px] text-slate-700">Sạc 2A</button>
          <button type="button" onclick="selectChargerAmp(3)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 font-extrabold text-[11px] text-slate-700">Sạc 3A</button>
          <button type="button" onclick="selectChargerAmp(4)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 font-extrabold text-[11px] text-slate-700">Sạc 4A</button>
          <button type="button" onclick="selectChargerAmp(5)" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 font-extrabold text-[11px] text-slate-700">Sạc 5A</button>
        </div>

        <div class="p-3 rounded-2xl bg-sky-50/90 border border-sky-200 flex items-center justify-between gap-2">
          <div>
            <div class="text-[11px] font-extrabold text-slate-800">Thời gian sạc đầy (tính cả giai đoạn cân bằng áp):</div>
            <div id="charge-safety-note" class="text-[10px] font-medium text-slate-600 mt-0.5">Nhập dung lượng (Ah) và dòng sạc (A)</div>
          </div>
          <div id="charge-time-result" class="text-sm sm:text-base font-black text-sky-700 shrink-0">--</div>
        </div>
      </section>
    </div>

    <div id="section-pricelist" class="hidden space-y-3">
      <section id="customer-machine-assistant-card" class="hidden rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-3.5 shadow-lg space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="text-xs font-black">🛠️ Chọn pin theo loại máy của bạn:</div>
          <button
            type="button"
            id="btn-reset-machine-preset"
            onclick="setMachinePresetFilter('ALL')"
            class="hidden px-2 py-0.5 rounded-lg bg-white/15 text-[10px] font-extrabold text-amber-300"
          >
            Bỏ lọc máy
          </button>
        </div>
        <div class="flex gap-1.5 overflow-x-auto no-scrollbar py-0.5">
          <button type="button" data-mpreset="light" onclick="setMachinePresetFilter('light')" class="mpreset-btn px-3 py-1.5 rounded-full bg-white/15 text-white font-extrabold text-[11px] whitespace-nowrap transition">🔩 Bắt vít nhẹ</button>
          <button type="button" data-mpreset="medium" onclick="setMachinePresetFilter('medium')" class="mpreset-btn px-3 py-1.5 rounded-full bg-white/15 text-white font-extrabold text-[11px] whitespace-nowrap transition">🧱 Khoan / Bulong</button>
          <button type="button" data-mpreset="heavy" onclick="setMachinePresetFilter('heavy')" class="mpreset-btn px-3 py-1.5 rounded-full bg-white/15 text-white font-extrabold text-[11px] whitespace-nowrap transition">⚙️ Máy mài / Cắt</button>
          <button type="button" data-mpreset="ultra" onclick="setMachinePresetFilter('ultra')" class="mpreset-btn px-3 py-1.5 rounded-full bg-white/15 text-white font-extrabold text-[11px] whitespace-nowrap transition">🪚 Cưa xích / Tải nặng</button>
        </div>
        <div id="machine-assistant-hint" class="hidden p-2 rounded-xl bg-white/10 text-[11px] font-semibold text-sky-200 leading-relaxed"></div>
      </section>

      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="text-sm sm:text-base font-black text-slate-900">Bảng giá Pin máy công cụ</h2>
            <p class="text-[11px] font-medium text-slate-500">Bảo hành 06 tháng • Cell mới chính hãng đo nội trở chuẩn</p>
          </div>
          <button
            type="button"
            id="btn-add-price-item"
            onclick="openPriceEditModal()"
            class="h-9 px-3 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center gap-1 shrink-0 transition"
          >
            <span>+ Thêm gói</span>
          </button>
        </div>

        <div class="relative">
          <input
            type="search"
            id="input-search-price"
            placeholder="Tìm nhanh: 21V, 10 cell, 4.0Ah, Samsung, bulong..."
            oninput="onPriceSearchInput(this.value)"
            class="w-full h-9 px-3.5 pr-8 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none text-xs font-bold text-slate-900 transition"
          />
          <button
            type="button"
            id="btn-clear-price-search"
            onclick="clearPriceSearch()"
            class="hidden absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400 hover:text-rose-500"
          >
            ×
          </button>
        </div>

        <div class="space-y-1">
          <div class="flex items-center justify-between">
            <div class="text-[10px] font-black uppercase tracking-wider text-slate-400">1. Hệ điện áp</div>
            <button
              type="button"
              id="btn-toggle-advanced-pin-filters"
              onclick="toggleAdvancedPinFilters()"
              class="px-2 py-0.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 font-extrabold text-[10px] flex items-center gap-1 transition"
            >
              <span>🎛️ Lọc chi tiết</span>
              <span id="advanced-pin-filters-badge" class="hidden px-1 rounded bg-sky-600 text-white text-[9px]">•</span>
            </button>
          </div>
          <div id="filter-group-pills" class="flex gap-1.5 overflow-x-auto no-scrollbar py-1 px-0.5"></div>
        </div>

        <div id="advanced-pin-filters-box" class="hidden space-y-2.5 pt-1 border-t border-slate-100">
          <div class="space-y-1">
            <div class="text-[10px] font-black uppercase tracking-wider text-slate-400">2. Số Cell</div>
            <div id="filter-cell-pills" class="flex gap-1.5 overflow-x-auto no-scrollbar py-1 px-0.5"></div>
          </div>

          <div id="filter-cap-wrapper" class="space-y-1">
            <div class="text-[10px] font-black uppercase tracking-wider text-slate-400">3. Dung lượng</div>
            <div id="filter-cap-pills" class="flex gap-1.5 overflow-x-auto no-scrollbar py-1 px-0.5"></div>
          </div>

          <div class="space-y-1">
            <div class="text-[10px] font-black uppercase tracking-wider text-slate-400">4. Phân khúc</div>
            <div id="filter-tier-pills" class="flex gap-1.5 overflow-x-auto no-scrollbar py-1 px-0.5"></div>
          </div>
        </div>
      </section>

      <div id="price-list-container" class="space-y-3"></div>
    </div>

    <div id="section-products" class="hidden space-y-3">
      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="text-sm sm:text-base font-black text-slate-900">Sản phẩm khác</h2>
            <p id="products-subtitle-desc" class="text-[11px] font-medium text-slate-500">Quản lý & báo nhanh các món phụ kiện, sạc, vỏ mạch...</p>
          </div>
          <button
            type="button"
            id="btn-add-product-item"
            onclick="openProductModal()"
            class="h-9 px-3 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center gap-1 shrink-0 transition"
          >
            <span>+ Thêm món</span>
          </button>
        </div>

        <div class="relative">
          <input
            type="search"
            id="input-search-product"
            placeholder="Tìm tên phụ kiện, sạc, vỏ mạch..."
            oninput="onProductSearchInput(this.value)"
            class="w-full h-9 px-3.5 pr-8 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none text-xs font-bold text-slate-900 transition"
          />
          <button
            type="button"
            id="btn-clear-product-search"
            onclick="clearProductSearch()"
            class="hidden absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400 hover:text-rose-500"
          >
            ×
          </button>
        </div>
      </section>

      <div id="product-list-container" class="grid grid-cols-2 gap-2.5"></div>
    </div>

    <div id="section-knowledge" class="hidden space-y-3">
      <section class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="text-sm sm:text-base font-black text-slate-900">📘 Kiến thức & Kinh nghiệm dùng Pin</h2>
            <p class="text-[11px] font-medium text-slate-500">Hiểu đúng về Cell pin, dòng xả, cách sạc & bảo quản bền gấp đôi</p>
          </div>
          <button
            type="button"
            id="btn-add-knowledge-item"
            onclick="openKnowledgeEditModal()"
            class="h-9 px-3 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center gap-1 shrink-0 transition"
          >
            <span>+ Thêm bài</span>
          </button>
        </div>

        <div class="relative">
          <input
            type="search"
            id="input-search-knowledge"
            placeholder="Tìm kiếm: dòng xả, sạc pin, cell chính hãng, bảo quản..."
            oninput="onKnowledgeSearchInput(this.value)"
            class="w-full h-9 px-3.5 pr-8 rounded-xl bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none text-xs font-bold text-slate-900 transition"
          />
          <button
            type="button"
            id="btn-clear-knowledge-search"
            onclick="clearKnowledgeSearch()"
            class="hidden absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400 hover:text-rose-500"
          >
            ×
          </button>
        </div>

        <div id="knowledge-category-pills" class="flex gap-1.5 overflow-x-auto no-scrollbar py-1 px-0.5">
          <button type="button" onclick="setKnowledgeCategoryFilter('ALL')" data-kcat="ALL" class="kcat-btn px-3 py-1.5 rounded-full btn-primary-gradient font-extrabold text-xs whitespace-nowrap transition">Tất cả</button>
          <button type="button" onclick="setKnowledgeCategoryFilter('Cơ bản')" data-kcat="Cơ bản" class="kcat-btn px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-xs whitespace-nowrap transition">🔋 Hiểu về Pin</button>
          <button type="button" onclick="setKnowledgeCategoryFilter('Chọn pin')" data-kcat="Chọn pin" class="kcat-btn px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-xs whitespace-nowrap transition">🛠️ Chọn pin theo máy</button>
          <button type="button" onclick="setKnowledgeCategoryFilter('Sạc & Bảo quản')" data-kcat="Sạc & Bảo quản" class="kcat-btn px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-xs whitespace-nowrap transition">🔌 Sạc & Bảo quản</button>
          <button type="button" onclick="setKnowledgeCategoryFilter('An toàn')" data-kcat="An toàn" class="kcat-btn px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-xs whitespace-nowrap transition">🛡️ An toàn & BMS</button>
        </div>
      </section>

      <div id="knowledge-list-container" class="space-y-3"></div>
    </div>
  </main>

  <div id="price-multi-bar" class="hidden fixed bottom-16 left-0 right-0 z-30 px-3.5 pb-2">
    <div class="max-w-lg mx-auto rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-2.5 shadow-xl flex items-center justify-between gap-2 border border-indigo-400/40">
      <div class="text-xs font-extrabold pl-1.5">
        Đã chọn <span id="price-selected-count" class="text-amber-300">0</span> cấu hình
      </div>
      <div class="flex items-center gap-1.5">
        <button
          type="button"
          onclick="clearSelectedPriceItems()"
          class="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition"
        >
          Bỏ chọn
        </button>
        <button
          type="button"
          onclick="copySelectedPriceItems()"
          class="px-3 py-1.5 rounded-xl btn-amber-gradient text-xs font-black transition"
        >
          Copy gửi Zalo
        </button>
      </div>
    </div>
  </div>

  <div id="customer-cart-bar" class="hidden fixed bottom-16 left-0 right-0 z-30 px-3.5 pb-2">
    <div class="max-w-lg mx-auto rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-2.5 shadow-xl flex items-center justify-between gap-2 border border-amber-400/50">
      <button type="button" onclick="openCustomerCartModal()" class="text-left pl-1.5 min-w-0 flex-1">
        <div class="text-[11px] font-bold text-slate-300">
          🛒 Giỏ hàng (<span id="customer-cart-count" class="text-amber-300 font-black">0</span> món)
        </div>
        <div id="customer-cart-total" class="text-sm font-black text-amber-300 truncate">0 đ</div>
      </button>
      <div class="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onclick="openCustomerCartModal()"
          class="px-3.5 py-2 rounded-xl btn-amber-gradient active:scale-95 text-xs font-black transition"
        >
          Xem giỏ & Chốt đơn
        </button>
      </div>
    </div>
  </div>

  <nav id="floating-bottom-nav" class="fixed bottom-0 left-0 right-0 z-30 px-2.5 pt-1 pb-safe">
    <div id="bottom-nav-grid" class="max-w-lg mx-auto grid grid-cols-6 gap-0.5">
      <button
        type="button"
        id="tab-home"
        onclick="switchInputMode('home')"
        class="nav-tab-btn py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 nav-tab-active font-extrabold transition"
      >
        <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span class="text-[9px] sm:text-[10px] leading-tight">Trang chủ</span>
      </button>

      <button
        type="button"
        id="tab-detailed"
        onclick="switchInputMode('detailed')"
        class="nav-tab-btn py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-slate-500 font-bold transition"
      >
        <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        <span class="text-[9px] sm:text-[10px] leading-tight">Định giá</span>
      </button>

      <button
        type="button"
        id="tab-power"
        onclick="switchInputMode('power')"
        class="nav-tab-btn py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-slate-500 font-bold transition"
      >
        <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        <span id="tab-power-label" class="text-[9px] sm:text-[10px] leading-tight">Công suất</span>
      </button>

      <button
        type="button"
        id="tab-pricelist"
        onclick="switchInputMode('pricelist')"
        class="nav-tab-btn py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-slate-500 font-bold transition"
      >
        <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
        <span class="text-[9px] sm:text-[10px] leading-tight">Pin</span>
      </button>

      <button
        type="button"
        id="tab-products"
        onclick="switchInputMode('products')"
        class="nav-tab-btn py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-slate-500 font-bold transition"
      >
        <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <span class="text-[9px] sm:text-[10px] leading-tight">Sản phẩm</span>
      </button>

      <button
        type="button"
        id="tab-knowledge"
        onclick="switchInputMode('knowledge')"
        class="nav-tab-btn py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 text-slate-500 font-bold transition"
      >
        <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        <span id="tab-knowledge-label" class="text-[9px] sm:text-[10px] leading-tight">Kiến thức</span>
      </button>
    </div>
  </nav>

  <div id="modal-presets" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[86vh] flex flex-col">
      <div class="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <div>
          <h3 id="preset-modal-title" class="text-base font-black text-slate-900">Tùy chỉnh Nút bấm nhanh</h3>
          <p id="preset-modal-subtitle" class="text-[11px] text-slate-500 font-medium">Thêm hoặc xóa các mức giá / thông số hay dùng</p>
        </div>
        <button type="button" onclick="closePresetModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div id="preset-modal-body" class="overflow-y-auto py-3 space-y-3.5 text-xs"></div>

      <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <button type="button" onclick="resetPresetsToDefault()" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">Khôi phục gốc</button>
        <button type="button" onclick="closePresetModal()" class="px-4 py-2 rounded-xl btn-primary-gradient font-extrabold text-xs">Xong</button>
      </div>
    </div>
  </div>

  <div id="modal-history" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[86vh] flex flex-col">
      <div class="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <div>
          <h3 class="text-base font-black text-slate-900">Lịch sử báo giá đã lưu</h3>
          <p class="text-[11px] text-slate-500 font-medium">Lưu tối đa 30 đơn gần nhất trên máy</p>
        </div>
        <button type="button" onclick="closeHistoryModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div id="history-list-container" class="overflow-y-auto py-3 space-y-2.5 text-xs"></div>

      <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
        <button type="button" onclick="clearAllHistory()" class="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs">Xóa tất cả</button>
        <button type="button" onclick="closeHistoryModal()" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs">Đóng</button>
      </div>
    </div>
  </div>

  <div id="modal-warranty" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] flex flex-col space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-base font-black text-slate-900">Phiếu Xác Nhận & Bảo Hành</h3>
          <p class="text-[11px] text-slate-500 font-medium">Bảo hành 6 tháng • Lưu ảnh gửi Zalo khách</p>
        </div>
        <button type="button" onclick="closeWarrantyModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Tên khách hàng</label>
          <input type="text" id="bh-customer-name" placeholder="VD: Anh Tuấn" oninput="renderWarrantyCanvas()" class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-sky-500" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Cấu hình pin</label>
          <input type="text" id="bh-pack-spec" placeholder="VD: 21V 10 Cell 4.0Ah" oninput="renderWarrantyCanvas()" class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-sky-500" />
        </div>
      </div>

      <div class="overflow-y-auto rounded-2xl border border-slate-200 bg-slate-100 p-2 flex justify-center">
        <canvas id="warranty-canvas" class="max-w-full h-auto rounded-xl shadow-sm"></canvas>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          onclick="downloadWarrantyImage()"
          class="h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 active:scale-95 text-white font-extrabold text-xs flex items-center justify-center gap-1 transition"
        >
          <span>Lưu ảnh phiếu</span>
        </button>
        <button
          type="button"
          onclick="shareWarrantyImage()"
          class="h-10 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center justify-center gap-1 transition"
        >
          <span>Gửi qua Zalo</span>
        </button>
      </div>
    </div>
  </div>

  <div id="modal-price-edit" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] overflow-y-auto space-y-3">
      <div class="flex items-center justify-between">
        <h3 id="price-modal-title" class="text-base font-black text-slate-900">Thêm cấu hình Pin</h3>
        <button type="button" onclick="closePriceEditModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <input type="hidden" id="edit-price-id" />

      <div class="grid grid-cols-2 gap-2 text-xs">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Hệ điện áp</label>
          <select id="edit-price-group" onchange="updatePriceModalCellSuggestions()" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900">
            <option value="21V">21V (5S)</option>
            <option value="16.8V">16.8V (4S)</option>
            <option value="12.6V">12.6V (3S)</option>
            <option value="KHAC">Khác</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Phân khúc</label>
          <select id="edit-price-tier" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900">
            <option value="Standard">Standard</option>
            <option value="Plus">Plus</option>
            <option value="Premium">Premium</option>
          </select>
        </div>
      </div>

      <div class="space-y-1.5 text-xs">
        <label class="block text-[11px] font-bold text-slate-500">Số lượng Cell (VD: 5 Cell, 10 Cell, 15 Cell)</label>
        <div id="price-modal-cell-suggestions" class="flex flex-wrap gap-1.5"></div>
        <input type="text" id="edit-price-cells" placeholder="VD: 10 Cell" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Dung lượng (Ah)</label>
          <input type="text" id="edit-price-capacity" placeholder="VD: 4.0Ah" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Dòng xả (A)</label>
          <input type="text" id="edit-price-discharge" placeholder="VD: 40A" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
        </div>
      </div>

      <div class="text-xs">
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Loại Cell / Ghi chú ngắn</label>
        <input type="text" id="edit-price-note" placeholder="VD: Cell Highstar xả cao, mạch 45A" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
      </div>

      <div class="text-xs space-y-1.5">
        <label class="block text-[11px] font-bold text-slate-500">Nhãn trạng thái (không bắt buộc)</label>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="setPriceStatusTag('')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-[11px]">Không gắn</button>
          <button type="button" onclick="setPriceStatusTag('Bán chạy')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-[11px]">Bán chạy</button>
          <button type="button" onclick="setPriceStatusTag('Hàng sẵn')" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold text-[11px]">Hàng sẵn</button>
          <button type="button" onclick="setPriceStatusTag('Đặt đóng')" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-extrabold text-[11px]">Đặt đóng</button>
        </div>
        <input type="text" id="edit-price-status" placeholder="VD: Bán chạy, Hàng sẵn..." class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 text-xs" />
      </div>

      <div class="text-xs">
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Giá bán niêm yết (đ)</label>
        <input type="number" inputmode="numeric" id="edit-price-amount" placeholder="VD: 350000" class="w-full h-11 px-3 rounded-xl bg-slate-50 border border-slate-200 font-black text-base text-sky-700" />
      </div>

      <div class="grid grid-cols-2 gap-2 pt-1">
        <button type="button" onclick="closePriceEditModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Hủy</button>
        <button type="button" onclick="savePriceItem()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Lưu cấu hình</button>
      </div>
    </div>
  </div>

  <div id="modal-store-edit" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] overflow-y-auto space-y-3 text-xs">
      <div class="flex items-center justify-between">
        <h3 id="store-edit-modal-title" class="text-base font-black text-slate-900">Thông tin Cửa hàng & Mã QR</h3>
        <button type="button" onclick="closeStoreEditModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div id="store-info-fields-group" class="space-y-2.5">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Tên cửa hàng</label>
          <input type="text" id="edit-store-name" placeholder="NTT Store" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Link logo tùy chỉnh (để trống sẽ dùng logo mặc định)</label>
          <input type="text" id="edit-store-logo" placeholder="https://..." class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Khẩu hiệu / Mô tả ngắn</label>
          <input type="text" id="edit-store-tagline" placeholder="Chuyên đóng pin máy công cụ..." class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-bold text-slate-500 mb-1">Hotline / Zalo</label>
            <input type="text" id="edit-store-phone" placeholder="0900.000.000" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-500 mb-1">Giờ làm việc</label>
            <input type="text" id="edit-store-hours" placeholder="08:00 – 21:00" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
          </div>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Địa chỉ cửa hàng</label>
          <input type="text" id="edit-store-address" placeholder="TP. Hồ Chí Minh • Ship toàn quốc" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
        </div>
      </div>

      <div id="store-qr-fields-group" class="space-y-2.5">
        <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-extrabold text-slate-800">QR Zalo Shop</span>
            <span id="status-qr-zalo" class="text-[10px] font-bold text-slate-500">Tự tạo theo SĐT / Link</span>
          </div>
          <input type="text" id="edit-store-zalo" placeholder="Link Zalo (VD: https://zalo.me/0900000000)" class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-[11px]" />
          <div class="flex items-center gap-2">
            <label class="flex-1 h-8 px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-extrabold text-[11px] flex items-center justify-center cursor-pointer transition">
              <span>Tải ảnh QR Zalo</span>
              <input type="file" accept="image/*" onchange="handleQrImageUpload('zalo', this)" class="hidden" />
            </label>
            <button type="button" onclick="clearUploadedQr('zalo')" class="h-8 px-2.5 rounded-lg bg-rose-50 text-rose-600 font-bold text-[11px]">Bỏ ảnh</button>
          </div>
        </div>

        <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-extrabold text-slate-800">QR Ngân hàng thanh toán</span>
            <span id="status-qr-bank" class="text-[10px] font-bold text-slate-500">Chưa tải ảnh QR</span>
          </div>
          <input type="text" id="edit-store-bank" placeholder="VD: MB Bank - 0900000000 - NTT STORE" class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-[11px]" />
          <div class="flex items-center gap-2">
            <label class="flex-1 h-8 px-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-extrabold text-[11px] flex items-center justify-center cursor-pointer transition">
              <span>Tải ảnh QR Ngân hàng</span>
              <input type="file" accept="image/*" onchange="handleQrImageUpload('bank', this)" class="hidden" />
            </label>
            <button type="button" onclick="clearUploadedQr('bank')" class="h-8 px-2.5 rounded-lg bg-rose-50 text-rose-600 font-bold text-[11px]">Bỏ ảnh</button>
          </div>
        </div>

        <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="flex items-center justify-between gap-1 flex-wrap">
            <span class="text-[11px] font-extrabold text-slate-800">Kênh QR thêm</span>
            <div class="flex items-center gap-1">
              <button type="button" onclick="addCustomQrItem('shopee')" class="px-2 py-1 rounded-lg bg-white border border-slate-200 font-bold text-[10px] text-slate-700">+ Shopee</button>
              <button type="button" onclick="addCustomQrItem('tiktok')" class="px-2 py-1 rounded-lg bg-white border border-slate-200 font-bold text-[10px] text-slate-700">+ TikTok</button>
              <button type="button" onclick="addCustomQrItem('other')" class="px-2 py-1 rounded-lg bg-sky-600 text-white font-extrabold text-[10px]">+ Kênh khác</button>
            </div>
          </div>
          <div id="custom-qr-edit-list" class="space-y-2"></div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 pt-1">
        <button type="button" onclick="closeStoreEditModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Hủy</button>
        <button type="button" onclick="saveStoreInfo()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Lưu thông tin</button>
      </div>
    </div>
  </div>

  <div id="modal-qr-zoom" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4">
    <div class="bg-white w-full max-w-[350px] rounded-3xl p-5 shadow-2xl text-center space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black uppercase tracking-wider text-sky-700">NTT Store QR</span>
        <button type="button" onclick="closeQrZoomModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <h3 id="qr-zoom-title" class="text-base font-extrabold text-slate-900">Mã QR</h3>

      <div class="mx-auto w-56 h-56 rounded-2xl bg-white p-3 border-2 border-slate-200 shadow-inner flex items-center justify-center">
        <canvas id="qr-zoom-canvas" class="w-full h-full block"></canvas>
      </div>

      <p id="qr-zoom-desc" class="text-xs font-bold text-slate-600 break-all px-2"></p>

      <div class="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onclick="downloadZoomQrImage()"
          class="h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 active:scale-95 text-white font-extrabold text-xs flex items-center justify-center gap-1 transition"
        >
          <span>Lưu ảnh QR</span>
        </button>
        <button
          type="button"
          onclick="copyZoomQrText()"
          class="h-10 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center justify-center gap-1 transition"
        >
          <span>Copy link</span>
        </button>
      </div>
    </div>
  </div>

  <div id="modal-install-guide" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4">
    <div class="bg-white w-full max-w-[360px] rounded-3xl p-5 shadow-2xl space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black uppercase tracking-wider text-sky-700">Cài đặt App NTT Store</span>
        <button type="button" onclick="closeInstallGuideModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <h3 class="text-base font-extrabold text-slate-900">Lưu App ra màn hình chính</h3>
      <div class="space-y-2 text-xs text-slate-600 font-medium leading-relaxed">
        <div id="install-guide-auto-alert" class="hidden p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 font-semibold"></div>
        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
          <div class="font-extrabold text-slate-900 mb-0.5">1. Nếu đang mở bằng Zalo / Facebook / Messenger:</div>
          <div>Bấm dấu <strong>3 chấm (⋮)</strong> hoặc <strong>biểu tượng trình duyệt</strong> → chọn <strong>Mở bằng trình duyệt</strong> (Safari hoặc Chrome). Trình duyệt trong app chat thường chặn cài app.</div>
        </div>
        <div class="p-2.5 rounded-xl bg-sky-50/70 border border-sky-200">
          <div class="font-extrabold text-sky-950 mb-0.5">2. Cách thêm ra màn hình chính:</div>
          <div>• <strong>Android (Chrome):</strong> Bấm dấu <strong>3 chấm (⋮)</strong> góc trên → chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào Màn hình chính</strong>.</div>
          <div class="mt-0.5">• <strong>iPhone / iPad (Safari):</strong> Bấm nút <strong>Chia sẻ</strong> (ô vuông có mũi tên lên) → cuộn xuống chọn <strong>Thêm vào MH chính</strong>.</div>
        </div>
        <div class="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-900">
          <strong>Lưu ý link:</strong> Để cài app ổn định trên điện thoại người khác, hãy mở link qua giao thức <strong>https://</strong> (ví dụ GitHub Pages, Vercel, Netlify, Cloudflare...).
        </div>
      </div>

      <button type="button" onclick="closeInstallGuideModal()" class="w-full h-10 rounded-xl btn-primary-gradient font-extrabold text-xs transition">Đã hiểu</button>
    </div>
  </div>

  <div id="modal-product-edit" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] overflow-y-auto space-y-3 text-xs">
      <div class="flex items-center justify-between">
        <h3 id="product-modal-title" class="text-base font-black text-slate-900">Thêm sản phẩm</h3>
        <button type="button" onclick="closeProductModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <input type="hidden" id="edit-product-id" />

      <div>
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Tên sản phẩm</label>
        <input type="text" id="edit-product-name" placeholder="VD: Sạc pin 21V 2A, Vỏ pin Makita 5 cell..." class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
      </div>

      <div>
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Giá bán (đ)</label>
        <input type="number" inputmode="numeric" id="edit-product-price" placeholder="VD: 120000" class="w-full h-11 px-3 rounded-xl bg-slate-50 border border-slate-200 font-black text-base text-sky-700" />
      </div>

      <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-extrabold text-slate-800">Ảnh sản phẩm</span>
          <button type="button" onclick="clearProductImage()" class="text-[11px] font-bold text-rose-600 hover:text-rose-700">Xóa ảnh</button>
        </div>

        <div class="flex items-center gap-2.5">
          <div class="w-20 h-20 rounded-xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
            <img id="edit-product-img-preview" src="" alt="" class="hidden w-full h-full object-cover" />
            <span id="edit-product-img-empty" class="text-[10px] font-bold text-slate-400 text-center px-1">Chưa có ảnh</span>
          </div>
          <div class="flex-1 space-y-1.5">
            <label class="w-full h-9 px-3 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition">
              <span>Chọn ảnh từ máy</span>
              <input type="file" id="upload-product-img" accept="image/*" onchange="handleProductImageUpload(this)" class="hidden" />
            </label>
            <input
              type="text"
              id="edit-product-img-url"
              placeholder="Hoặc dán link ảnh (https://...)"
              oninput="onProductImgUrlInput(this.value)"
              class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-[11px]"
            />
          </div>
        </div>
      </div>

      <div>
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Mô tả / Ghi chú ngắn (không bắt buộc)</label>
        <input type="text" id="edit-product-note" placeholder="VD: Hàng mới, giao nhanh toàn quốc" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
      </div>

      <div class="space-y-1.5">
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Nhãn trạng thái (không bắt buộc)</label>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="setProductStatusTag('')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-[11px]">Không gắn</button>
          <button type="button" onclick="setProductStatusTag('Bán chạy')" class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-[11px]">Bán chạy</button>
          <button type="button" onclick="setProductStatusTag('Hàng sẵn')" class="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold text-[11px]">Hàng sẵn</button>
          <button type="button" onclick="setProductStatusTag('Mới về')" class="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 font-extrabold text-[11px]">Mới về</button>
        </div>
        <input type="text" id="edit-product-status" placeholder="VD: Hàng sẵn, Bán chạy..." class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 text-xs" />
      </div>

      <div class="grid grid-cols-2 gap-2 pt-1">
        <button type="button" onclick="closeProductModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Hủy</button>
        <button type="button" onclick="saveProductItem()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Lưu sản phẩm</button>
      </div>
    </div>
  </div>

  <div id="modal-order-preview" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl space-y-3">
      <div class="flex items-center justify-between">
        <div>
          <h3 id="order-preview-title" class="text-base font-black text-slate-900">Nội dung đã sao chép</h3>
          <p id="order-preview-sub" class="text-[11px] font-medium text-emerald-600">Đã lưu vào bộ nhớ tạm — dán ngay vào Zalo</p>
        </div>
        <button type="button" onclick="closeOrderPreviewModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <textarea
        id="order-preview-text"
        rows="7"
        readonly
        class="w-full p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 leading-relaxed focus:outline-none"
      ></textarea>

      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          onclick="recopyOrderPreviewText()"
          class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-extrabold text-xs flex items-center justify-center gap-1 transition"
        >
          <span>Copy lại</span>
        </button>
        <button
          type="button"
          onclick="openZaloChatFromPreview()"
          class="h-10 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center justify-center gap-1 transition"
        >
          <span>Mở Zalo gửi</span>
        </button>
      </div>
    </div>
  </div>

  <div id="modal-security-pass" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4">
    <div class="bg-white w-full max-w-[350px] rounded-3xl p-5 shadow-2xl space-y-3 text-xs">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black uppercase tracking-wider text-indigo-700">Bảo vệ chỉnh sửa</span>
        <button type="button" onclick="closeSecurityPassModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <h3 id="security-pass-title" class="text-base font-extrabold text-slate-900">Đặt mật khẩu khóa</h3>
      <p id="security-pass-desc" class="text-[11px] text-slate-500 font-medium leading-relaxed"></p>

      <div id="security-old-pass-wrap" class="hidden">
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Mật khẩu hiện tại</label>
        <input
          type="password"
          id="security-old-pass-input"
          placeholder="Nhập mật khẩu cũ"
          class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div>
        <label id="security-main-pass-label" class="block text-[11px] font-bold text-slate-500 mb-1">Mật khẩu (tối thiểu 3 ký tự)</label>
        <input
          type="password"
          id="security-main-pass-input"
          placeholder="Nhập mật khẩu..."
          onkeydown="if (event.key === 'Enter') submitSecurityPassModal();"
          class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div id="security-confirm-pass-wrap" class="hidden">
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Nhập lại mật khẩu mới</label>
        <input
          type="password"
          id="security-confirm-pass-input"
          placeholder="Nhập lại để xác nhận"
          onkeydown="if (event.key === 'Enter') submitSecurityPassModal();"
          class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div class="grid grid-cols-2 gap-2 pt-1">
        <button type="button" onclick="closeSecurityPassModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Hủy</button>
        <button type="button" id="security-pass-submit-btn" onclick="submitSecurityPassModal()" class="h-10 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-extrabold text-xs">Xác nhận</button>
      </div>
    </div>
  </div>

  <div id="modal-customer-cart" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] flex flex-col space-y-3 text-xs">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 class="text-base font-black text-slate-900">🛒 Giỏ hàng & Chốt đơn</h3>
          <p class="text-[11px] text-slate-500 font-medium">Gộp chung Pin & Phụ kiện, tự tính tổng tiền gửi Zalo</p>
        </div>
        <button type="button" onclick="closeCustomerCartModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div class="overflow-y-auto space-y-3 pr-0.5">
        <div id="customer-cart-items-list" class="space-y-2"></div>

        <div id="customer-cart-upsell-box" class="hidden p-2.5 rounded-2xl bg-sky-50/90 border border-sky-200 space-y-1.5">
          <div class="text-[11px] font-extrabold text-sky-900">💡 Gợi ý phụ kiện & sạc mua kèm:</div>
          <div id="customer-cart-upsell-list" class="space-y-1.5"></div>
        </div>

        <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="text-[11px] font-extrabold text-slate-800">Thông tin nhận hàng & Ghi chú (không bắt buộc):</div>
          <div class="grid grid-cols-2 gap-1.5">
            <input
              type="text"
              id="cust-order-name"
              placeholder="Tên của bạn (VD: Anh Nam)"
              class="h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-[11px]"
            />
            <input
              type="tel"
              id="cust-order-phone"
              placeholder="SĐT nhận hàng"
              class="h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-[11px]"
            />
          </div>
          <input
            type="text"
            id="cust-order-address"
            placeholder="Địa chỉ nhận hàng (Số nhà, đường, phường/xã, tỉnh/TP...)"
            class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-[11px]"
          />
          <div class="flex gap-1 overflow-x-auto no-scrollbar">
            <button type="button" onclick="appendOrderNoteChip('Giao giờ hành chính')" class="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-extrabold text-slate-700 whitespace-nowrap">+ Giao giờ HC</button>
            <button type="button" onclick="appendOrderNoteChip('Gọi trước khi giao')" class="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-extrabold text-slate-700 whitespace-nowrap">+ Gọi trước khi giao</button>
          </div>
          <input
            type="text"
            id="cust-order-note"
            placeholder="Ghi chú hoặc yêu cầu riêng..."
            class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-[11px]"
          />
        </div>
      </div>

      <div class="pt-2 border-t border-slate-100 space-y-2">
        <div class="flex items-center justify-between px-1">
          <span class="text-xs font-extrabold text-slate-600">Tổng tạm tính:</span>
          <span id="customer-cart-modal-total" class="text-lg font-black text-indigo-700">0 đ</span>
        </div>

        <div class="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onclick="clearCustomerCart()"
            class="h-10 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-extrabold text-xs transition"
          >
            Xóa giỏ
          </button>
          <button
            type="button"
            onclick="submitCustomerCartOrder(false)"
            class="h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs transition"
          >
            Copy đơn
          </button>
          <button
            type="button"
            onclick="submitCustomerCartOrder(true)"
            class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs transition"
          >
            Gửi Zalo
          </button>
        </div>
      </div>
    </div>
  </div>

  <div id="modal-product-zoom" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
    <div class="bg-white w-full max-w-sm rounded-3xl p-4 shadow-2xl space-y-3 text-xs">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black uppercase tracking-wider text-sky-700">Chi tiết sản phẩm</span>
        <button type="button" onclick="closeProductZoomModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div class="w-full aspect-square rounded-2xl bg-slate-100 overflow-hidden border border-slate-200 flex items-center justify-center">
        <img id="product-zoom-img" src="" alt="" class="w-full h-full object-contain" />
      </div>

      <div class="space-y-1">
        <h3 id="product-zoom-name" class="text-sm font-black text-slate-900"></h3>
        <div id="product-zoom-price" class="text-base font-black text-sky-700"></div>
        <p id="product-zoom-note" class="text-xs text-slate-600 font-medium"></p>
      </div>

      <button
        type="button"
        id="product-zoom-add-btn"
        class="w-full h-10 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs transition"
      >
        + Thêm vào giỏ hàng
      </button>
    </div>
  </div>

  <div id="modal-faq-edit" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] flex flex-col space-y-3 text-xs">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 class="text-base font-black text-slate-900">Soạn Cam kết & Câu hỏi</h3>
          <p class="text-[11px] text-slate-500 font-medium">Tự viết tiêu đề, câu hỏi và câu trả lời hiển thị cho khách</p>
        </div>
        <button type="button" onclick="closeFaqEditModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div class="overflow-y-auto space-y-3 pr-0.5">
        <div class="grid grid-cols-3 gap-2">
          <div class="col-span-2">
            <label class="block text-[11px] font-bold text-slate-500 mb-1">Tiêu đề khung</label>
            <input
              type="text"
              id="edit-faq-section-title"
              placeholder="VD: Cam kết & Câu hỏi thường gặp"
              class="w-full h-9 px-2.5 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900 text-xs"
            />
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-500 mb-1">Nhãn góc phải</label>
            <input
              type="text"
              id="edit-faq-section-badge"
              placeholder="VD: Uy tín 100%"
              class="w-full h-9 px-2.5 rounded-xl bg-slate-50 border border-slate-200 font-bold text-emerald-700 text-xs"
            />
          </div>
        </div>

        <div class="flex items-center justify-between pt-1">
          <span class="text-[11px] font-extrabold text-slate-700">Danh sách mục / câu hỏi (<span id="draft-faq-count">0</span>)</span>
          <button
            type="button"
            onclick="addDraftFaqItem()"
            class="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-[11px]"
          >
            + Thêm câu hỏi
          </button>
        </div>

        <div id="draft-faq-edit-list" class="space-y-2.5"></div>
      </div>

      <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeFaqEditModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Hủy</button>
        <button type="button" onclick="saveFaqItems()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Lưu nội dung</button>
      </div>
    </div>
  </div>

  <div id="toast-banner" class="fixed top-14 left-1/2 -translate-x-1/2 z-50 pointer-events-none opacity-0 transition-all duration-200">
    <div id="toast-message" class="px-4 py-2 rounded-full bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white text-xs font-extrabold shadow-lg border border-sky-400/30 whitespace-nowrap"></div>
  </div>

  <button
    type="button"
    id="btn-ai-chat-fab"
    onclick="toggleAiChatModal(true)"
    class="hidden fixed bottom-20 right-3.5 z-30 h-11 px-3.5 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:brightness-105 active:scale-95 text-white font-extrabold text-xs shadow-xl shadow-indigo-900/30 border border-white/25 flex items-center gap-1.5 transition"
    title="Trợ lý AI tư vấn chọn pin"
  >
    <span class="text-base leading-none">🤖</span>
    <span>Hỏi AI tư vấn</span>
  </button>

  <div id="modal-ai-chat" class="fixed inset-0 z-50 hidden items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-xs p-0 sm:p-4">
    <div class="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl h-[82vh] sm:h-[78vh] flex flex-col overflow-hidden text-xs">
      <div class="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-9 h-9 rounded-2xl bg-sky-500/25 border border-sky-400/40 flex items-center justify-center text-lg shrink-0">🤖</div>
          <div class="min-w-0">
            <div class="text-sm font-black tracking-tight truncate">Trợ lý AI • <span id="ai-chat-store-name">NTT Store</span></div>
            <div class="text-[10px] font-semibold text-emerald-300 flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
              <span id="ai-chat-mode-badge">Tự động đọc bảng giá & thông tin shop</span>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onclick="resetAiChatHistory()"
            class="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-bold text-slate-200"
            title="Làm mới cuộc trò chuyện"
          >
            Làm mới
          </button>
          <button
            type="button"
            onclick="toggleAiChatModal(false)"
            class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white font-extrabold text-base flex items-center justify-center"
          >
            ×
          </button>
        </div>
      </div>

      <div id="ai-chat-messages" class="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50"></div>

      <div class="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        <button type="button" onclick="sendQuickAiQuestion('Pin cho máy khoan bulong / khoan tường')" class="px-2.5 py-1 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-extrabold text-[11px] whitespace-nowrap">🧱 Pin khoan / bulong</button>
        <button type="button" onclick="sendQuickAiQuestion('Pin cho máy mài góc / cắt sắt')" class="px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-extrabold text-[11px] whitespace-nowrap">⚙️ Pin máy mài / cắt</button>
        <button type="button" onclick="sendQuickAiQuestion('Bảng giá pin 21V hiện có')" class="px-2.5 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-extrabold text-[11px] whitespace-nowrap">⚡ Giá pin 21V</button>
        <button type="button" onclick="sendQuickAiQuestion('Chế độ bảo hành & thời gian giao hàng')" class="px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-extrabold text-[11px] whitespace-nowrap">🛡️ Bảo hành & Giao hàng</button>
        <button type="button" onclick="sendQuickAiQuestion('Có bán sạc hay vỏ mạch không?')" class="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-[11px] whitespace-nowrap">🔌 Sạc & Phụ kiện</button>
      </div>

      <form onsubmit="handleAiChatSubmit(event)" class="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0 pb-safe">
        <input
          type="text"
          id="ai-chat-input"
          placeholder="Hỏi về loại máy, giá pin, dung lượng, bảo hành..."
          autocomplete="off"
          class="flex-1 h-10 px-3.5 rounded-xl bg-slate-100 border border-slate-200 focus:border-sky-500 focus:bg-white focus:outline-none text-xs font-bold text-slate-900"
        />
        <button
          type="submit"
          id="ai-chat-submit-btn"
          class="h-10 px-4 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs shrink-0 transition"
        >
          Gửi
        </button>
      </form>
    </div>
  </div>

  <div id="modal-ai-config" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] overflow-y-auto space-y-3 text-xs">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 class="text-base font-black text-slate-900">🤖 Cấu hình Gemini AI</h3>
          <p class="text-[11px] text-slate-500 font-medium">Trả lời câu hỏi khó như nhân viên tư vấn thật (có tự dự phòng)</p>
        </div>
        <button type="button" onclick="closeAiConfigModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div class="p-3 rounded-2xl bg-sky-50/80 border border-sky-200 text-[11px] text-slate-700 space-y-1 leading-relaxed">
        <div class="font-extrabold text-sky-950">Cách lấy Key miễn phí trong 30 giây:</div>
        <div>1. Truy cập <strong>aistudio.google.com</strong> → bấm <strong>Get API key</strong> → <strong>Create API key</strong>.</div>
        <div>2. Dán key vào ô dưới đây (hoặc dán link Proxy Worker nếu bạn tự tạo proxy). Khi để trống, app tự chạy bộ não tại chỗ miễn phí 100%.</div>
      </div>

      <div class="space-y-2.5">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Gemini API Key (bắt đầu bằng AIza...)</label>
          <input
            type="password"
            id="edit-gemini-api-key"
            placeholder="AIzaSy..."
            class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Link Proxy AI (tùy chọn — dùng nếu bạn tạo Cloudflare Worker)</label>
          <input
            type="text"
            id="edit-gemini-proxy-url"
            placeholder="https://your-worker.workers.dev"
            class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Ghi chú thêm cho AI (VD: Nhận đóng pin theo vỏ máy khách gửi...)</label>
          <textarea
            rows="2"
            id="edit-gemini-custom-prompt"
            placeholder="Nhập quy tắc tư vấn riêng của shop nếu cần..."
            class="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-900 focus:outline-none focus:border-sky-500"
          ></textarea>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 pt-1">
        <button type="button" onclick="clearAiConfig()" class="h-10 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-extrabold text-xs">Xóa Key</button>
        <button type="button" onclick="closeAiConfigModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Đóng</button>
        <button type="button" onclick="saveAiConfig()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Lưu cấu hình</button>
      </div>
    </div>
  </div>

  <div id="modal-compare-pins" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] overflow-y-auto space-y-3 text-xs">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 class="text-base font-black text-slate-900">⚖️ So sánh 2 gói Pin</h3>
          <p class="text-[11px] text-slate-500 font-medium">Đối chiếu trực quan dung lượng, dòng xả & hiệu suất</p>
        </div>
        <button type="button" onclick="closeComparePinsModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div id="compare-pins-body" class="space-y-3"></div>

      <div class="grid grid-cols-2 gap-2 pt-1">
        <button type="button" onclick="clearComparePinSelection(); closeComparePinsModal();" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Bỏ chọn so sánh</button>
        <button type="button" onclick="closeComparePinsModal()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Đóng</button>
      </div>
    </div>
  </div>

  <div id="modal-knowledge-edit" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] overflow-y-auto space-y-3 text-xs">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 id="knowledge-modal-title" class="text-base font-black text-slate-900">Thêm bài Kiến thức</h3>
          <p class="text-[11px] text-slate-500 font-medium">Chia sẻ mẹo dùng pin, chọn cell bền khỏe cho khách</p>
        </div>
        <button type="button" onclick="closeKnowledgeEditModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <input type="hidden" id="edit-knowledge-id" />

      <div class="grid grid-cols-3 gap-2">
        <div>
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Biểu tượng</label>
          <input type="text" id="edit-knowledge-icon" placeholder="VD: 🔋" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-center text-base text-slate-900" />
        </div>
        <div class="col-span-2">
          <label class="block text-[11px] font-bold text-slate-500 mb-1">Chủ đề / Danh mục</label>
          <select id="edit-knowledge-category" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900">
            <option value="Cơ bản">Hiểu về Pin</option>
            <option value="Chọn pin">Chọn pin theo máy</option>
            <option value="Sạc & Bảo quản">Sạc & Bảo quản</option>
            <option value="An toàn">An toàn & BMS</option>
          </select>
        </div>
      </div>

      <div>
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Tiêu đề bài viết</label>
        <input type="text" id="edit-knowledge-title" placeholder="VD: Dung lượng (Ah) và Dòng xả (A) khác nhau thế nào?" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900" />
      </div>

      <div>
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Tóm tắt ngắn (1 dòng)</label>
        <input type="text" id="edit-knowledge-summary" placeholder="VD: Hiểu đúng 2 thông số quan trọng nhất khi mua pin máy công cụ" class="w-full h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900" />
      </div>

      <div>
        <label class="block text-[11px] font-bold text-slate-500 mb-1">Nội dung chi tiết</label>
        <textarea
          rows="5"
          id="edit-knowledge-content"
          placeholder="Nhập nội dung giải thích chi tiết dễ hiểu cho khách..."
          class="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-900 leading-relaxed focus:outline-none focus:border-sky-500"
        ></textarea>
      </div>

      <div class="grid grid-cols-2 gap-2 pt-1">
        <button type="button" onclick="closeKnowledgeEditModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Hủy</button>
        <button type="button" onclick="saveKnowledgeItem()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Lưu bài viết</button>
      </div>
    </div>
  </div>

  <div id="modal-customer-login" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
    <div class="bg-white w-full max-w-[380px] rounded-3xl p-5 shadow-2xl space-y-3.5 text-xs">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-black text-slate-900">Xác thực số điện thoại</h3>
        <button type="button" onclick="closeCustomerLoginModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div>
        <p id="customer-login-reason" class="text-[11px] text-slate-500 font-medium leading-relaxed">
          Chỉ khách đã đặt mua hàng tại shop mới có quyền mở khóa đầy đủ các tính năng kỹ thuật & Trợ lý AI.
        </p>
      </div>

      <div id="customer-logged-in-panel" class="hidden space-y-3">
        <div class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1.5">
          <div class="text-xs font-black text-emerald-900">✓ Đã xác thực thành công</div>
          <div class="text-[11px] font-bold text-emerald-800">Số điện thoại: <span id="logged-in-phone-display" class="font-black"></span></div>
          <div id="logged-in-countdown-display" class="inline-block px-2.5 py-1 rounded-lg bg-emerald-100 border border-emerald-300 text-[11px] font-black text-emerald-900">⏳ Thời hạn VIP: --</div>
          <div class="text-[10px] font-medium text-emerald-700">Bạn đã mở khóa toàn bộ tính năng & Trợ lý AI.</div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            onclick="logoutCustomerSession()"
            class="h-10 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-extrabold text-xs transition"
          >
            Đăng xuất
          </button>
          <button
            type="button"
            onclick="closeCustomerLoginModal()"
            class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs transition"
          >
            Tiếp tục dùng App
          </button>
        </div>
      </div>

      <div id="customer-login-form-panel" class="space-y-3">
        <div class="space-y-1.5">
          <label for="cust-login-phone" class="block text-[11px] font-extrabold text-slate-700">1. Số điện thoại đã đặt hàng</label>
          <div class="flex items-center gap-1.5">
            <input
              type="tel"
              inputmode="tel"
              id="cust-login-phone"
              placeholder="VD: 0901234567"
              class="flex-1 h-10 px-3 rounded-xl bg-slate-50 border border-slate-200 font-extrabold text-slate-900 focus:outline-none focus:border-sky-500"
            />
            <button
              type="button"
              id="btn-send-customer-otp"
              onclick="requestCustomerVerificationCode()"
              class="h-10 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-extrabold text-[11px] whitespace-nowrap transition"
            >
              Gửi mã xác minh
            </button>
          </div>
          <div id="customer-otp-helper-note" class="hidden p-2 rounded-xl bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-900 leading-relaxed"></div>
        </div>

        <div class="space-y-1.5">
          <label for="cust-login-otp" class="block text-[11px] font-extrabold text-slate-700">2. Nhập mã xác minh (6 số)</label>
          <input
            type="text"
            inputmode="numeric"
            maxlength="6"
            id="cust-login-otp"
            placeholder="Nhập 6 số xác minh..."
            onkeydown="if (event.key === 'Enter') verifyCustomerLoginOtp();"
            class="w-full h-11 px-3 rounded-xl bg-slate-50 border border-slate-200 font-black text-center tracking-[0.25em] text-base text-sky-800 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[10px] text-slate-600 font-medium leading-relaxed">
          • Nếu chưa đăng nhập, bạn vẫn xem thoải mái <strong>Trang chủ</strong>, <strong>Bảng giá Pin</strong> và <strong>Sản phẩm</strong>.<br/>
          • Mỗi mã xác minh chỉ có hiệu lực <strong>1 lần duy nhất</strong> cho 1 thiết bị. Đổi máy khác vui lòng nhắn Zalo Shop để nhận mã mới.
        </div>

        <div class="grid grid-cols-2 gap-2 pt-0.5">
          <button
            type="button"
            onclick="openStoreZaloChat()"
            class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs transition"
          >
            Nhắn Zalo nhận mã
          </button>
          <button
            type="button"
            onclick="verifyCustomerLoginOtp()"
            class="h-10 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs transition"
          >
            Xác nhận vào App
          </button>
        </div>
      </div>
    </div>
  </div>

  <div id="modal-vip-customers" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/80 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] flex flex-col space-y-3 text-xs">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 class="text-base font-black text-slate-900">👥 Quản lý Khách hàng VIP</h3>
          <p class="text-[11px] text-slate-500 font-medium">Chỉ SĐT trong danh sách & còn hạn VIP mới đăng nhập được</p>
        </div>
        <button type="button" onclick="closeVipCustomersModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div class="p-3 rounded-2xl bg-sky-50/80 border border-sky-200/90 space-y-2">
        <div class="text-[11px] font-black text-sky-950">+ Cấp quyền tài khoản VIP (Mã dùng 1 lần):</div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label for="vip-input-name" class="block text-[10px] font-bold text-slate-600 mb-1">Họ tên khách hàng</label>
            <input
              type="text"
              id="vip-input-name"
              placeholder="VD: Anh Tuấn (Makita)"
              class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-bold text-slate-900 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label for="vip-input-phone" class="block text-[10px] font-bold text-slate-600 mb-1">Số điện thoại (*)</label>
            <input
              type="tel"
              inputmode="tel"
              id="vip-input-phone"
              placeholder="VD: 0901234567"
              onkeydown="if (event.key === 'Enter') addApprovedVipCustomer();"
              class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-extrabold text-slate-900 text-xs focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>
        <div>
          <label for="vip-input-duration" class="block text-[10px] font-bold text-slate-600 mb-1">⏳ Thời hạn sử dụng VIP</label>
          <select
            id="vip-input-duration"
            class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-extrabold text-slate-900 text-xs focus:outline-none focus:border-sky-500"
          >
            <option value="180" selected>6 tháng (180 ngày) — Mặc định theo bảo hành</option>
            <option value="30">1 tháng (30 ngày)</option>
            <option value="90">3 tháng (90 ngày)</option>
            <option value="365">12 tháng (365 ngày)</option>
            <option value="0">Vĩnh viễn (Không giới hạn)</option>
          </select>
        </div>
        <button
          type="button"
          onclick="addApprovedVipCustomer()"
          class="w-full h-9 rounded-xl btn-primary-gradient active:scale-95 font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
        >
          <span>✓ Lưu khách & Tạo mã xác minh 6 số</span>
        </button>
      </div>

      <div class="relative">
        <input
          type="search"
          id="vip-search-input"
          placeholder="Tìm theo họ tên hoặc số điện thoại khách..."
          oninput="renderVipCustomersList()"
          class="w-full h-9 px-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 text-xs focus:outline-none focus:border-sky-500"
        />
      </div>

      <div id="vip-customers-list" class="flex-1 overflow-y-auto space-y-2 pr-0.5 min-h-[140px]"></div>

      <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        <span class="text-[11px] font-bold text-slate-500">Tổng cộng: <strong id="vip-modal-total-count" class="text-slate-900">0</strong> khách VIP</span>
        <button type="button" onclick="closeVipCustomersModal()" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-extrabold text-xs">Đóng</button>
      </div>
    </div>
  </div>

  <div id="modal-profit-rules" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/80 backdrop-blur-xs p-3.5">
    <div class="bg-white w-full max-w-md rounded-3xl p-4 shadow-2xl max-h-[90vh] flex flex-col space-y-3 text-xs">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h3 class="text-base font-black text-slate-900">📐 Quy luật tính % lợi nhuận</h3>
          <p class="text-[11px] text-slate-500 font-medium">Áp dụng chuẩn theo Giá 1 Cell & số hàng song song (P) của mọi hệ áp</p>
        </div>
        <button type="button" onclick="closeProfitRulesModal()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-base flex items-center justify-center">×</button>
      </div>

      <div class="overflow-y-auto space-y-3 pr-0.5">
        <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-black text-slate-900 text-[11px]">1. Mốc % gốc theo Giá 1 Cell (ở mức 1P)</span>
            <button type="button" onclick="addDraftProfitTier()" class="px-2 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-[10px]">+ Thêm mốc</button>
          </div>
          <p class="text-[10px] text-slate-500 font-medium">Hệ thống tự xét từ mức giá thấp lên cao; mức cuối cùng áp dụng cho giá cao hơn tất cả mốc trên.</p>
          <div id="draft-profit-tiers-list" class="space-y-1.5"></div>
        </div>

        <div class="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-black text-indigo-950 text-[11px]">2. Điều chỉnh khi tăng thêm hàng song song (P)</span>
            <button type="button" onclick="addDraftSeriesStepRule()" class="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-[10px] shrink-0">+ Quy luật hệ S</button>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label for="edit-profit-step-reduction" class="block text-[10px] font-bold text-slate-600 mb-1">Mặc định +1P giảm (%)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                max="20"
                id="edit-profit-step-reduction"
                oninput="updateProfitRuleSimulator()"
                class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-black text-slate-900"
              />
            </div>
            <div>
              <label for="edit-profit-min-margin" class="block text-[10px] font-bold text-slate-600 mb-1">Sàn lợi nhuận tối thiểu (%)</label>
              <input
                type="number"
                step="1"
                min="0"
                max="50"
                id="edit-profit-min-margin"
                oninput="updateProfitRuleSimulator()"
                class="w-full h-9 px-2.5 rounded-xl bg-white border border-slate-200 font-black text-slate-900"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <div class="text-[10px] font-extrabold text-indigo-900">Quy luật giảm % riêng theo từng hệ áp (VD: 4S 16.8V giảm 2.5%):</div>
            <div id="draft-series-step-rules-list" class="space-y-1.5"></div>
          </div>

          <div class="text-[10px] text-indigo-900/90 font-semibold leading-relaxed">
            • Hệ nào có quy luật riêng ở trên sẽ ưu tiên dùng mức giảm đó; các hệ còn lại dùng mức <strong>Mặc định +1P giảm (%)</strong>.
          </div>
        </div>

        <div class="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2">
          <div class="font-black text-amber-950 text-[11px]">3. Kiểm tra thử công thức ngay</div>
          <div class="grid grid-cols-3 gap-1.5">
            <div>
              <label class="block text-[10px] font-bold text-slate-600 mb-1">Hệ pin (S)</label>
              <select id="sim-profit-s" onchange="updateProfitRuleSimulator()" class="w-full h-8 px-2 rounded-lg bg-white border border-slate-200 font-extrabold text-[11px]">
                <option value="1">1S (3.7V)</option>
                <option value="2">2S (7.4V)</option>
                <option value="3">3S (12.6V)</option>
                <option value="4">4S (16.8V)</option>
                <option value="5" selected>5S (21V)</option>
              </select>
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-600 mb-1">Giá 1 Cell (đ)</label>
              <input type="number" id="sim-profit-cell-price" value="18000" oninput="updateProfitRuleSimulator()" class="w-full h-8 px-2 rounded-lg bg-white border border-slate-200 font-extrabold text-[11px]" />
            </div>
            <div>
              <label class="block text-[10px] font-bold text-slate-600 mb-1">Tổng số Cell</label>
              <input type="number" id="sim-profit-qty" value="10" oninput="updateProfitRuleSimulator()" class="w-full h-8 px-2 rounded-lg bg-white border border-slate-200 font-extrabold text-[11px]" />
            </div>
          </div>
          <div id="sim-profit-result-box" class="p-2 rounded-xl bg-white border border-amber-200 text-[11px] font-extrabold text-slate-800">
            Kết quả thử: --
          </div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="resetProfitRulesToDefault()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Mặc định</button>
        <button type="button" onclick="closeProfitRulesModal()" class="h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">Hủy</button>
        <button type="button" onclick="saveProfitRulesModal()" class="h-10 rounded-xl btn-primary-gradient font-extrabold text-xs">Lưu quy luật</button>
      </div>
    </div>
  </div>

  <script>
    const STORAGE_KEYS = {
      PRESETS: 'ntt_store_presets_v3',
      PROFIT_RULES: 'ntt_store_profit_rules_v1',
      HISTORY: 'ntt_store_history_v2',
      PRICES: 'ntt_store_pricelist_v2',
      PRICES_INITIALIZED: 'ntt_store_pricelist_init_v2',
      PRODUCTS: 'ntt_store_products_v1',
      KNOWLEDGE: 'ntt_store_knowledge_v1',
      KNOWLEDGE_INITIALIZED: 'ntt_store_knowledge_init_v1',
      STORE_INFO: 'ntt_store_info_v1',
      EDIT_LOCK_STATE: 'ntt_store_edit_lock_v1',
      EDIT_LOCK_PASS: 'ntt_store_edit_pass_v1',
      CUSTOMER_CART: 'ntt_store_cust_cart_v1',
      DARK_MODE: 'ntt_store_dark_workshop_v1',
      APPROVED_CUSTOMERS: 'ntt_store_approved_customers_v1',
      CUSTOMER_AUTH_SESSION: 'ntt_store_cust_auth_session_v1'
    };

    const DEFAULT_PROFIT_RULES = {
      tiers: [
        { maxCellPrice: 20000, margin: 40 },
        { maxCellPrice: 35000, margin: 35 },
        { maxCellPrice: 50000, margin: 30 },
        { maxCellPrice: 0, margin: 25 }
      ],
      reductionPerP: 1,
      seriesReductions: [
        { seriesS: 4, reductionPerP: 2.5 }
      ],
      minMargin: 10
    };

    const DEFAULT_PRESETS = {
      cellPrice: [
        { label: '15k', value: 15000 },
        { label: '22k', value: 22000 },
        { label: '30k', value: 30000 },
        { label: '45k', value: 45000 }
      ],
      shellBmsPrice: [
        { label: '45k', value: 45000 },
        { label: '65k', value: 65000 },
        { label: '90k', value: 90000 },
        { label: '120k', value: 120000 }
      ],
      shippingPrice: [
        { label: '0đ', value: 0 },
        { label: '20k', value: 20000 },
        { label: '30k', value: 30000 }
      ],
      powerMah: [
        { label: '2000', value: 2000 },
        { label: '2500', value: 2500 },
        { label: '3000', value: 3000 },
        { label: '4000', value: 4000 }
      ],
      powerAmp: [
        { label: '20A', value: 20 },
        { label: '30A', value: 30 },
        { label: '35A', value: 35 },
        { label: '45A', value: 45 }
      ],
      powerLoad: [
        { label: '300W', value: 300 },
        { label: '600W', value: 600 },
        { label: '900W', value: 900 },
        { label: '1200W', value: 1200 }
      ]
    };

    const DEFAULT_STORE_INFO = {
      name: 'NTT Store',
      tagline: 'Chuyên đóng pin máy công cụ • Cell chính hãng • Bảo hành 6 tháng',
      phone: '0900.000.000',
      address: 'TP. Hồ Chí Minh • Ship toàn quốc',
      hours: '08:00 – 21:00 (T2 – CN)',
      logoUrl: '',
      zaloUrl: '',
      zaloFallbackImg: '',
      bankInfo: 'MB Bank - 0900000000 - NTT STORE',
      bankQrPayload: '',
      bankFallbackImg: '',
      customQrs: [],
      geminiApiKey: '',
      geminiProxyUrl: '',
      geminiCustomPrompt: '',
      faqSectionTitle: 'Cam kết & Câu hỏi thường gặp',
      faqSectionBadge: 'Uy tín 100%',
      faqs: [
        {
          id: 'faq_1',
          question: 'Chính sách bảo hành 6 tháng tại shop như thế nào?',
          answer: 'Bảo hành 06 tháng đối với lỗi kỹ thuật từ nhà sản xuất (tụt áp cell, lỗi mạch BMS, không nhận sạc). Hỗ trợ kiểm tra và đổi mới cell/mạch miễn phí.'
        },
        {
          id: 'faq_2',
          question: 'Shop dùng cell mới 100% hay cell tháo khối?',
          answer: 'Cam kết dùng cell mới chính hãng đúng dung lượng, đo nội trở và cân bằng áp chuẩn trước khi hàn kẽm bằng máy hàn điểm công suất lớn.'
        }
      ]
    };

    const DEFAULT_PRICE_LIST = [
      { id: 'pin_21_5_std', group: '21V', cells: '5 Cell', tier: 'Standard', capacity: '2.0Ah', discharge: '20A', note: 'Cell xả 10C • Khoan vít nhẹ', status: '', price: 220000 },
      { id: 'pin_21_5_plus', group: '21V', cells: '5 Cell', tier: 'Plus', capacity: '2.5Ah', discharge: '30A', note: 'Cell Highstar/EVE • Cắt, khoan tường', status: '', price: 270000 },
      { id: 'pin_21_5_pre', group: '21V', cells: '5 Cell', tier: 'Premium', capacity: '3.0Ah', discharge: '35A', note: 'Cell Samsung/Sony dòng xả cao', status: '', price: 330000 },
      { id: 'pin_21_10_std', group: '21V', cells: '10 Cell', tier: 'Standard', capacity: '4.0Ah', discharge: '40A', note: 'Khối 2 tầng bền bỉ • Khoan bulong', status: '', price: 380000 },
      { id: 'pin_21_10_plus', group: '21V', cells: '10 Cell', tier: 'Plus', capacity: '5.0Ah', discharge: '60A', note: 'Cell xả cao • Máy mài, khoan bê tông', status: '', price: 460000 },
      { id: 'pin_21_10_pre', group: '21V', cells: '10 Cell', tier: 'Premium', capacity: '6.0Ah', discharge: '70A', note: 'Cell Samsung 30Q / Sony VTC6', status: '', price: 580000 },
      { id: 'pin_21_15_plus', group: '21V', cells: '15 Cell', tier: 'Plus', capacity: '7.5Ah', discharge: '75A', note: 'Khối 3 tầng siêu trâu • Cưa xích, cắt lớn', status: '', price: 650000 }
    ];

    const DEFAULT_KNOWLEDGE_LIST = [
      {
        id: 'k_1',
        icon: '🔋',
        category: 'Cơ bản',
        title: 'Dung lượng (Ah) và Dòng xả (A) khác nhau thế nào?',
        summary: 'Hiểu đúng 2 thông số quan trọng nhất khi chọn mua pin máy công cụ',
        content: '• Dung lượng (Ah) giống như bình xăng: số Ah càng lớn (4.0Ah, 5.0Ah, 6.0Ah) thì máy chạy càng lâu mới hết pin.\n• Dòng xả (A) giống như độ lớn ống dẫn xăng: máy mài góc, máy cắt sắt, khoan bê tông cần dòng xả cao (40A – 75A) để không bị ngắt mạch giữa chừng khi ép tải.'
      },
      {
        id: 'k_2',
        icon: '🛠️',
        category: 'Chọn pin',
        title: 'Nên chọn gói Standard, Plus hay Premium cho máy của bạn?',
        summary: 'Chọn đúng phân khúc giúp tối ưu chi phí mà máy vẫn chạy khỏe',
        content: '• Standard: Phù hợp bắt vít nhẹ, khoan gia đình, quạt tích điện.\n• Plus: Dùng cell xả cao (EVE/Highstar), cân tốt máy khoan tường, bắn bulong, cắt cầm tay.\n• Premium: Dùng cell hãng (Samsung/Sony/Murata), nội trở thấp, chịu tải nặng liên tục và tuổi thọ cao nhất.'
      },
      {
        id: 'k_3',
        icon: '🔌',
        category: 'Sạc & Bảo quản',
        title: '5 nguyên tắc sạc giúp pin bền gấp đôi',
        summary: 'Tránh chai cell sớm và bảo vệ mạch BMS an toàn',
        content: '1. Không để pin cạn kiệt quá lâu rồi mới sạc.\n2. Sau khi làm việc nặng pin còn nóng, nên để nguội 10–15 phút rồi mới cắm sạc.\n3. Dùng đúng sạc chuẩn điện áp (12.6V / 16.8V / 21V).\n4. Nếu ít dùng (trên 1 tháng), hãy sạc pin ở mức khoảng 60–70% trước khi cất nơi khô ráo.'
      },
      {
        id: 'k_4',
        icon: '🛡️',
        category: 'An toàn',
        title: 'Vì sao máy đang cắt nặng đột ngột ngắt nguồn?',
        summary: 'Cơ chế bảo vệ quá dòng / quá nhiệt thông minh của mạch BMS',
        content: 'Khi máy bị kẹt lưỡi hoặc ép tải vượt quá ngưỡng chịu đựng của cell, mạch BMS sẽ tự động ngắt điện để bảo vệ cell không bị sụt áp chết cell hoặc cháy nổ. Bạn chỉ cần nhả cò máy (hoặc cắm sạc kích nhẹ 2 giây) là mạch tự mở lại bình thường.'
      }
    ];

    function loadJsonStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return parsed !== null && parsed !== undefined ? parsed : fallback;
      } catch (e) {
        return fallback;
      }
    }

    let userPresets = loadJsonStorage(STORAGE_KEYS.PRESETS, JSON.parse(JSON.stringify(DEFAULT_PRESETS)));
    let profitRules = (() => {
      const saved = loadJsonStorage(STORAGE_KEYS.PROFIT_RULES, null);
      if (saved && Array.isArray(saved.tiers) && saved.tiers.length > 0) return saved;
      return JSON.parse(JSON.stringify(DEFAULT_PROFIT_RULES));
    })();
    let draftProfitRules = null;
    let quoteHistory = loadJsonStorage(STORAGE_KEYS.HISTORY, []);
    let storeInfo = { ...DEFAULT_STORE_INFO, ...loadJsonStorage(STORAGE_KEYS.STORE_INFO, {}) };
    let storePriceList = (() => {
      const saved = loadJsonStorage(STORAGE_KEYS.PRICES, null);
      if (Array.isArray(saved) && saved.length > 0) return saved;
      return JSON.parse(JSON.stringify(DEFAULT_PRICE_LIST));
    })();
    let storeProducts = loadJsonStorage(STORAGE_KEYS.PRODUCTS, []);
    let storeKnowledgeList = (() => {
      const saved = loadJsonStorage(STORAGE_KEYS.KNOWLEDGE, null);
      if (Array.isArray(saved) && saved.length > 0) return saved;
      return JSON.parse(JSON.stringify(DEFAULT_KNOWLEDGE_LIST));
    })();
    let customerCart = loadJsonStorage(STORAGE_KEYS.CUSTOMER_CART, []);

    const urlParamsInit = new URLSearchParams(window.location.search);
    let isPermanentCustomerMode = urlParamsInit.get('khach') === '1' || urlParamsInit.get('mode') === 'customer';
    let isCustomerPreviewActive = isPermanentCustomerMode;
    let isQuickEditLocked = localStorage.getItem(STORAGE_KEYS.EDIT_LOCK_STATE) === '1';
    let securityPassMode = 'setup_and_lock';
    let currentInputMode = 'home';
    let powerSeriesS = 0;
    let powerParallelP = 0;
    let detailedSeriesS = 5;
    let detailedParallelP = 1;
    let detailedCellCount = 5;
    let lastCalculatedResult = { mode: 'detailed', seriesS: 5, parallelP: 1, cellCount: 5, totalCost: 0, effectiveMargin: 40, sellingPrice: 0, netProfit: 0 };
    let priceGroupFilter = 'ALL';
    let priceCellFilter = 'ALL';
    let priceCapFilter = 'ALL';
    let priceTierFilter = 'ALL';
    let priceSearchQuery = '';
    let productSearchQuery = '';
    let knowledgeSearchQuery = '';
    let knowledgeCategoryFilter = 'ALL';
    let machinePresetFilter = 'ALL';
    let selectedPriceIds = new Set();
    let comparePinIds = [];
    let draftCustomQrs = [];
    let draftFaqItems = [];
    let currentZoomQrData = { title: '', desc: '', qrValue: '', fallbackImg: '' };
    let deferredInstallPrompt = null;
    let toastTimeout = null;
    let otpCooldownTimer = null;
    let vipCountdownTicker = null;
    let lastGeneratedDemoOtp = '';
    const CUSTOMER_ALLOWED_GUEST_TABS = ['home', 'pricelist', 'products'];

    const MACHINE_PRESET_CONFIG = {
      light: {
        label: 'Bắt vít nhẹ',
        hint: 'Gợi ý khối 3–5 Cell gọn nhẹ, cầm thao tác lâu không mỏi tay.',
        match: (it) => (parseInt(it.cells, 10) || 5) <= 5
      },
      medium: {
        label: 'Khoan tường / Bulong',
        hint: 'Gợi ý dòng xả từ 30A trở lên (Plus hoặc 10 Cell) giúp máy bắn lực khỏe, không ngắt tải.',
        match: (it) => (parseInt(it.discharge, 10) || 0) >= 30 || (parseInt(it.cells, 10) || 0) >= 10
      },
      heavy: {
        label: 'Máy mài / Cắt sắt',
        hint: 'Máy mài/cắt ăn dòng lớn, nên chọn 10–15 Cell xả cao 40A–75A.',
        match: (it) => (parseInt(it.cells, 10) || 0) >= 10 && (parseInt(it.discharge, 10) || 0) >= 40
      },
      ultra: {
        label: 'Cưa xích / Tải nặng',
        hint: 'Ưu tiên hệ 21V 10–15 Cell Plus hoặc Premium cho thời gian chạy lâu và chịu tải nặng.',
        match: (it) => (parseInt(it.cells, 10) || 0) >= 10 && (it.tier === 'Plus' || it.tier === 'Premium')
      }
    };

    function escapeHtmlSafe(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function normalizeVietnameseText(str) {
      return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase();
    }

    function updateSystemBarThemeColor(isDark) {
      const targetColor = isDark ? '#000000' : '#f8fafc';
      const schemeValue = isDark ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark-workshop-html', isDark);
      document.documentElement.style.backgroundColor = targetColor;
      document.documentElement.style.colorScheme = schemeValue;
      if (document.body) {
        document.body.style.backgroundColor = targetColor;
      }

      const oldScheme = document.getElementById('ntt-color-scheme');
      if (oldScheme && oldScheme.parentNode) {
        oldScheme.parentNode.removeChild(oldScheme);
      }
      const newScheme = document.createElement('meta');
      newScheme.id = 'ntt-color-scheme';
      newScheme.name = 'color-scheme';
      newScheme.content = schemeValue;
      document.head.appendChild(newScheme);

      const oldMeta = document.getElementById('ntt-theme-color');
      if (oldMeta && oldMeta.parentNode) {
        oldMeta.parentNode.removeChild(oldMeta);
      }
      const newMeta = document.createElement('meta');
      newMeta.id = 'ntt-theme-color';
      newMeta.name = 'theme-color';
      newMeta.content = targetColor;
      document.head.appendChild(newMeta);
    }

    function initDarkWorkshopMode() {
      const isDark = localStorage.getItem(STORAGE_KEYS.DARK_MODE) === '1';
      document.body.classList.toggle('dark-workshop', isDark);
      updateSystemBarThemeColor(isDark);
      document.querySelectorAll('.theme-mode-icon').forEach((el) => {
        el.textContent = isDark ? '☀️' : '🌙';
      });
    }

    function toggleDarkWorkshopMode() {
      const nextDark = !document.body.classList.contains('dark-workshop');
      document.body.classList.toggle('dark-workshop', nextDark);
      updateSystemBarThemeColor(nextDark);
      try {
        localStorage.setItem(STORAGE_KEYS.DARK_MODE, nextDark ? '1' : '0');
      } catch (e) {}
      document.querySelectorAll('.theme-mode-icon').forEach((el) => {
        el.textContent = nextDark ? '☀️' : '🌙';
      });
      showToast(nextDark ? '🌙 Đã bật giao diện Tối xưởng' : '☀️ Đã bật giao diện Sáng');
    }

    function savePresetsToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(userPresets)); } catch (e) {}
      refreshStorageUsageDisplay();
    }
    function saveProfitRulesToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.PROFIT_RULES, JSON.stringify(profitRules)); } catch (e) {}
      refreshStorageUsageDisplay();
    }
    function saveHistoryToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(quoteHistory)); } catch (e) {}
      refreshStorageUsageDisplay();
    }
    function saveStoreInfoToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.STORE_INFO, JSON.stringify(storeInfo)); } catch (e) {}
      refreshStorageUsageDisplay();
    }
    function savePriceListToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.PRICES, JSON.stringify(storePriceList)); } catch (e) {}
      refreshStorageUsageDisplay();
    }
    function saveProductsToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(storeProducts)); } catch (e) {}
      refreshStorageUsageDisplay();
    }
    function saveKnowledgeToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.KNOWLEDGE, JSON.stringify(storeKnowledgeList)); } catch (e) {}
      refreshStorageUsageDisplay();
    }
    function saveCustomerCartToStorage() {
      try { localStorage.setItem(STORAGE_KEYS.CUSTOMER_CART, JSON.stringify(customerCart)); } catch (e) {}
    }
    function getSavedEditPassword() {
      try { return localStorage.getItem(STORAGE_KEYS.EDIT_LOCK_PASS) || ''; } catch (e) { return ''; }
    }
    function setSavedEditPassword(pass) {
      try { localStorage.setItem(STORAGE_KEYS.EDIT_LOCK_PASS, pass); } catch (e) {}
    }
    function saveLockStateToStorage(locked) {
      try { localStorage.setItem(STORAGE_KEYS.EDIT_LOCK_STATE, locked ? '1' : '0'); } catch (e) {}
    }

    function openSecurityPassModal(mode) {
      securityPassMode = mode;
      const modal = document.getElementById('modal-security-pass');
      const titleEl = document.getElementById('security-pass-title');
      const descEl = document.getElementById('security-pass-desc');
      const oldWrap = document.getElementById('security-old-pass-wrap');
      const confWrap = document.getElementById('security-confirm-pass-wrap');
      const mainLbl = document.getElementById('security-main-pass-label');
      if (!modal) return;

      document.getElementById('security-old-pass-input').value = '';
      document.getElementById('security-main-pass-input').value = '';
      document.getElementById('security-confirm-pass-input').value = '';

      if (mode === 'unlock') {
        if (titleEl) titleEl.textContent = 'Mở khóa chỉnh sửa';
        if (descEl) descEl.textContent = 'Nhập mật khẩu để bật quyền thêm/sửa/xóa dữ liệu cửa hàng.';
        if (oldWrap) oldWrap.classList.add('hidden');
        if (confWrap) confWrap.classList.add('hidden');
        if (mainLbl) mainLbl.textContent = 'Mật khẩu mở khóa';
      } else if (mode === 'change') {
        if (titleEl) titleEl.textContent = 'Đổi mật khẩu khóa';
        if (descEl) descEl.textContent = 'Nhập mật khẩu hiện tại và đặt mật khẩu mới.';
        if (oldWrap) oldWrap.classList.remove('hidden');
        if (confWrap) confWrap.classList.remove('hidden');
        if (mainLbl) mainLbl.textContent = 'Mật khẩu mới (tối thiểu 3 ký tự)';
      } else {
        if (titleEl) titleEl.textContent = 'Đặt mật khẩu khóa';
        if (descEl) descEl.textContent = 'Khóa toàn bộ nút sửa/xóa để tránh người khác bấm nhầm.';
        if (oldWrap) oldWrap.classList.add('hidden');
        if (confWrap) confWrap.classList.remove('hidden');
        if (mainLbl) mainLbl.textContent = 'Mật khẩu mới (tối thiểu 3 ký tự)';
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function openQrZoomModal(data) {
      const modal = document.getElementById('modal-qr-zoom');
      const titleEl = document.getElementById('qr-zoom-title');
      const descEl = document.getElementById('qr-zoom-desc');
      const canvas = document.getElementById('qr-zoom-canvas');
      if (!modal || !canvas) return;
      currentZoomQrData = {
        title: data?.title || 'Mã QR',
        desc: data?.desc || '',
        qrValue: data?.qrValue || 'NTT Store',
        fallbackImg: data?.fallbackImg || ''
      };
      if (titleEl) titleEl.textContent = currentZoomQrData.title;
      if (descEl) descEl.textContent = currentZoomQrData.desc;
      drawQrOnCanvas(canvas, currentZoomQrData.qrValue, currentZoomQrData.fallbackImg, 240);
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function openQrZoomModalByIndex(idx) {
      const cards = getQrCardsList();
      const c = cards[idx];
      if (!c) return;
      openQrZoomModal({ title: c.title, desc: c.subtitle, qrValue: c.qrValue, fallbackImg: c.fallbackImg });
    }

    function closeQrZoomModal() {
      const modal = document.getElementById('modal-qr-zoom');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function downloadZoomQrImage() {
      const canvas = document.getElementById('qr-zoom-canvas');
      if (!canvas) return;
      const a = document.createElement('a');
      a.download = `${(currentZoomQrData.title || 'QR_NTT_Store').replace(/\s+/g, '_')}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      showToast('Đã lưu ảnh mã QR!');
    }

    function copyZoomQrText() {
      copyTextToClipboard(currentZoomQrData.qrValue || currentZoomQrData.desc, 'Đã copy nội dung mã QR!');
    }

    function compressImageFileToDataUrl(file, maxSide, quality, callback) {
      const reader = new FileReader();
      reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
          let w = img.width;
          let h = img.height;
          if (w > maxSide || h > maxSide) {
            if (w >= h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const cvs = document.createElement('canvas');
          cvs.width = w;
          cvs.height = h;
          const ctx = cvs.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          callback(cvs.toDataURL('image/jpeg', quality));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }

    function openStoreEditModal(tab = 'info') {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-store-edit');
      if (!modal) return;
      document.getElementById('edit-store-name').value = storeInfo.name || '';
      document.getElementById('edit-store-logo').value = storeInfo.logoUrl || '';
      document.getElementById('edit-store-tagline').value = storeInfo.tagline || '';
      document.getElementById('edit-store-phone').value = storeInfo.phone || '';
      document.getElementById('edit-store-hours').value = storeInfo.hours || '';
      document.getElementById('edit-store-address').value = storeInfo.address || '';
      document.getElementById('edit-store-zalo').value = storeInfo.zaloUrl || '';
      document.getElementById('edit-store-bank').value = storeInfo.bankInfo || '';
      draftCustomQrs = Array.isArray(storeInfo.customQrs) ? JSON.parse(JSON.stringify(storeInfo.customQrs)) : [];
      updateStoreQrStatusLabels();
      renderDraftCustomQrList();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeStoreEditModal() {
      const modal = document.getElementById('modal-store-edit');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function handleQrImageUpload(type, inputEl) {
      const file = inputEl && inputEl.files && inputEl.files[0];
      if (!file) return;
      compressImageFileToDataUrl(file, 480, 0.85, (dataUrl) => {
        if (type === 'zalo') storeInfo.zaloFallbackImg = dataUrl;
        else if (type === 'bank') storeInfo.bankFallbackImg = dataUrl;
        updateStoreQrStatusLabels();
        showToast('Đã tải ảnh QR!');
      });
      inputEl.value = '';
    }

    function clearUploadedQr(type) {
      if (type === 'zalo') storeInfo.zaloFallbackImg = '';
      else if (type === 'bank') storeInfo.bankFallbackImg = '';
      updateStoreQrStatusLabels();
      showToast('Đã gỡ ảnh QR tải lên');
    }

    function addCustomQrItem(preset) {
      const defaults = {
        shopee: { title: 'Shopee Shop', subtitle: 'Gian hàng Shopee', url: 'https://shopee.vn' },
        tiktok: { title: 'TikTok Shop', subtitle: 'Kênh TikTok', url: 'https://www.tiktok.com' },
        other: { title: 'Kênh khác', subtitle: '', url: '' }
      };
      draftCustomQrs.push({ ...(defaults[preset] || defaults.other) });
      renderDraftCustomQrList();
    }

    function removeDraftCustomQr(idx) {
      draftCustomQrs.splice(idx, 1);
      renderDraftCustomQrList();
    }

    function saveStoreInfo() {
      storeInfo.name = (document.getElementById('edit-store-name')?.value || '').trim() || 'NTT Store';
      storeInfo.logoUrl = (document.getElementById('edit-store-logo')?.value || '').trim();
      storeInfo.tagline = (document.getElementById('edit-store-tagline')?.value || '').trim();
      storeInfo.phone = (document.getElementById('edit-store-phone')?.value || '').trim() || '0900.000.000';
      storeInfo.hours = (document.getElementById('edit-store-hours')?.value || '').trim();
      storeInfo.address = (document.getElementById('edit-store-address')?.value || '').trim();
      storeInfo.zaloUrl = (document.getElementById('edit-store-zalo')?.value || '').trim();
      storeInfo.bankInfo = (document.getElementById('edit-store-bank')?.value || '').trim();
      storeInfo.customQrs = draftCustomQrs;
      saveStoreInfoToStorage();
      renderStoreInfo();
      setupPwaManifestAndWorker();
      closeStoreEditModal();
      showToast('Đã lưu thông tin cửa hàng!');
    }

    function renderHomeFaqCard() {
      const titleEl = document.getElementById('home-faq-section-title');
      const badgeEl = document.getElementById('home-faq-section-badge');
      const listEl = document.getElementById('home-faq-list');
      const editBtn = document.getElementById('btn-edit-faq-info');
      if (titleEl) titleEl.textContent = storeInfo.faqSectionTitle || 'Cam kết & Câu hỏi thường gặp';
      if (badgeEl) badgeEl.textContent = storeInfo.faqSectionBadge || 'Uy tín 100%';
      if (editBtn) {
        if (isCustomerPreviewActive || isQuickEditLocked) editBtn.classList.add('hidden');
        else editBtn.classList.remove('hidden');
      }
      if (!listEl) return;
      const faqs = Array.isArray(storeInfo.faqs) ? storeInfo.faqs : [];
      listEl.innerHTML = faqs
        .map(
          (f, idx) => `
          <details class="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5" ${idx === 0 ? 'open' : ''}>
            <summary class="font-extrabold text-xs text-slate-900 cursor-pointer flex items-center justify-between gap-2 list-none">
              <span>${escapeHtmlSafe(f.question)}</span>
              <span class="text-sky-600 font-black">+</span>
            </summary>
            <p class="mt-2 pt-2 border-t border-slate-200/70 text-[11px] text-slate-600 font-medium leading-relaxed">${escapeHtmlSafe(f.answer)}</p>
          </details>
        `
        )
        .join('');
    }

    function openFaqEditModal() {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-faq-edit');
      if (!modal) return;
      document.getElementById('edit-faq-section-title').value = storeInfo.faqSectionTitle || '';
      document.getElementById('edit-faq-section-badge').value = storeInfo.faqSectionBadge || '';
      draftFaqItems = Array.isArray(storeInfo.faqs) ? JSON.parse(JSON.stringify(storeInfo.faqs)) : [];
      renderDraftFaqList();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeFaqEditModal() {
      const modal = document.getElementById('modal-faq-edit');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function renderDraftFaqList() {
      const listEl = document.getElementById('draft-faq-edit-list');
      const countEl = document.getElementById('draft-faq-count');
      if (countEl) countEl.textContent = draftFaqItems.length;
      if (!listEl) return;
      listEl.innerHTML = draftFaqItems
        .map(
          (f, idx) => `
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-[11px] text-slate-700">Mục #${idx + 1}</span>
              <button type="button" onclick="removeDraftFaqItem(${idx})" class="text-rose-600 font-bold text-[11px]">Xóa</button>
            </div>
            <input type="text" value="${escapeHtmlSafe(f.question || '')}" oninput="draftFaqItems[${idx}].question = this.value" placeholder="Câu hỏi / Tiêu đề cam kết..." class="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-200 font-extrabold text-[11px]" />
            <textarea rows="2" oninput="draftFaqItems[${idx}].answer = this.value" placeholder="Nội dung giải đáp..." class="w-full p-2 rounded-lg bg-white border border-slate-200 font-medium text-[11px]">${escapeHtmlSafe(f.answer || '')}</textarea>
          </div>
        `
        )
        .join('');
    }

    function addDraftFaqItem() {
      draftFaqItems.push({ id: 'faq_' + Date.now(), question: '', answer: '' });
      renderDraftFaqList();
    }

    function removeDraftFaqItem(idx) {
      draftFaqItems.splice(idx, 1);
      renderDraftFaqList();
    }

    function saveFaqItems() {
      storeInfo.faqSectionTitle = (document.getElementById('edit-faq-section-title')?.value || '').trim() || 'Cam kết & Câu hỏi thường gặp';
      storeInfo.faqSectionBadge = (document.getElementById('edit-faq-section-badge')?.value || '').trim() || 'Uy tín 100%';
      storeInfo.faqs = draftFaqItems.filter((f) => (f.question || '').trim());
      saveStoreInfoToStorage();
      renderHomeFaqCard();
      closeFaqEditModal();
      showToast('Đã cập nhật nội dung cam kết!');
    }

    function jumpToMachinePreset(presetKey) {
      switchInputMode('pricelist');
      setMachinePresetFilter(presetKey);
    }

    function setMachinePresetFilter(presetKey) {
      machinePresetFilter = presetKey;
      const resetBtn = document.getElementById('btn-reset-machine-preset');
      const hintEl = document.getElementById('machine-assistant-hint');
      document.querySelectorAll('.mpreset-btn').forEach((btn) => {
        const k = btn.getAttribute('data-mpreset');
        if (k === presetKey) {
          btn.classList.remove('bg-white/15', 'text-white');
          btn.classList.add('bg-amber-300', 'text-slate-950');
        } else {
          btn.classList.remove('bg-amber-300', 'text-slate-950');
          btn.classList.add('bg-white/15', 'text-white');
        }
      });
      if (presetKey !== 'ALL' && MACHINE_PRESET_CONFIG[presetKey]) {
        if (resetBtn) resetBtn.classList.remove('hidden');
        if (hintEl) {
          hintEl.textContent = MACHINE_PRESET_CONFIG[presetKey].hint;
          hintEl.classList.remove('hidden');
        }
      } else {
        if (resetBtn) resetBtn.classList.add('hidden');
        if (hintEl) hintEl.classList.add('hidden');
      }
      renderPriceListCards();
    }

    function isPriceItemInCart(id) {
      return customerCart.some((c) => c.id === id);
    }

    function togglePriceItemInCustomerCart(id) {
      const idx = customerCart.findIndex((c) => c.id === id);
      if (idx !== -1) {
        customerCart.splice(idx, 1);
        showToast('Đã bỏ khỏi giỏ hàng');
      } else {
        const item = storePriceList.find((it) => it.id === id);
        if (!item) return;
        customerCart.push({
          id: item.id,
          name: `Pin ${item.group} ${normalizeCellLabel(item.cells)} [${item.tier}]`,
          spec: `${item.capacity || ''} ${item.discharge ? '• Xả ' + item.discharge : ''}`.trim(),
          price: Number(item.price) || 0,
          qty: 1
        });
        showToast('Đã thêm gói pin vào giỏ hàng!');
      }
      saveCustomerCartToStorage();
      updateCustomerCartUI();
      renderPriceListCards();
    }

    function addProductToCustomerCart(id, silent = false) {
      const item = storeProducts.find((p) => p.id === id);
      if (!item) return;
      const existing = customerCart.find((c) => c.id === id);
      if (existing) existing.qty += 1;
      else {
        customerCart.push({
          id: item.id,
          name: item.name,
          spec: item.note || '',
          price: Number(item.price) || 0,
          qty: 1
        });
      }
      saveCustomerCartToStorage();
      updateCustomerCartUI();
      if (!silent) showToast(`Đã thêm "${item.name}" vào giỏ!`);
    }

    function updateCustomerCartUI() {
      const totalCount = customerCart.reduce((s, c) => s + (Number(c.qty) || 1), 0);
      const totalMoney = customerCart.reduce((s, c) => s + (Number(c.price) || 0) * (Number(c.qty) || 1), 0);
      const headerBadge = document.getElementById('customer-header-cart-badge');
      const bar = document.getElementById('customer-cart-bar');
      const countEl = document.getElementById('customer-cart-count');
      const totalEl = document.getElementById('customer-cart-total');

      if (headerBadge) headerBadge.textContent = totalCount;
      if (countEl) countEl.textContent = totalCount;
      if (totalEl) totalEl.textContent = formatVND(totalMoney);
      if (bar) {
        if (isCustomerPreviewActive && totalCount > 0) bar.classList.remove('hidden');
        else bar.classList.add('hidden');
      }
    }

    function toggleComparePinId(id) {
      const idx = comparePinIds.indexOf(id);
      if (idx !== -1) {
        comparePinIds.splice(idx, 1);
        renderPriceListCards();
        return;
      }
      if (comparePinIds.length >= 2) comparePinIds.shift();
      comparePinIds.push(id);
      renderPriceListCards();
      if (comparePinIds.length === 2) {
        openComparePinsModal();
      } else {
        showToast('Đã chọn 1 gói — chọn thêm 1 gói nữa để so sánh!');
      }
    }

    function clearComparePinSelection() {
      comparePinIds = [];
      renderPriceListCards();
    }

    function openComparePinsModal() {
      const modal = document.getElementById('modal-compare-pins');
      const body = document.getElementById('compare-pins-body');
      if (!modal || !body) return;
      const items = comparePinIds.map((id) => storePriceList.find((p) => p.id === id)).filter(Boolean);
      if (items.length < 2) return;

      const maxAh = Math.max(8, ...items.map((it) => parseFloat(it.capacity) || 0));
      const maxAmp = Math.max(80, ...items.map((it) => parseFloat(it.discharge) || 0));

      body.innerHTML = `
        <div class="grid grid-cols-2 gap-2.5">
          ${items
            .map((it) => {
              const ahNum = parseFloat(it.capacity) || 0;
              const ampNum = parseFloat(it.discharge) || 0;
              const ahPct = Math.min(100, Math.round((ahNum / maxAh) * 100));
              const ampPct = Math.min(100, Math.round((ampNum / maxAmp) * 100));
              return `
              <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div>
                  <div class="font-black text-sky-700 text-[10px] uppercase">${escapeHtmlSafe(it.tier)}</div>
                  <div class="font-black text-slate-900 text-xs mt-0.5">${escapeHtmlSafe(it.group)} • ${escapeHtmlSafe(normalizeCellLabel(it.cells))}</div>
                  <div class="text-sm font-black text-indigo-700 mt-0.5">${formatVND(it.price)}</div>
                </div>
                <div class="space-y-1">
                  <div class="flex justify-between text-[10px] font-bold text-slate-600">
                    <span>Dung lượng</span>
                    <strong class="text-slate-900">${escapeHtmlSafe(it.capacity || '--')}</strong>
                  </div>
                  <div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div class="h-full rounded-full bg-sky-500" style="width: ${ahPct}%"></div>
                  </div>
                </div>
                <div class="space-y-1">
                  <div class="flex justify-between text-[10px] font-bold text-slate-600">
                    <span>Sức xả</span>
                    <strong class="text-slate-900">${escapeHtmlSafe(it.discharge || '--')}</strong>
                  </div>
                  <div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                    <div class="h-full rounded-full bg-emerald-500" style="width: ${ampPct}%"></div>
                  </div>
                </div>
                <div class="text-[10px] text-slate-500 leading-snug pt-0.5">${escapeHtmlSafe(it.note || '')}</div>
              </div>
            `;
            })
            .join('')}
        </div>
      `;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeComparePinsModal() {
      const modal = document.getElementById('modal-compare-pins');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function formatVND(amount) {
      const num = Math.round(Number(amount) || 0);
      return num.toLocaleString('vi-VN') + ' đ';
    }

    function normalizeCellLabel(raw) {
      const s = String(raw || '').trim();
      if (!s) return '5 Cell';
      const m = s.match(/^(\d+)\s*cell$/i);
      if (m) return `${m[1]} Cell`;
      if (/^\d+$/.test(s)) return `${s} Cell`;
      return s;
    }

    function showToast(message) {
      const banner = document.getElementById('toast-banner');
      const msgEl = document.getElementById('toast-message');
      if (!banner || !msgEl) return;
      msgEl.textContent = message || '';
      banner.classList.remove('opacity-0', '-translate-y-2');
      banner.classList.add('opacity-100', 'translate-y-0');
      if (toastTimeout) clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        banner.classList.remove('opacity-100', 'translate-y-0');
        banner.classList.add('opacity-0', '-translate-y-2');
      }, 2400);
    }

    function openManualCopyModal(text, title = 'Nội dung sao chép') {
      const modal = document.getElementById('modal-order-preview');
      const titleEl = document.getElementById('order-preview-title');
      const subEl = document.getElementById('order-preview-sub');
      const areaEl = document.getElementById('order-preview-text');
      if (!modal || !areaEl) return;
      if (titleEl) titleEl.textContent = title;
      if (subEl) subEl.textContent = 'Bấm Ctrl+C (hoặc nhấn giữ → Sao chép) nếu trình duyệt chặn copy tự động';
      areaEl.value = text || '';
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      setTimeout(() => {
        areaEl.focus();
        areaEl.select();
      }, 60);
    }

    function copyTextToClipboard(text, successToast = 'Đã sao chép!') {
      const str = String(text || '');
      if (!str) return;
      let copied = false;
      try {
        const ta = document.createElement('textarea');
        ta.value = str;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, str.length);
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) {
        copied = false;
      }

      if (copied) {
        showToast(successToast);
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(str)
          .then(() => showToast(successToast))
          .catch(() => openManualCopyModal(str, successToast));
      } else {
        openManualCopyModal(str, successToast);
      }
    }

    function getCleanPhoneDigits() {
      return String(storeInfo.phone || '0900000000').replace(/\D/g, '') || '0900000000';
    }

    function getCustomerAppShareUrl() {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('khach', '1');
        return url.toString();
      } catch (e) {
        return window.location.href.split('?')[0] + '?khach=1';
      }
    }

    function copyCustomerAppLink() {
      const link = getCustomerAppShareUrl();
      copyTextToClipboard(link, 'Đã copy link App Khách hàng!');
      openManualCopyModal(
        `🔗 Link App Khách hàng ${storeInfo.name || 'NTT Store'}:\n${link}\n\n(Gửi link này cho khách mở bằng Chrome hoặc Safari để cài App lên màn hình chính)`,
        'Link App Khách hàng'
      );
    }

    function shareCustomerAppToFriends() {
      const link = getCustomerAppShareUrl();
      const storeName = storeInfo.name || 'NTT Store';
      const shareText = `⚡ Xem bảng giá đóng pin máy công cụ & phụ kiện tại ${storeName} (Cell mới chính hãng • Bảo hành 6 tháng):\n${link}`;

      if (navigator.share) {
        navigator
          .share({
            title: `${storeName} - Bảng giá Pin & Phụ kiện`,
            text: `Xem bảng giá đóng pin máy công cụ & phụ kiện tại ${storeName}:`,
            url: link
          })
          .catch(() => {});
        return;
      }

      copyTextToClipboard(shareText, 'Đã copy link chia sẻ App!');
      openManualCopyModal(
        `${shareText}\n\n(Gửi link này cho bạn bè để xem bảng giá Pin & Sản phẩm ở chế độ tài khoản thường)`,
        'Chia sẻ App cho bạn bè'
      );
    }

    function copyStorePhone() {
      copyTextToClipboard(storeInfo.phone || '0900.000.000', 'Đã copy SĐT / Zalo Shop!');
    }

    function openStoreZaloChat() {
      const rawUrl = (storeInfo.zaloUrl || '').trim();
      const targetUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://zalo.me/${getCleanPhoneDigits()}`;
      window.open(targetUrl, '_blank', 'noopener');
    }

    function getQrCardsList() {
      const phoneDigits = getCleanPhoneDigits();
      const zaloUrl = (storeInfo.zaloUrl || '').trim() || `https://zalo.me/${phoneDigits}`;
      const cards = [
        {
          title: 'QR Zalo Shop',
          subtitle: storeInfo.phone || '0900.000.000',
          qrValue: zaloUrl,
          fallbackImg: storeInfo.zaloFallbackImg || ''
        },
        {
          title: 'QR Ngân hàng',
          subtitle: storeInfo.bankInfo || 'Thanh toán chuyển khoản',
          qrValue: storeInfo.bankQrPayload || storeInfo.bankInfo || `STK ${phoneDigits}`,
          fallbackImg: storeInfo.bankFallbackImg || ''
        }
      ];
      if (Array.isArray(storeInfo.customQrs)) {
        storeInfo.customQrs.forEach((c) => {
          cards.push({
            title: c.title || 'Kênh QR',
            subtitle: c.subtitle || c.url || '',
            qrValue: c.url || c.subtitle || c.title || 'NTT Store',
            fallbackImg: c.fallbackImg || ''
          });
        });
      }
      return cards;
    }

    function drawQrOnCanvas(canvas, valueText, fallbackImgSrc, size = 140) {
      if (!canvas) return;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (fallbackImgSrc) {
        const img = new Image();
        img.onload = function () {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(img, 0, 0, size, size);
        };
        img.src = fallbackImgSrc;
        return;
      }

      if (typeof QRious === 'function') {
        try {
          new QRious({
            element: canvas,
            value: String(valueText || 'NTT Store'),
            size: size,
            level: 'M',
            background: '#ffffff',
            foreground: '#0f172a'
          });
          return;
        } catch (e) {}
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('QR NTT STORE', size / 2, size / 2);
    }

    function renderHomeQrGrid() {
      const grid = document.getElementById('home-qr-grid');
      if (!grid) return;
      const cards = getQrCardsList();
      grid.innerHTML = cards
        .map(
          (c, idx) => `
          <button
            type="button"
            onclick="openQrZoomModalByIndex(${idx})"
            class="p-2.5 rounded-2xl bg-slate-50 hover:bg-sky-50/70 border border-slate-200/90 flex flex-col items-center text-center gap-1.5 transition"
          >
            <div class="w-24 h-24 rounded-xl bg-white p-1.5 border border-slate-200 flex items-center justify-center overflow-hidden">
              <canvas id="home-qr-canvas-${idx}" class="w-full h-full block"></canvas>
            </div>
            <div class="w-full min-w-0">
              <div class="text-[11px] font-black text-slate-900 truncate">${escapeHtmlSafe(c.title)}</div>
              <div class="text-[10px] font-semibold text-slate-500 truncate">${escapeHtmlSafe(c.subtitle)}</div>
            </div>
          </button>
        `
        )
        .join('');

      cards.forEach((c, idx) => {
        const cvs = document.getElementById(`home-qr-canvas-${idx}`);
        drawQrOnCanvas(cvs, c.qrValue, c.fallbackImg, 132);
      });
    }

    function renderStoreInfo() {
      const name = storeInfo.name || 'NTT Store';
      const headerTitle = document.getElementById('header-store-title');
      const homeName = document.getElementById('home-store-name');
      const homeTagline = document.getElementById('home-store-tagline');
      const homePhone = document.getElementById('home-store-phone');
      const homeAddress = document.getElementById('home-store-address');
      const homeHours = document.getElementById('home-store-hours');
      const logoImg = document.getElementById('home-store-logo-img');
      const logoSvg = document.getElementById('home-store-logo-svg');

      if (headerTitle) headerTitle.textContent = name;
      if (homeName) homeName.textContent = name;
      if (homeTagline) homeTagline.textContent = storeInfo.tagline || DEFAULT_STORE_INFO.tagline;
      if (homePhone) homePhone.textContent = storeInfo.phone || DEFAULT_STORE_INFO.phone;
      if (homeAddress) homeAddress.textContent = storeInfo.address || DEFAULT_STORE_INFO.address;
      if (homeHours) homeHours.textContent = storeInfo.hours || DEFAULT_STORE_INFO.hours;

      if (logoImg && logoSvg) {
        if (storeInfo.logoUrl && storeInfo.logoUrl.trim()) {
          logoImg.src = storeInfo.logoUrl.trim();
        } else {
          logoImg.classList.add('hidden');
          logoSvg.classList.remove('hidden');
        }
      }

      renderHomeQrGrid();
      renderHomeFaqCard();
      updateAiConfigStatusText();
    }

    function updateStoreQrStatusLabels() {
      const zaloSt = document.getElementById('status-qr-zalo');
      const bankSt = document.getElementById('status-qr-bank');
      if (zaloSt) zaloSt.textContent = storeInfo.zaloFallbackImg ? '✓ Đã tải ảnh QR riêng' : 'Tự tạo theo SĐT / Link';
      if (bankSt) bankSt.textContent = storeInfo.bankFallbackImg ? '✓ Đã tải ảnh QR riêng' : 'Tự tạo theo thông tin STK';
    }

    function renderDraftCustomQrList() {
      const listEl = document.getElementById('custom-qr-edit-list');
      if (!listEl) return;
      if (!Array.isArray(draftCustomQrs) || draftCustomQrs.length === 0) {
        listEl.innerHTML = '<div class="text-[11px] text-slate-400 font-semibold">Chưa có kênh QR thêm nào.</div>';
        return;
      }
      listEl.innerHTML = draftCustomQrs
        .map(
          (item, idx) => `
          <div class="p-2.5 rounded-xl bg-white border border-slate-200 space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-[11px] text-slate-800">Kênh #${idx + 1}</span>
              <button type="button" onclick="removeDraftCustomQr(${idx})" class="text-rose-600 font-bold text-[11px]">Xóa</button>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <input type="text" value="${escapeHtmlSafe(item.title || '')}" oninput="draftCustomQrs[${idx}].title = this.value" placeholder="Tên kênh (VD: Shopee)" class="h-8 px-2 rounded-lg bg-slate-50 border border-slate-200 font-bold text-[11px]" />
              <input type="text" value="${escapeHtmlSafe(item.subtitle || '')}" oninput="draftCustomQrs[${idx}].subtitle = this.value" placeholder="Mô tả ngắn" class="h-8 px-2 rounded-lg bg-slate-50 border border-slate-200 font-semibold text-[11px]" />
            </div>
            <input type="text" value="${escapeHtmlSafe(item.url || '')}" oninput="draftCustomQrs[${idx}].url = this.value" placeholder="Link hoặc nội dung mã QR..." class="w-full h-8 px-2 rounded-lg bg-slate-50 border border-slate-200 font-semibold text-[11px]" />
          </div>
        `
        )
        .join('');
    }

    function handleLockButtonPress() {
      const savedPass = getSavedEditPassword();
      if (isQuickEditLocked) {
        if (!savedPass) {
          isQuickEditLocked = false;
          saveLockStateToStorage(false);
          applyCustomerViewMode();
          showToast('🔓 Đã mở khóa chỉnh sửa');
          return;
        }
        openSecurityPassModal('unlock');
      } else {
        if (!savedPass) {
          openSecurityPassModal('setup_and_lock');
        } else {
          isQuickEditLocked = true;
          saveLockStateToStorage(true);
          applyCustomerViewMode();
          showToast('🔒 Đã khóa chỉnh sửa!');
        }
      }
    }

    function openSetPasswordModal() {
      const savedPass = getSavedEditPassword();
      openSecurityPassModal(savedPass ? 'change' : 'setup_and_lock');
    }

    function closeSecurityPassModal() {
      const modal = document.getElementById('modal-security-pass');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function submitSecurityPassModal() {
      const savedPass = getSavedEditPassword();
      const oldVal = (document.getElementById('security-old-pass-input')?.value || '').trim();
      const mainVal = (document.getElementById('security-main-pass-input')?.value || '').trim();
      const confVal = (document.getElementById('security-confirm-pass-input')?.value || '').trim();

      if (securityPassMode === 'unlock') {
        if (mainVal !== savedPass) {
          showToast('Mật khẩu không đúng!');
          return;
        }
        isQuickEditLocked = false;
        saveLockStateToStorage(false);
        closeSecurityPassModal();
        applyCustomerViewMode();
        showToast('🔓 Đã mở khóa chỉnh sửa!');
        return;
      }

      if (securityPassMode === 'change') {
        if (oldVal !== savedPass) {
          showToast('Mật khẩu hiện tại không đúng!');
          return;
        }
      }

      if (mainVal.length < 3) {
        showToast('Mật khẩu cần tối thiểu 3 ký tự!');
        return;
      }
      if (mainVal !== confVal) {
        showToast('Mật khẩu nhập lại không khớp!');
        return;
      }

      setSavedEditPassword(mainVal);
      isQuickEditLocked = true;
      saveLockStateToStorage(true);
      closeSecurityPassModal();
      applyCustomerViewMode();
      showToast('🔐 Đã lưu mật khẩu & khóa chỉnh sửa!');
    }

    function updateAiConfigStatusText() {
      const el = document.getElementById('ai-config-status-text');
      if (!el) return;
      if ((storeInfo.geminiApiKey || '').trim() || (storeInfo.geminiProxyUrl || '').trim()) {
        el.textContent = 'Đã kết nối Gemini AI + Dự phòng tại chỗ';
      } else {
        el.textContent = 'Chế độ tại chỗ (Miễn phí 100%)';
      }
    }

    function openAiConfigModal() {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-ai-config');
      if (!modal) return;
      document.getElementById('edit-gemini-api-key').value = storeInfo.geminiApiKey || '';
      document.getElementById('edit-gemini-proxy-url').value = storeInfo.geminiProxyUrl || '';
      document.getElementById('edit-gemini-custom-prompt').value = storeInfo.geminiCustomPrompt || '';
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeAiConfigModal() {
      const modal = document.getElementById('modal-ai-config');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function saveAiConfig() {
      storeInfo.geminiApiKey = (document.getElementById('edit-gemini-api-key')?.value || '').trim();
      storeInfo.geminiProxyUrl = (document.getElementById('edit-gemini-proxy-url')?.value || '').trim();
      storeInfo.geminiCustomPrompt = (document.getElementById('edit-gemini-custom-prompt')?.value || '').trim();
      saveStoreInfoToStorage();
      updateAiConfigStatusText();
      closeAiConfigModal();
      showToast('Đã lưu cấu hình Trợ lý AI!');
    }

    function clearAiConfig() {
      storeInfo.geminiApiKey = '';
      storeInfo.geminiProxyUrl = '';
      storeInfo.geminiCustomPrompt = '';
      saveStoreInfoToStorage();
      updateAiConfigStatusText();
      closeAiConfigModal();
      showToast('Đã xóa API Key AI');
    }

    function normalizePhoneDigits(phone) {
      return String(phone || '').replace(/\D/g, '');
    }

    function generateSixDigitOtp() {
      return String(Math.floor(100000 + Math.random() * 900000));
    }

    function getApprovedVipCustomers() {
      const list = loadJsonStorage(STORAGE_KEYS.APPROVED_CUSTOMERS, []);
      return Array.isArray(list) ? list : [];
    }

    function saveApprovedVipCustomers(list) {
      try {
        localStorage.setItem(STORAGE_KEYS.APPROVED_CUSTOMERS, JSON.stringify(list));
      } catch (e) {}
      refreshStorageUsageDisplay();
      updateVipCustomersCountUI();
    }

    function formatDurationDaysLabel(days) {
      const d = Number(days);
      if (!d || d <= 0) return 'Vĩnh viễn';
      if (d === 30) return '1 tháng (30 ngày)';
      if (d === 90) return '3 tháng (90 ngày)';
      if (d === 180) return '6 tháng (180 ngày)';
      if (d === 365) return '12 tháng (365 ngày)';
      return `${d} ngày`;
    }

    function getVipCountdownStatus(customer) {
      if (!customer) {
        return { isLifetime: false, isExpired: true, daysLeft: 0, hoursLeft: 0, minsLeft: 0, shortLabel: 'Hết hạn', fullLabel: 'Đã hết hạn VIP', expDateStr: '' };
      }
      const durationDays = Number(customer.durationDays);
      if (durationDays === 0 || (!customer.expiresAt && customer.durationDays !== undefined && durationDays <= 0)) {
        return {
          isLifetime: true,
          isExpired: false,
          daysLeft: 999999,
          hoursLeft: 0,
          minsLeft: 0,
          shortLabel: 'Vĩnh viễn',
          fullLabel: 'Vĩnh viễn (Không giới hạn)',
          expDateStr: 'Không giới hạn'
        };
      }
      let expiresAt = Number(customer.expiresAt) || 0;
      if (!expiresAt) {
        const baseTs = Number(customer.createdTs) || Date.now();
        const fallbackDays = durationDays > 0 ? durationDays : 180;
        expiresAt = baseTs + fallbackDays * 24 * 60 * 60 * 1000;
      }

      const diffMs = expiresAt - Date.now();
      const expDateStr = new Date(expiresAt).toLocaleDateString('vi-VN');
      if (diffMs <= 0) {
        return {
          isLifetime: false,
          isExpired: true,
          daysLeft: 0,
          hoursLeft: 0,
          minsLeft: 0,
          shortLabel: 'Đã hết hạn',
          fullLabel: `Đã hết hạn VIP (${expDateStr})`,
          expDateStr
        };
      }

      const totalMins = Math.floor(diffMs / 60000);
      const daysLeft = Math.floor(totalMins / (60 * 24));
      const hoursLeft = Math.floor((totalMins % (60 * 24)) / 60);
      const minsLeft = totalMins % 60;

      const shortLabel = daysLeft >= 1
        ? `Còn ${daysLeft} ngày ${hoursLeft}g`
        : `Còn ${hoursLeft}g ${minsLeft}p`;
      const fullLabel = daysLeft >= 1
        ? `Còn ${daysLeft} ngày ${hoursLeft} giờ (HSD: ${expDateStr})`
        : `Còn ${hoursLeft} giờ ${minsLeft} phút (HSD: ${expDateStr})`;

      return {
        isLifetime: false,
        isExpired: false,
        daysLeft,
        hoursLeft,
        minsLeft,
        shortLabel,
        fullLabel,
        expDateStr
      };
    }

    function updateVipCustomersCountUI() {
      const list = getApprovedVipCustomers();
      const activeCount = list.filter((c) => !c.locked && !getVipCountdownStatus(c).isExpired).length;
      const badge = document.getElementById('vip-customers-count-badge');
      const modalTotal = document.getElementById('vip-modal-total-count');
      if (badge) badge.textContent = `${activeCount}/${list.length} khách`;
      if (modalTotal) modalTotal.textContent = list.length;
    }

    function openVipCustomersModal() {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-vip-customers');
      if (!modal) return;
      renderVipCustomersList();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeVipCustomersModal() {
      const modal = document.getElementById('modal-vip-customers');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function addApprovedVipCustomer() {
      if (isQuickEditLocked) return;
      const nameInp = document.getElementById('vip-input-name');
      const phoneInp = document.getElementById('vip-input-phone');
      const durInp = document.getElementById('vip-input-duration');
      const fullName = (nameInp?.value || '').trim() || 'Khách hàng NTT Store';
      const digits = normalizePhoneDigits(phoneInp?.value || '');
      const durationDays = durInp ? Number(durInp.value) : 180;

      if (digits.length < 9 || digits.length > 11) {
        showToast('Vui lòng nhập số điện thoại hợp lệ (9–11 số)!');
        if (phoneInp) phoneInp.focus();
        return;
      }

      const list = getApprovedVipCustomers();
      const existingIdx = list.findIndex((c) => normalizePhoneDigits(c.phone) === digits);
      const otpCode = generateSixDigitOtp();
      const nowTs = Date.now();
      const nowStr = new Date(nowTs).toLocaleDateString('vi-VN');
      const expiresAt = durationDays > 0 ? nowTs + durationDays * 24 * 60 * 60 * 1000 : 0;

      if (existingIdx !== -1) {
        list[existingIdx] = {
          ...list[existingIdx],
          name: fullName,
          phone: digits,
          otp: otpCode,
          otpUsed: false,
          usedAt: '',
          locked: false,
          durationDays,
          expiresAt,
          updatedAt: nowStr
        };
        showToast(`Đã gia hạn (${formatDurationDaysLabel(durationDays)}) & tạo mã mới cho ${fullName}!`);
      } else {
        list.unshift({
          id: 'vip_' + nowTs,
          name: fullName,
          phone: digits,
          otp: otpCode,
          otpUsed: false,
          usedAt: '',
          locked: false,
          durationDays,
          createdTs: nowTs,
          expiresAt,
          createdAt: nowStr
        });
        showToast(`✓ Đã cấp VIP (${formatDurationDaysLabel(durationDays)}) cho ${fullName}!`);
      }

      saveApprovedVipCustomers(list);
      if (nameInp) nameInp.value = '';
      if (phoneInp) phoneInp.value = '';
      renderVipCustomersList();
    }

    function extendVipCustomerDuration(id, addDays = 180) {
      if (isQuickEditLocked) return;
      const list = getApprovedVipCustomers();
      const idx = list.findIndex((c) => c.id === id);
      if (idx === -1) return;

      const curStatus = getVipCountdownStatus(list[idx]);
      const baseTs = !curStatus.isExpired && Number(list[idx].expiresAt) > Date.now()
        ? Number(list[idx].expiresAt)
        : Date.now();

      list[idx].durationDays = addDays;
      list[idx].expiresAt = baseTs + addDays * 24 * 60 * 60 * 1000;
      list[idx].locked = false;
      list[idx].otp = generateSixDigitOtp();
      list[idx].otpUsed = false;
      list[idx].usedAt = '';

      saveApprovedVipCustomers(list);
      renderVipCustomersList();
      showToast(`✓ Đã gia hạn thêm ${addDays} ngày & tạo mã mới: ${list[idx].otp}`);
    }

    function regenerateVipCustomerOtp(id) {
      if (isQuickEditLocked) return;
      const list = getApprovedVipCustomers();
      const idx = list.findIndex((c) => c.id === id);
      if (idx === -1) return;
      list[idx].otp = generateSixDigitOtp();
      list[idx].otpUsed = false;
      list[idx].usedAt = '';
      saveApprovedVipCustomers(list);
      renderVipCustomersList();
      showToast(`Đã cấp lại mã 1 lần mới: ${list[idx].otp}`);
    }

    function deleteVipCustomer(id) {
      if (isQuickEditLocked) return;
      const list = getApprovedVipCustomers();
      const target = list.find((c) => c.id === id);
      const nextList = list.filter((c) => c.id !== id);
      saveApprovedVipCustomers(nextList);

      const curSession = getCustomerAuthSession();
      if (target && curSession && normalizePhoneDigits(curSession.phone) === normalizePhoneDigits(target.phone)) {
        try { localStorage.removeItem(STORAGE_KEYS.CUSTOMER_AUTH_SESSION); } catch (e) {}
        updateCustomerAuthUI();
      }

      renderVipCustomersList();
      showToast('Đã xóa khách hàng khỏi danh sách VIP');
    }

    function toggleVipCustomerLock(id) {
      if (isQuickEditLocked) return;
      const list = getApprovedVipCustomers();
      const idx = list.findIndex((c) => c.id === id);
      if (idx === -1) return;

      const nextLocked = !Boolean(list[idx].locked);
      list[idx].locked = nextLocked;
      saveApprovedVipCustomers(list);

      if (nextLocked) {
        const curSession = getCustomerAuthSession();
        if (curSession && normalizePhoneDigits(curSession.phone) === normalizePhoneDigits(list[idx].phone)) {
          try { localStorage.removeItem(STORAGE_KEYS.CUSTOMER_AUTH_SESSION); } catch (e) {}
          updateCustomerAuthUI();
        }
        showToast(`🔒 Đã tạm khóa quyền VIP của ${list[idx].name || list[idx].phone}`);
      } else {
        showToast(`🔓 Đã mở khóa quyền VIP cho ${list[idx].name || list[idx].phone}`);
      }

      renderVipCustomersList();
    }

    function copyVipCustomerInvite(id) {
      const item = getApprovedVipCustomers().find((c) => c.id === id);
      if (!item) return;
      const countdown = getVipCountdownStatus(item);
      if (item.locked) {
        showToast('Tài khoản VIP này đang bị khóa! Hãy bấm "Mở khóa" trước khi gửi nhé.');
        return;
      }
      if (countdown.isExpired) {
        showToast('Tài khoản VIP này đã hết hạn! Hãy bấm "+6 tháng" để gia hạn trước nhé.');
        return;
      }
      if (item.otpUsed || !item.otp) {
        showToast('Mã này đã dùng rồi! Hãy bấm "Cấp mã mới" trước khi gửi Zalo nhé.');
        return;
      }
      const link = getCustomerAppShareUrl();
      const msg = [
        `⚡ CHÀO MỪNG QUÝ KHÁCH ĐẾN VỚI ${storeInfo.name || 'NTT STORE'}`,
        `👤 Khách hàng VIP: ${item.name}`,
        `⏳ Thời hạn VIP: ${countdown.fullLabel}`,
        `📱 Link mở App Khách hàng: ${link}`,
        `📞 Số điện thoại đăng nhập: ${item.phone}`,
        `🔑 Mã xác minh (dùng 1 lần): ${item.otp}`,
        `👉 Nhập SĐT và mã 6 số trên để mở khóa đầy đủ tính năng kỹ thuật & Trợ lý AI ạ!`
      ].join('\n');
      copyTextToClipboard(msg, 'Đã copy thông tin đăng nhập VIP!');
      openManualCopyModal(msg, `Gửi quyền VIP cho ${item.name}`);
    }

    function renderVipCustomersList() {
      const container = document.getElementById('vip-customers-list');
      const searchVal = normalizeVietnameseText(document.getElementById('vip-search-input')?.value || '');
      if (!container) return;

      const all = getApprovedVipCustomers();
      updateVipCustomersCountUI();

      const list = all.filter((c) => {
        if (!searchVal) return true;
        return normalizeVietnameseText(`${c.name} ${c.phone}`).includes(searchVal);
      });

      if (list.length === 0) {
        container.innerHTML = `<div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center text-[11px] font-bold text-slate-400">${all.length === 0 ? 'Chưa có khách hàng VIP nào. Nhập họ tên & SĐT ở trên để cấp quyền.' : 'Không tìm thấy khách hàng phù hợp.'}</div>`;
        return;
      }

      container.innerHTML = list
        .map((c) => {
          const isLocked = Boolean(c.locked);
          const countdown = getVipCountdownStatus(c);
          const isExpired = countdown.isExpired;
          const isUsed = Boolean(c.otpUsed || !c.otp);

          const countdownBadgeHtml = isExpired
            ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 border border-rose-300 text-rose-700 font-extrabold text-[10px]">⏰ ${escapeHtmlSafe(countdown.fullLabel)}</span>`
            : countdown.isLifetime
              ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-100 border border-indigo-300 text-indigo-800 font-extrabold text-[10px]">♾️ Vĩnh viễn</span>`
              : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${countdown.daysLeft <= 7 ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-emerald-100 border-emerald-300 text-emerald-800'} font-extrabold text-[10px]">⏳ ${escapeHtmlSafe(countdown.fullLabel)}</span>`;

          const otpBadgeHtml = isLocked
            ? `<div class="px-2 py-0.5 rounded-lg bg-rose-100 border border-rose-300 text-rose-700 font-extrabold text-[10px]">⛔ Đang khóa VIP</div>`
            : isExpired
              ? `<div class="px-2 py-0.5 rounded-lg bg-rose-100 border border-rose-300 text-rose-700 font-extrabold text-[10px]">⏰ Hết hạn VIP</div>`
              : isUsed
                ? `<div class="px-2 py-0.5 rounded-lg bg-slate-200 border border-slate-300 text-slate-600 font-extrabold text-[10px]">🔒 Đã dùng (Hết hạn)</div>`
                : `<div class="px-2 py-0.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-950 font-black tracking-widest text-xs">${escapeHtmlSafe(c.otp)}</div>`;

          return `
          <div class="p-3 rounded-2xl ${isLocked || isExpired ? 'bg-rose-50/60 border-rose-200' : 'bg-slate-50 border-slate-200/90'} border space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0 space-y-1">
                <div class="font-black text-slate-900 text-xs truncate">👤 ${escapeHtmlSafe(c.name || 'Khách hàng')}</div>
                <div class="text-[11px] font-extrabold ${isLocked || isExpired ? 'text-rose-600' : 'text-sky-700'}">📞 ${escapeHtmlSafe(c.phone)}</div>
                <div>${countdownBadgeHtml}</div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-[9px] font-bold uppercase text-slate-400">${isLocked || isExpired ? 'Quyền truy cập' : (isUsed ? 'Trạng thái mã' : 'Mã dùng 1 lần')}</div>
                ${otpBadgeHtml}
              </div>
            </div>

            <div class="flex items-center justify-between gap-1 pt-1.5 border-t border-slate-200/70 flex-wrap">
              <div class="flex items-center gap-1 flex-wrap ml-auto">
                <button
                  type="button"
                  onclick="extendVipCustomerDuration('${c.id}', 180)"
                  class="px-2 py-1 rounded-lg ${isExpired ? 'bg-emerald-600 text-white font-extrabold' : 'bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 font-extrabold'} text-[10px]"
                  title="Gia hạn thêm 6 tháng (180 ngày) & cấp mã mới"
                >
                  +6 tháng
                </button>
                <button
                  type="button"
                  onclick="toggleVipCustomerLock('${c.id}')"
                  class="px-2 py-1 rounded-lg ${isLocked ? 'bg-emerald-500 text-white font-extrabold' : 'bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold'} text-[10px]"
                  title="${isLocked ? 'Mở lại quyền truy cập VIP' : 'Tạm khóa quyền VIP của khách này'}"
                >
                  ${isLocked ? '🔓 Mở khóa' : '🔒 Khóa VIP'}
                </button>
                <button
                  type="button"
                  onclick="regenerateVipCustomerOtp('${c.id}')"
                  class="px-2 py-1 rounded-lg ${isUsed && !isLocked && !isExpired ? 'bg-amber-400 text-slate-950 font-extrabold' : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold'} text-[10px]"
                  title="Tạo mã 6 số dùng 1 lần mới"
                >
                  ${isUsed ? 'Cấp mã mới' : 'Đổi mã'}
                </button>
                <button
                  type="button"
                  onclick="deleteVipCustomer('${c.id}')"
                  class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-[10px]"
                >
                  Xóa
                </button>
                ${
                  isUsed || isLocked || isExpired
                    ? ''
                    : `<button
                        type="button"
                        onclick="copyVipCustomerInvite('${c.id}')"
                        class="px-2.5 py-1 rounded-lg btn-primary-gradient font-extrabold text-[10px]"
                      >
                        Copy gửi Zalo
                      </button>`
                }
              </div>
            </div>
          </div>
        `;
        })
        .join('');
    }

    function getCustomerAuthSession() {
      const session = loadJsonStorage(STORAGE_KEYS.CUSTOMER_AUTH_SESSION, null);
      if (!session || !session.authenticated || !session.phone) return null;
      const digits = normalizePhoneDigits(session.phone);
      const found = getApprovedVipCustomers().find((c) => normalizePhoneDigits(c.phone) === digits);
      if (!found || found.locked || getVipCountdownStatus(found).isExpired) {
        try { localStorage.removeItem(STORAGE_KEYS.CUSTOMER_AUTH_SESSION); } catch (e) {}
        return null;
      }
      return {
        ...session,
        countdown: getVipCountdownStatus(found)
      };
    }

    function requestCustomerVerificationCode() {
      const phoneInp = document.getElementById('cust-login-phone');
      const helperEl = document.getElementById('customer-otp-helper-note');
      const btn = document.getElementById('btn-send-customer-otp');
      const digits = normalizePhoneDigits(phoneInp?.value || '');

      if (digits.length < 9 || digits.length > 11) {
        showToast('Vui lòng nhập đúng số điện thoại (9–11 chữ số)!');
        if (phoneInp) phoneInp.focus();
        return;
      }

      const approvedList = getApprovedVipCustomers();
      const found = approvedList.find((c) => normalizePhoneDigits(c.phone) === digits);

      if (!found) {
        if (helperEl) {
          helperEl.innerHTML = `⚠️ Số điện thoại <strong>${digits}</strong> chưa có trong danh sách khách mua hàng của shop. Vui lòng bấm <strong>Nhắn Zalo nhận mã</strong> để shop kích hoạt quyền VIP nhé!`;
          helperEl.classList.remove('hidden');
        }
        showToast('SĐT này chưa được đăng ký trên hệ thống shop!');
        return;
      }

      if (found.locked) {
        if (helperEl) {
          helperEl.innerHTML = `⛔ Tài khoản VIP của SĐT <strong>${digits}</strong> hiện đang tạm khóa. Vui lòng bấm <strong>Nhắn Zalo nhận mã</strong> để liên hệ shop hỗ trợ mở lại nhé!`;
          helperEl.classList.remove('hidden');
        }
        showToast('Tài khoản VIP này hiện đang bị khóa!');
        return;
      }

      const countdown = getVipCountdownStatus(found);
      if (countdown.isExpired) {
        if (helperEl) {
          helperEl.innerHTML = `⏰ Tài khoản VIP của SĐT <strong>${digits}</strong> đã hết hạn sử dụng. Vui lòng bấm <strong>Nhắn Zalo nhận mã</strong> để shop gia hạn VIP nhé!`;
          helperEl.classList.remove('hidden');
        }
        showToast('Tài khoản VIP của SĐT này đã hết hạn!');
        return;
      }

      if (found.otpUsed || !found.otp) {
        if (helperEl) {
          helperEl.innerHTML = `🔒 Mã xác minh của SĐT <strong>${digits}</strong> đã được sử dụng rồi (mỗi mã chỉ dùng 1 lần). Vui lòng bấm <strong>Nhắn Zalo nhận mã</strong> để shop cấp mã mới nhé!`;
          helperEl.classList.remove('hidden');
        }
        showToast('Mã của SĐT này đã hết hiệu lực!');
        return;
      }

      lastGeneratedDemoOtp = found.otp;
      if (helperEl) {
        helperEl.innerHTML = `✓ SĐT <strong>${digits}</strong> hợp lệ (${escapeHtmlSafe(countdown.fullLabel)})! Vui lòng nhập mã xác minh 6 số do shop cấp qua Zalo để kích hoạt.`;
        helperEl.classList.remove('hidden');
      }
      showToast('Đã kiểm tra SĐT hợp lệ! Hãy nhập mã 6 số.');

      if (btn) {
        let sec = 25;
        btn.disabled = true;
        btn.classList.add('opacity-60');
        btn.textContent = `Đợi ${sec}s`;
        if (otpCooldownTimer) clearInterval(otpCooldownTimer);
        otpCooldownTimer = setInterval(() => {
          sec -= 1;
          if (sec <= 0) {
            clearInterval(otpCooldownTimer);
            btn.disabled = false;
            btn.classList.remove('opacity-60');
            btn.textContent = 'Gửi mã xác minh';
          } else {
            btn.textContent = `Đợi ${sec}s`;
          }
        }, 1000);
      }
    }

    function verifyCustomerLoginOtp() {
      const phoneInp = document.getElementById('cust-login-phone');
      const otpInp = document.getElementById('cust-login-otp');
      const digits = normalizePhoneDigits(phoneInp?.value || '');
      const otp = String(otpInp?.value || '').trim();

      if (digits.length < 9 || digits.length > 11) {
        showToast('Vui lòng nhập SĐT hợp lệ!');
        return;
      }
      if (otp.length !== 6) {
        showToast('Vui lòng nhập đủ 6 số xác minh!');
        return;
      }

      const list = getApprovedVipCustomers();
      const foundIdx = list.findIndex((c) => normalizePhoneDigits(c.phone) === digits);
      if (foundIdx === -1) {
        showToast('SĐT chưa được cấp quyền khách VIP! Vui lòng liên hệ Zalo Shop.');
        return;
      }
      const found = list[foundIdx];

      if (found.locked) {
        showToast('Tài khoản VIP này hiện đang tạm khóa! Vui lòng liên hệ Zalo Shop.');
        return;
      }

      if (getVipCountdownStatus(found).isExpired) {
        showToast('Tài khoản VIP này đã hết hạn! Vui lòng nhắn Zalo Shop để gia hạn.');
        return;
      }

      if (found.otpUsed || !found.otp) {
        showToast('Mã xác minh này đã được dùng trước đó! Vui lòng xin shop cấp mã mới.');
        return;
      }

      if (String(found.otp).trim() !== otp) {
        showToast('Mã xác minh 6 số chưa chính xác!');
        return;
      }

      list[foundIdx].otpUsed = true;
      list[foundIdx].usedAt = new Date().toLocaleString('vi-VN');
      saveApprovedVipCustomers(list);

      const sessionObj = {
        authenticated: true,
        phone: digits,
        name: found.name || 'Khách hàng VIP',
        loginAt: Date.now()
      };
      try {
        localStorage.setItem(STORAGE_KEYS.CUSTOMER_AUTH_SESSION, JSON.stringify(sessionObj));
      } catch (e) {}

      updateCustomerAuthUI();
      closeCustomerLoginModal();
      showToast(`🎉 Chào mừng ${sessionObj.name} đã mở khóa tài khoản VIP!`);
    }

    function logoutCustomerSession() {
      try {
        localStorage.removeItem(STORAGE_KEYS.CUSTOMER_AUTH_SESSION);
      } catch (e) {}
      updateCustomerAuthUI();
      closeCustomerLoginModal();
      if (isCustomerPreviewActive && !CUSTOMER_ALLOWED_GUEST_TABS.includes(currentInputMode)) {
        switchInputMode('home');
      }
      showToast('Đã đăng xuất tài khoản khách hàng');
    }

    function openCustomerLoginModal(reasonText = '') {
      const modal = document.getElementById('modal-customer-login');
      const reasonEl = document.getElementById('customer-login-reason');
      const loggedPanel = document.getElementById('customer-logged-in-panel');
      const formPanel = document.getElementById('customer-login-form-panel');
      const phoneDisp = document.getElementById('logged-in-phone-display');
      const countdownDisp = document.getElementById('logged-in-countdown-display');
      const helperEl = document.getElementById('customer-otp-helper-note');
      if (!modal) return;

      if (reasonEl && reasonText) {
        reasonEl.textContent = reasonText;
      } else if (reasonEl) {
        reasonEl.textContent = 'Chỉ khách đã đặt mua hàng tại shop mới có quyền mở khóa đầy đủ các tính năng kỹ thuật & Trợ lý AI.';
      }

      if (helperEl) helperEl.classList.add('hidden');
      const session = getCustomerAuthSession();
      if (session) {
        if (loggedPanel) loggedPanel.classList.remove('hidden');
        if (formPanel) formPanel.classList.add('hidden');
        if (phoneDisp) phoneDisp.textContent = `${session.phone} (${session.name || 'VIP'})`;
        if (countdownDisp && session.countdown) {
          countdownDisp.textContent = `⏳ Thời hạn VIP: ${session.countdown.fullLabel}`;
        }
      } else {
        if (loggedPanel) loggedPanel.classList.add('hidden');
        if (formPanel) formPanel.classList.remove('hidden');
        const otpInp = document.getElementById('cust-login-otp');
        if (otpInp) otpInp.value = '';
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeCustomerLoginModal() {
      const modal = document.getElementById('modal-customer-login');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function updateCustomerAuthUI() {
      const session = getCustomerAuthSession();
      const isAuthed = Boolean(session);

      const headerIcon = document.getElementById('customer-auth-header-icon');
      const headerLabel = document.getElementById('customer-auth-header-label');
      const cardTitle = document.getElementById('customer-auth-status-title');
      const cardSub = document.getElementById('customer-auth-status-sub');
      const countdownBadge = document.getElementById('customer-auth-countdown-badge');
      const cardBtn = document.getElementById('btn-customer-auth-card');
      const installShareRow = document.getElementById('customer-install-share-row');
      const powerLbl = document.getElementById('tab-power-label');
      const knowLbl = document.getElementById('tab-knowledge-label');
      const pricingTabBtn = document.getElementById('tab-detailed');
      const navGrid = document.getElementById('bottom-nav-grid');

      if (installShareRow) installShareRow.classList.toggle('hidden', !isCustomerPreviewActive);
      if (pricingTabBtn) pricingTabBtn.classList.toggle('hidden', isCustomerPreviewActive);
      if (navGrid) {
        navGrid.classList.toggle('grid-cols-5', isCustomerPreviewActive);
        navGrid.classList.toggle('grid-cols-6', !isCustomerPreviewActive);
      }

      if (isAuthed) {
        const cd = session.countdown || { shortLabel: 'VIP', fullLabel: 'Đang hoạt động' };
        if (headerIcon) headerIcon.textContent = '👑';
        if (headerLabel) headerLabel.textContent = cd.isLifetime ? 'VIP' : cd.shortLabel;
        if (cardTitle) cardTitle.textContent = `👑 Khách VIP: ${session.name || session.phone}`;
        if (cardSub) cardSub.textContent = `SĐT ${session.phone}`;
        if (countdownBadge) {
          countdownBadge.textContent = `⏳ ${cd.fullLabel}`;
          countdownBadge.classList.remove('hidden');
        }
        if (cardBtn) cardBtn.textContent = 'Tài khoản';
        if (powerLbl) powerLbl.textContent = 'Công suất';
        if (knowLbl) knowLbl.textContent = 'Kiến thức';
      } else {
        if (headerIcon) headerIcon.textContent = '🔑';
        if (headerLabel) headerLabel.textContent = 'Đăng nhập VIP';
        if (cardTitle) cardTitle.textContent = '🔒 Chế độ xem cơ bản (Chưa đăng nhập VIP)';
        if (cardSub) cardSub.textContent = 'Đăng nhập VIP bằng SĐT mua hàng để mở khóa Công suất, Kiến thức & Trợ lý AI';
        if (countdownBadge) countdownBadge.classList.add('hidden');
        if (cardBtn) cardBtn.textContent = 'Đăng nhập VIP';
        if (powerLbl) powerLbl.textContent = isCustomerPreviewActive ? 'Công suất 🔒' : 'Công suất';
        if (knowLbl) knowLbl.textContent = isCustomerPreviewActive ? 'Kiến thức 🔒' : 'Kiến thức';
      }
    }

    function startVipCountdownTicker() {
      if (vipCountdownTicker) clearInterval(vipCountdownTicker);
      vipCountdownTicker = setInterval(() => {
        if (isCustomerPreviewActive) {
          updateCustomerAuthUI();
        }
        const vipModal = document.getElementById('modal-vip-customers');
        if (vipModal && !vipModal.classList.contains('hidden')) {
          renderVipCustomersList();
        }
      }, 30000);
    }

    function toggleCustomerPreview(enable) {
      if (isPermanentCustomerMode && !enable) return;
      isCustomerPreviewActive = Boolean(enable);
      applyCustomerViewMode();
      if (isCustomerPreviewActive && !CUSTOMER_ALLOWED_GUEST_TABS.includes(currentInputMode) && !getCustomerAuthSession()) {
        switchInputMode('home');
      } else {
        switchInputMode(currentInputMode);
      }
      showToast(isCustomerPreviewActive ? '👁️ Đang xem giao diện App Khách hàng' : 'Đã quay lại giao diện Shop');
    }

    function applyCustomerViewMode() {
      const previewBanner = document.getElementById('customer-preview-banner');
      const custHeader = document.getElementById('customer-header-actions');
      const adminHeader = document.getElementById('admin-header-actions');
      const chatZaloBtn = document.getElementById('btn-customer-chat-zalo');
      const installShareRow = document.getElementById('customer-install-share-row');
      const authStatusCard = document.getElementById('customer-auth-status-card');
      const machineHelperHome = document.getElementById('home-customer-machine-helper');
      const custAppCard = document.getElementById('home-customer-app-card');
      const utilityCard = document.getElementById('home-utility-card');
      const editStoreBtn = document.getElementById('btn-edit-store-info');
      const editQrBtn = document.getElementById('btn-edit-qr-info');
      const machineAssistPin = document.getElementById('customer-machine-assistant-card');
      const addPriceBtn = document.getElementById('btn-add-price-item');
      const addProdBtn = document.getElementById('btn-add-product-item');
      const addKnowBtn = document.getElementById('btn-add-knowledge-item');
      const aiFab = document.getElementById('btn-ai-chat-fab');
      const profitRulesBtn = document.getElementById('btn-open-profit-rules');

      const lockIcon = document.getElementById('edit-lock-icon');
      const lockLabel = document.getElementById('edit-lock-label');
      const homeLockStatus = document.getElementById('home-lock-status-text');
      const passStatusLbl = document.getElementById('pass-status-label');

      if (lockIcon) lockIcon.textContent = isQuickEditLocked ? '🔒' : '🔓';
      if (lockLabel) lockLabel.textContent = isQuickEditLocked ? 'Khóa' : 'Mở';
      if (homeLockStatus) homeLockStatus.textContent = isQuickEditLocked ? '🔒 Đang khóa sửa' : '🔓 Đang mở sửa';
      if (passStatusLbl) passStatusLbl.textContent = getSavedEditPassword() ? 'Đã đặt mật khẩu' : 'Chưa đặt mật khẩu';

      if (isCustomerPreviewActive) {
        if (previewBanner) previewBanner.classList.toggle('hidden', isPermanentCustomerMode);
        if (custHeader) custHeader.classList.remove('hidden');
        if (adminHeader) adminHeader.classList.add('hidden');
        if (chatZaloBtn) chatZaloBtn.classList.remove('hidden');
        if (installShareRow) installShareRow.classList.remove('hidden');
        if (authStatusCard) authStatusCard.classList.remove('hidden');
        if (machineHelperHome) machineHelperHome.classList.remove('hidden');
        if (custAppCard) custAppCard.classList.add('hidden');
        if (utilityCard) utilityCard.classList.add('hidden');
        if (editStoreBtn) editStoreBtn.classList.add('hidden');
        if (editQrBtn) editQrBtn.classList.add('hidden');
        if (machineAssistPin) machineAssistPin.classList.remove('hidden');
        if (addPriceBtn) addPriceBtn.classList.add('hidden');
        if (addProdBtn) addProdBtn.classList.add('hidden');
        if (addKnowBtn) addKnowBtn.classList.add('hidden');
        if (aiFab) aiFab.classList.remove('hidden');
        if (profitRulesBtn) profitRulesBtn.classList.add('hidden');
      } else {
        if (previewBanner) previewBanner.classList.add('hidden');
        if (custHeader) custHeader.classList.add('hidden');
        if (adminHeader) adminHeader.classList.remove('hidden');
        if (chatZaloBtn) chatZaloBtn.classList.add('hidden');
        if (installShareRow) installShareRow.classList.add('hidden');
        if (authStatusCard) authStatusCard.classList.add('hidden');
        if (machineHelperHome) machineHelperHome.classList.add('hidden');
        if (custAppCard) custAppCard.classList.remove('hidden');
        if (utilityCard) utilityCard.classList.remove('hidden');
        if (editStoreBtn) editStoreBtn.classList.toggle('hidden', isQuickEditLocked);
        if (editQrBtn) editQrBtn.classList.toggle('hidden', isQuickEditLocked);
        if (machineAssistPin) machineAssistPin.classList.add('hidden');
        if (addPriceBtn) addPriceBtn.classList.toggle('hidden', isQuickEditLocked);
        if (addProdBtn) addProdBtn.classList.toggle('hidden', isQuickEditLocked);
        if (addKnowBtn) addKnowBtn.classList.toggle('hidden', isQuickEditLocked);
        if (aiFab) aiFab.classList.add('hidden');
        if (profitRulesBtn) profitRulesBtn.classList.toggle('hidden', isQuickEditLocked);
      }

      updateHeaderPresetButtonVisibility();
      updateCustomerAuthUI();
      updateCustomerCartUI();
      renderHomeFaqCard();
      renderPriceListCards();
      renderProductList();
      renderKnowledgeList();
    }

    function updateHeaderPresetButtonVisibility() {
      const btn = document.getElementById('btn-open-presets');
      if (!btn) return;
      const show = !isCustomerPreviewActive && !isQuickEditLocked && (currentInputMode === 'detailed' || currentInputMode === 'power');
      btn.classList.toggle('hidden', !show);
    }

    function switchInputMode(mode) {
      if (isCustomerPreviewActive && mode === 'detailed') {
        mode = 'home';
      }
      if (isCustomerPreviewActive && !CUSTOMER_ALLOWED_GUEST_TABS.includes(mode) && !getCustomerAuthSession()) {
        openCustomerLoginModal('Tính năng này dành riêng cho khách đã đặt mua hàng tại shop. Vui lòng đăng nhập VIP bằng SĐT để mở khóa!');
        return;
      }

      currentInputMode = mode;
      const sections = ['home', 'detailed', 'power', 'pricelist', 'products', 'knowledge'];
      sections.forEach((sec) => {
        const el = document.getElementById(`section-${sec}`);
        const tabBtn = document.getElementById(`tab-${sec}`);
        const isActive = sec === mode;
        if (el) el.classList.toggle('hidden', !isActive);
        if (tabBtn) {
          tabBtn.classList.toggle('nav-tab-active', isActive);
          tabBtn.classList.toggle('font-extrabold', isActive);
          tabBtn.classList.toggle('text-slate-500', !isActive);
          tabBtn.classList.toggle('font-bold', !isActive);
        }
      });

      const multiBar = document.getElementById('price-multi-bar');
      if (multiBar) {
        if (!isCustomerPreviewActive && mode === 'pricelist' && selectedPriceIds.size > 0) {
          multiBar.classList.remove('hidden');
        } else {
          multiBar.classList.add('hidden');
        }
      }

      updateHeaderPresetButtonVisibility();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderAllPresetButtons() {
      const map = [
        { key: 'cellPrice', inputId: 'input-cell-price', fn: 'recalculateAll' },
        { key: 'shellBmsPrice', inputId: 'input-shell-bms-price', fn: 'recalculateAll' },
        { key: 'shippingPrice', inputId: 'input-shipping-price', fn: 'recalculateAll' },
        { key: 'powerMah', inputId: 'input-power-mah', fn: 'recalculatePower' },
        { key: 'powerAmp', inputId: 'input-power-amp', fn: 'recalculatePower' },
        { key: 'powerLoad', inputId: 'input-power-load', fn: 'recalculatePower' }
      ];
      map.forEach((m) => {
        const box = document.getElementById(`presets-${m.key}`);
        if (!box) return;
        const items = userPresets[m.key] || [];
        box.innerHTML = items
          .map(
            (it) => `
            <button
              type="button"
              onclick="applyPresetValue('${m.inputId}', ${Number(it.value) || 0}, '${m.fn}')"
              class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 active:scale-95 text-slate-700 font-extrabold text-[11px] transition"
            >
              ${escapeHtmlSafe(it.label)}
            </button>
          `
          )
          .join('');
      });
    }

    function applyPresetValue(inputId, val, fnName) {
      const el = document.getElementById(inputId);
      if (el) el.value = val;
      if (fnName === 'recalculatePower') recalculatePower();
      else recalculateAll();
    }

    function triggerInstallCustomerApp() {
      const ua = navigator.userAgent || '';
      const isInAppWebview = /Zalo|FBAN|FBAV|Instagram|Line|TikTok/i.test(ua);
      const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

      if (isStandalone) {
        showToast('✓ App NTT Store đã mở ở chế độ ứng dụng rồi!');
        return;
      }

      if (deferredInstallPrompt && !isInAppWebview) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice
          .then((choiceResult) => {
            if (choiceResult && choiceResult.outcome === 'accepted') {
              showToast('🎉 Đang cài đặt App NTT Store lên màn hình chính...');
            } else {
              openInstallGuideModalWithNote('Bạn vừa hủy lời nhắc cài đặt nhanh. Có thể làm theo hướng dẫn dưới đây bất cứ lúc nào:');
            }
          })
          .catch(() => {
            openInstallGuideModalWithNote('');
          })
          .finally(() => {
            deferredInstallPrompt = null;
          });
        return;
      }

      if (isInAppWebview) {
        openInstallGuideModalWithNote('⚠️ Bạn đang mở link bên trong ứng dụng chat (Zalo/FB...). Hãy mở bằng Chrome hoặc Safari để cài đặt App!');
        return;
      }

      if (isIos) {
        openInstallGuideModalWithNote('📱 Trên iPhone/iPad (Safari), hãy bấm nút Chia sẻ rồi chọn "Thêm vào MH chính".');
        return;
      }

      openInstallGuideModalWithNote('ℹ️ Trình duyệt chưa hiện nút cài tự động cho link này. Làm theo bước dưới đây để thêm nhanh ra màn hình chính:');
    }

    function openInstallGuideModalWithNote(noteText) {
      const alertBox = document.getElementById('install-guide-auto-alert');
      if (alertBox) {
        if (noteText) {
          alertBox.textContent = noteText;
          alertBox.classList.remove('hidden');
        } else {
          alertBox.textContent = '';
          alertBox.classList.add('hidden');
        }
      }
      const modal = document.getElementById('modal-install-guide');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    }

    function closeInstallGuideModal() {
      const modal = document.getElementById('modal-install-guide');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function setupPwaManifestAndWorker() {
      try {
        const customLogo = (storeInfo && storeInfo.logoUrl) ? storeInfo.logoUrl.trim() : '';
        if (customLogo) {
          const favEl = document.getElementById('ntt-favicon-link');
          const appleEl = document.getElementById('ntt-apple-touch-icon');
          if (favEl) favEl.href = customLogo;
          if (appleEl) appleEl.href = customLogo;
        }

        if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
          let isReloadingForUpdate = false;
          navigator.serviceWorker.addEventListener('controllerchange', function () {
            if (isReloadingForUpdate) return;
            isReloadingForUpdate = true;
            window.location.reload();
          });

          navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
            reg.update();
            document.addEventListener('visibilitychange', function () {
              if (document.visibilityState === 'visible') {
                reg.update();
              }
            });
          }).catch(function() {});
        }
      } catch (e) {}
    }

    function toggleSelectPriceItem(id) {
      if (selectedPriceIds.has(id)) selectedPriceIds.delete(id);
      else selectedPriceIds.add(id);

      const bar = document.getElementById('price-multi-bar');
      const countEl = document.getElementById('price-selected-count');
      if (countEl) countEl.textContent = selectedPriceIds.size;
      if (bar) {
        if (!isCustomerPreviewActive && currentInputMode === 'pricelist' && selectedPriceIds.size > 0) {
          bar.classList.remove('hidden');
        } else {
          bar.classList.add('hidden');
        }
      }
      renderPriceListCards();
    }

    function clearSelectedPriceItems() {
      selectedPriceIds.clear();
      const bar = document.getElementById('price-multi-bar');
      if (bar) bar.classList.add('hidden');
      renderPriceListCards();
    }

    function copySelectedPriceItems() {
      const chosen = storePriceList.filter((it) => selectedPriceIds.has(it.id));
      if (chosen.length === 0) return;
      const lines = chosen.map(
        (it, idx) =>
          `${idx + 1}. Pin ${it.group} ${normalizeCellLabel(it.cells)} [${it.tier}] (${it.capacity} - Xả ${it.discharge}): ${formatVND(it.price)}`
      );
      const msg = `⚡ BÁO GIÁ PIN ${storeInfo.name || 'NTT STORE'}\n${lines.join('\n')}\n• Bảo hành 06 tháng • Cell mới chính hãng`;
      copyTextToClipboard(msg, 'Đã copy danh sách giá đã chọn!');
      openManualCopyModal(msg, 'Báo giá gộp nhiều cấu hình');
    }

    function selectDetailedSeries(s) {
      detailedSeriesS = Math.max(1, Number(s) || 5);
      const customSInp = document.getElementById('input-detailed-series');
      if (customSInp) customSInp.value = '';
      document.querySelectorAll('.dseries-btn').forEach((btn) => {
        const v = Number(btn.getAttribute('data-dseries'));
        if (v === detailedSeriesS) {
          btn.classList.add('btn-primary-gradient');
          btn.classList.remove('bg-slate-100', 'text-slate-700');
        } else {
          btn.classList.remove('btn-primary-gradient');
          btn.classList.add('bg-slate-100', 'text-slate-700');
        }
      });

      const customCellInp = document.getElementById('input-cell-qty');
      if (!customCellInp || !customCellInp.value) {
        const p = detailedParallelP || 1;
        detailedCellCount = detailedSeriesS * p;
      }
      renderDetailedSeriesAndParallelUI();
      recalculateAll();
    }

    function onCustomDetailedSeriesInput() {
      const val = parseInt(document.getElementById('input-detailed-series')?.value, 10);
      if (val > 0) {
        detailedSeriesS = val;
        document.querySelectorAll('.dseries-btn').forEach((btn) => {
          btn.classList.remove('btn-primary-gradient');
          btn.classList.add('bg-slate-100', 'text-slate-700');
        });
        const customCellInp = document.getElementById('input-cell-qty');
        if (!customCellInp || !customCellInp.value) {
          const p = detailedParallelP || 1;
          detailedCellCount = detailedSeriesS * p;
        }
        renderDetailedSeriesAndParallelUI();
      }
      recalculateAll();
    }

    function selectDetailedParallel(p) {
      detailedParallelP = Math.max(1, Number(p) || 1);
      detailedCellCount = (detailedSeriesS || 5) * detailedParallelP;
      const customInp = document.getElementById('input-cell-qty');
      if (customInp) customInp.value = '';
      renderDetailedSeriesAndParallelUI();
      recalculateAll();
    }

    function renderDetailedSeriesAndParallelUI() {
      const s = detailedSeriesS || 5;
      const nominalVolt = +(s * 3.7).toFixed(1);
      const maxVolt = +(s * 4.2).toFixed(1);
      const voltDisplay = s === 5 ? '21V' : `${maxVolt}V`;

      const seriesHint = document.getElementById('detailed-series-pack-hint');
      if (seriesHint) {
        seriesHint.textContent = `Hệ ${s}S (${voltDisplay} / ${nominalVolt}V) • 1P = ${s} Cell`;
      }

      const parallelBox = document.getElementById('detailed-parallel-buttons');
      if (parallelBox) {
        parallelBox.innerHTML = [1, 2, 3, 4, 5]
          .map((pVal) => {
            const cells = s * pVal;
            const isActive = detailedParallelP === pVal && !(document.getElementById('input-cell-qty')?.value);
            return `<button type="button" data-dparallel="${pVal}" onclick="selectDetailedParallel(${pVal})" class="dparallel-btn h-9 rounded-xl ${isActive ? 'btn-primary-gradient' : 'bg-slate-100 text-slate-700'} font-extrabold text-[11px] transition">${pVal}P (${cells}C)</button>`;
          })
          .join('');
      }

      const effectiveP = +(detailedCellCount / s).toFixed(2);
      const pBadge = document.getElementById('detailed-parallel-badge');
      if (pBadge) {
        pBadge.textContent = `${effectiveP}P • ${detailedCellCount} Cell`;
      }
    }

    function selectDetailedCellCount(qty) {
      const s = detailedSeriesS || 5;
      detailedCellCount = Number(qty) || s;
      detailedParallelP = Math.max(1, Math.round(detailedCellCount / s));
      const customInp = document.getElementById('input-cell-qty');
      if (customInp) customInp.value = '';
      renderDetailedSeriesAndParallelUI();
      recalculateAll();
    }

    function onCustomCellQtyInput() {
      const val = parseInt(document.getElementById('input-cell-qty')?.value, 10);
      if (val > 0) {
        detailedCellCount = val;
        detailedParallelP = 0;
        renderDetailedSeriesAndParallelUI();
      }
      recalculateAll();
    }

    function computeProfitMarginByRules(rulesObj, cellPrice, seriesS, cellQty) {
      const rules = rulesObj || profitRules || DEFAULT_PROFIT_RULES;
      const tiers = Array.isArray(rules.tiers) && rules.tiers.length > 0 ? rules.tiers : DEFAULT_PROFIT_RULES.tiers;

      const bounded = tiers.filter((t) => Number(t.maxCellPrice) > 0).sort((a, b) => Number(a.maxCellPrice) - Number(b.maxCellPrice));
      const fallbackTier = tiers.find((t) => Number(t.maxCellPrice) <= 0) || bounded[bounded.length - 1] || { margin: 25 };

      let baseMargin = Number(fallbackTier.margin) || 25;
      for (let i = 0; i < bounded.length; i++) {
        if (cellPrice <= Number(bounded[i].maxCellPrice)) {
          baseMargin = Number(bounded[i].margin) || 0;
          break;
        }
      }

      const s = Math.max(1, Number(seriesS) || 5);
      const qty = Math.max(1, Number(cellQty) || s);
      const parallelCount = Math.max(1, Math.floor(qty / s));

      const customSeriesList = Array.isArray(rules.seriesReductions) ? rules.seriesReductions : [];
      const customSeriesRule = customSeriesList.find((sr) => Number(sr.seriesS) === s);
      const stepRed = customSeriesRule !== undefined
        ? Number(customSeriesRule.reductionPerP)
        : Number(rules.reductionPerP);
      const redPerP = isNaN(stepRed) ? 1 : stepRed;
      const minM = isNaN(Number(rules.minMargin)) ? 10 : Number(rules.minMargin);

      const reduction = +(Math.max(0, parallelCount - 1) * redPerP).toFixed(2);
      const effectiveMargin = Math.max(minM, +(baseMargin - reduction).toFixed(2));

      return {
        baseMargin,
        parallelCount,
        redPerP,
        hasCustomSeriesRule: customSeriesRule !== undefined,
        reduction,
        effectiveMargin
      };
    }

    function openProfitRulesModal() {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-profit-rules');
      if (!modal) return;
      draftProfitRules = JSON.parse(JSON.stringify(profitRules || DEFAULT_PROFIT_RULES));
      if (!Array.isArray(draftProfitRules.seriesReductions)) {
        draftProfitRules.seriesReductions = [];
      }
      const stepInp = document.getElementById('edit-profit-step-reduction');
      const minInp = document.getElementById('edit-profit-min-margin');
      if (stepInp) stepInp.value = draftProfitRules.reductionPerP ?? 1;
      if (minInp) minInp.value = draftProfitRules.minMargin ?? 10;

      const simS = document.getElementById('sim-profit-s');
      const simPrice = document.getElementById('sim-profit-cell-price');
      const simQty = document.getElementById('sim-profit-qty');
      if (simS && [1, 2, 3, 4, 5].includes(detailedSeriesS)) simS.value = String(detailedSeriesS);
      const curCellPrice = parseFloat(document.getElementById('input-cell-price')?.value) || 0;
      if (simPrice && curCellPrice > 0) simPrice.value = curCellPrice;
      if (simQty && detailedCellCount > 0) simQty.value = detailedCellCount;

      renderDraftProfitTiersList();
      renderDraftSeriesStepRulesList();
      updateProfitRuleSimulator();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeProfitRulesModal() {
      const modal = document.getElementById('modal-profit-rules');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function renderDraftProfitTiersList() {
      const box = document.getElementById('draft-profit-tiers-list');
      if (!box || !draftProfitRules) return;
      const tiers = Array.isArray(draftProfitRules.tiers) ? draftProfitRules.tiers : [];
      box.innerHTML = tiers
        .map((t, idx) => {
          const isLastFallback = Number(t.maxCellPrice) <= 0 && idx === tiers.length - 1;
          return `
            <div class="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
              <div class="flex-1">
                <div class="text-[9px] font-bold text-slate-400 mb-0.5">${isLastFallback ? 'Mức còn lại (Giá cao hơn)' : 'Giá 1 Cell tối đa (đ)'}</div>
                <input
                  type="number"
                  step="1000"
                  min="0"
                  value="${Number(t.maxCellPrice) || 0}"
                  placeholder="0 = mức cao nhất còn lại"
                  oninput="draftProfitRules.tiers[${idx}].maxCellPrice = Number(this.value) || 0; updateProfitRuleSimulator();"
                  class="w-full h-8 px-2 rounded-lg bg-slate-50 border border-slate-200 font-extrabold text-slate-900 text-[11px]"
                />
              </div>
              <div class="w-20">
                <div class="text-[9px] font-bold text-slate-400 mb-0.5">Lãi gốc (%)</div>
                <input
                  type="number"
                  step="1"
                  min="0"
                  max="200"
                  value="${Number(t.margin) || 0}"
                  oninput="draftProfitRules.tiers[${idx}].margin = Number(this.value) || 0; updateProfitRuleSimulator();"
                  class="w-full h-8 px-2 rounded-lg bg-sky-50 border border-sky-200 font-black text-sky-800 text-[11px]"
                />
              </div>
              ${
                tiers.length > 1
                  ? `<button type="button" onclick="removeDraftProfitTier(${idx})" class="mt-3 w-7 h-8 rounded-lg bg-rose-50 text-rose-600 font-black text-xs flex items-center justify-center">×</button>`
                  : ''
              }
            </div>
          `;
        })
        .join('');
    }

    function addDraftProfitTier() {
      if (!draftProfitRules) return;
      if (!Array.isArray(draftProfitRules.tiers)) draftProfitRules.tiers = [];
      draftProfitRules.tiers.splice(Math.max(0, draftProfitRules.tiers.length - 1), 0, {
        maxCellPrice: 40000,
        margin: 32
      });
      renderDraftProfitTiersList();
      updateProfitRuleSimulator();
    }

    function renderDraftSeriesStepRulesList() {
      const box = document.getElementById('draft-series-step-rules-list');
      if (!box || !draftProfitRules) return;
      const list = Array.isArray(draftProfitRules.seriesReductions) ? draftProfitRules.seriesReductions : [];
      if (list.length === 0) {
        box.innerHTML = '<div class="p-2 rounded-xl bg-white/80 border border-indigo-200/70 text-[10px] font-semibold text-slate-500">Chưa có quy luật riêng. Bấm <strong>+ Quy luật hệ S</strong> ở trên để đặt mức giảm riêng (VD: 4S 16.8V giảm 2.5% hoặc 3%).</div>';
        return;
      }
      const seriesOptions = [
        { s: 1, label: '1S (3.7V)' },
        { s: 2, label: '2S (7.4V)' },
        { s: 3, label: '3S (12.6V)' },
        { s: 4, label: '4S (16.8V)' },
        { s: 5, label: '5S (21V)' },
        { s: 6, label: '6S (25.2V)' },
        { s: 7, label: '7S (29.4V)' },
        { s: 10, label: '10S (36V/42V)' }
      ];
      box.innerHTML = list
        .map((item, idx) => {
          const curS = Number(item.seriesS) || 4;
          const optsHtml = seriesOptions
            .map((o) => `<option value="${o.s}" ${o.s === curS ? 'selected' : ''}>Hệ ${o.label}</option>`)
            .join('');
          return `
            <div class="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-indigo-200">
              <div class="flex-1">
                <div class="text-[9px] font-bold text-slate-400 mb-0.5">Áp dụng cho hệ</div>
                <select
                  onchange="draftProfitRules.seriesReductions[${idx}].seriesS = Number(this.value) || 4; updateProfitRuleSimulator();"
                  class="w-full h-8 px-2 rounded-lg bg-slate-50 border border-slate-200 font-extrabold text-slate-900 text-[11px]"
                >
                  ${optsHtml}
                </select>
              </div>
              <div class="w-24">
                <div class="text-[9px] font-bold text-slate-400 mb-0.5">+1P giảm (%)</div>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="20"
                  value="${Number(item.reductionPerP) ?? 2}"
                  oninput="draftProfitRules.seriesReductions[${idx}].reductionPerP = Number(this.value) || 0; updateProfitRuleSimulator();"
                  class="w-full h-8 px-2 rounded-lg bg-indigo-50 border border-indigo-200 font-black text-indigo-800 text-[11px]"
                />
              </div>
              <button type="button" onclick="removeDraftSeriesStepRule(${idx})" class="mt-3 w-7 h-8 rounded-lg bg-rose-50 text-rose-600 font-black text-xs flex items-center justify-center">×</button>
            </div>
          `;
        })
        .join('');
    }

    function addDraftSeriesStepRule() {
      if (!draftProfitRules) return;
      if (!Array.isArray(draftProfitRules.seriesReductions)) draftProfitRules.seriesReductions = [];
      const used = new Set(draftProfitRules.seriesReductions.map((x) => Number(x.seriesS)));
      const nextS = [4, 3, 5, 2, 1, 6, 7].find((s) => !used.has(s)) || 4;
      draftProfitRules.seriesReductions.push({ seriesS: nextS, reductionPerP: 2.5 });
      renderDraftSeriesStepRulesList();
      updateProfitRuleSimulator();
    }

    function removeDraftSeriesStepRule(idx) {
      if (!draftProfitRules || !Array.isArray(draftProfitRules.seriesReductions)) return;
      draftProfitRules.seriesReductions.splice(idx, 1);
      renderDraftSeriesStepRulesList();
      updateProfitRuleSimulator();
    }

    function removeDraftProfitTier(idx) {
      if (!draftProfitRules || draftProfitRules.tiers.length <= 1) return;
      draftProfitRules.tiers.splice(idx, 1);
      renderDraftProfitTiersList();
      updateProfitRuleSimulator();
    }

    function updateProfitRuleSimulator() {
      const resBox = document.getElementById('sim-profit-result-box');
      if (!resBox || !draftProfitRules) return;
      const stepRed = Number(document.getElementById('edit-profit-step-reduction')?.value);
      const minM = Number(document.getElementById('edit-profit-min-margin')?.value);
      draftProfitRules.reductionPerP = isNaN(stepRed) ? 1 : stepRed;
      draftProfitRules.minMargin = isNaN(minM) ? 10 : minM;

      const s = Number(document.getElementById('sim-profit-s')?.value) || 5;
      const cellP = Number(document.getElementById('sim-profit-cell-price')?.value) || 0;
      const qty = Number(document.getElementById('sim-profit-qty')?.value) || s;

      const calc = computeProfitMarginByRules(draftProfitRules, cellP, s, qty);
      const ruleTag = calc.hasCustomSeriesRule ? `quy luật riêng ${calc.redPerP}%/P` : `mặc định ${calc.redPerP}%/P`;
      resBox.innerHTML = `Hệ ${s}S • ${qty} Cell (= <span class="text-indigo-700">${calc.parallelCount}P</span>, ${ruleTag}): Mốc gốc <strong>${calc.baseMargin}%</strong> ${calc.reduction > 0 ? `- <strong>${calc.reduction}%</strong> (${calc.parallelCount - 1} bậc P)` : '(1P giữ nguyên)'} = <span class="text-emerald-700 text-xs">${calc.effectiveMargin}%</span>`;
    }

    function resetProfitRulesToDefault() {
      draftProfitRules = JSON.parse(JSON.stringify(DEFAULT_PROFIT_RULES));
      const stepInp = document.getElementById('edit-profit-step-reduction');
      const minInp = document.getElementById('edit-profit-min-margin');
      if (stepInp) stepInp.value = draftProfitRules.reductionPerP;
      if (minInp) minInp.value = draftProfitRules.minMargin;
      renderDraftProfitTiersList();
      renderDraftSeriesStepRulesList();
      updateProfitRuleSimulator();
      showToast('Đã đưa quy luật về mặc định!');
    }

    function saveProfitRulesModal() {
      if (!draftProfitRules) return;
      const stepRed = Number(document.getElementById('edit-profit-step-reduction')?.value);
      const minM = Number(document.getElementById('edit-profit-min-margin')?.value);
      draftProfitRules.reductionPerP = isNaN(stepRed) ? 1 : stepRed;
      draftProfitRules.minMargin = isNaN(minM) ? 10 : minM;
      profitRules = JSON.parse(JSON.stringify(draftProfitRules));
      saveProfitRulesToStorage();
      recalculateAll();
      closeProfitRulesModal();
      showToast('✓ Đã lưu quy luật tính lãi!');
    }

    function clearSingleField(id) {
      const el = document.getElementById(id);
      if (el) el.value = '';
      recalculateAll();
    }

    function autoRoundTenThousand(amount) {
      const val = Number(amount) || 0;
      if (val <= 0) return 0;
      return Math.round(val / 10000) * 10000;
    }

    function recalculateAll() {
      const cellPrice = parseFloat(document.getElementById('input-cell-price')?.value) || 0;
      const shellBms = parseFloat(document.getElementById('input-shell-bms-price')?.value) || 0;
      const ship = parseFloat(document.getElementById('input-shipping-price')?.value) || 0;
      const s = detailedSeriesS || 5;
      const qty = detailedCellCount || s;

      const totalCost = cellPrice * qty + shellBms + ship;

      const marginInfo = computeProfitMarginByRules(profitRules, cellPrice, s, qty);
      const margin = marginInfo.effectiveMargin;

      const rawSell = totalCost > 0 ? totalCost * (1 + margin / 100) : 0;
      const sellingPrice = autoRoundTenThousand(rawSell);
      const netProfit = Math.max(0, sellingPrice - totalCost);

      lastCalculatedResult = {
        mode: 'detailed',
        seriesS: s,
        parallelP: marginInfo.parallelCount,
        cellCount: qty,
        totalCost,
        effectiveMargin: margin,
        sellingPrice,
        netProfit
      };

      const badge = document.getElementById('result-mode-badge');
      const tierHint = document.getElementById('detailed-margin-tier-hint');
      const sellEl = document.getElementById('result-selling-price');
      const profitEl = document.getElementById('result-net-profit');
      const costEl = document.getElementById('result-total-cost');
      const marginEl = document.getElementById('result-effective-margin');

      if (badge) badge.textContent = `${s}S ${marginInfo.parallelCount}P • ${qty} Cell`;
      if (tierHint) {
        tierHint.textContent = marginInfo.reduction > 0
          ? `Gốc ${marginInfo.baseMargin}% - ${marginInfo.reduction}% (${marginInfo.parallelCount}P) = ${margin}%`
          : `1P • Mốc lãi: ${margin}%`;
      }
      if (sellEl) sellEl.textContent = formatVND(sellingPrice);
      if (profitEl) profitEl.textContent = formatVND(netProfit);
      if (costEl) costEl.textContent = formatVND(totalCost);
      if (marginEl) marginEl.textContent = `${margin}%`;
    }

    function resetAllInputs() {
      ['input-cell-price', 'input-detailed-series', 'input-cell-qty', 'input-shell-bms-price', 'input-shipping-price', 'input-power-s', 'input-power-p', 'input-power-mah', 'input-power-amp', 'input-power-load', 'input-charge-ah', 'input-charge-amp'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.value = '';
          delete el.dataset.manualEdited;
        }
      });
      powerSeriesS = 0;
      powerParallelP = 0;
      document.querySelectorAll('.powers-btn, .powerp-btn').forEach((b) => {
        b.classList.remove('btn-primary-gradient');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      detailedParallelP = 1;
      selectDetailedSeries(5);
      recalculatePower();
      recalculateChargingTime();
      showToast('Đã đưa toàn bộ số liệu về 0');
    }

    function copyQuoteMessage() {
      const r = lastCalculatedResult;
      const msg = `⚡ BÁO GIÁ ĐÓNG PIN ${storeInfo.name || 'NTT STORE'}\n• Cấu hình: Hệ ${r.seriesS || 5}S (${r.parallelP || 1}P • ${r.cellCount} Cell mới chính hãng)\n• Giá hoàn thiện: ${formatVND(r.sellingPrice)}\n• Bảo hành 06 tháng • Cân áp chuẩn trước khi giao`;
      copyTextToClipboard(msg, 'Đã copy tin nhắn báo giá!');
    }

    function saveCurrentQuoteToHistory() {
      const r = lastCalculatedResult;
      if (!r.sellingPrice) {
        showToast('Chưa có số liệu để lưu đơn!');
        return;
      }
      quoteHistory.unshift({
        id: 'q_' + Date.now(),
        time: new Date().toLocaleString('vi-VN'),
        cellCount: r.cellCount,
        totalCost: r.totalCost,
        sellingPrice: r.sellingPrice,
        netProfit: r.netProfit
      });
      if (quoteHistory.length > 30) quoteHistory.length = 30;
      saveHistoryToStorage();
      updateHistoryBadge();
      showToast('✓ Đã lưu đơn vào Lịch sử!');
    }

    function updateHistoryBadge() {
      const badge = document.getElementById('history-badge');
      if (!badge) return;
      if (quoteHistory.length > 0) {
        badge.textContent = quoteHistory.length;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }

    function openHistoryModal() {
      const modal = document.getElementById('modal-history');
      const list = document.getElementById('history-list-container');
      if (!modal || !list) return;
      if (quoteHistory.length === 0) {
        list.innerHTML = '<div class="text-center py-6 text-slate-400 font-bold">Chưa có đơn báo giá nào được lưu.</div>';
      } else {
        list.innerHTML = quoteHistory
          .map(
            (h) => `
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
              <div>
                <div class="font-black text-slate-900">Khối ${h.cellCount} Cell • ${formatVND(h.sellingPrice)}</div>
                <div class="text-[10px] text-slate-500 font-semibold mt-0.5">Vốn: ${formatVND(h.totalCost)} • Lãi: ${formatVND(h.netProfit)} • ${escapeHtmlSafe(h.time)}</div>
              </div>
              <button type="button" onclick="copyTextToClipboard('Báo giá pin khối ${h.cellCount} Cell: ${formatVND(h.sellingPrice)}', 'Đã copy đơn!')" class="px-2.5 py-1.5 rounded-xl bg-sky-600 text-white font-extrabold text-[11px] shrink-0">Copy</button>
            </div>
          `
          )
          .join('');
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeHistoryModal() {
      const modal = document.getElementById('modal-history');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function clearAllHistory() {
      quoteHistory = [];
      saveHistoryToStorage();
      updateHistoryBadge();
      openHistoryModal();
      showToast('Đã xóa toàn bộ lịch sử');
    }

    function openPresetModal() {
      if (currentInputMode !== 'detailed' && currentInputMode !== 'power') return;
      const modal = document.getElementById('modal-presets');
      const body = document.getElementById('preset-modal-body');
      const titleEl = document.getElementById('preset-modal-title');
      if (!modal || !body) return;
      if (titleEl) {
        titleEl.textContent = currentInputMode === 'power'
          ? 'Cài đặt nút nhanh • Công suất'
          : 'Cài đặt nút nhanh • Định giá';
      }
      const groups = currentInputMode === 'power'
        ? [
            { key: 'powerMah', title: 'Dung lượng 1 Cell (mAh)' },
            { key: 'powerAmp', title: 'Dòng xả 1 Cell (A)' },
            { key: 'powerLoad', title: 'Công suất máy (W)' }
          ]
        : [
            { key: 'cellPrice', title: 'Giá 1 Cell (đ)' },
            { key: 'shellBmsPrice', title: 'Giá Vỏ + Mạch BMS (đ)' },
            { key: 'shippingPrice', title: 'Phí ship (đ)' }
          ];
      body.innerHTML = groups
        .map((g) => {
          const items = userPresets[g.key] || [];
          return `
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div class="font-extrabold text-slate-800">${g.title}</div>
              <div class="flex flex-wrap gap-1.5">
                ${items
                  .map(
                    (it, i) => `
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 font-bold text-slate-800">
                      ${escapeHtmlSafe(it.label)} (${it.value})
                      <button type="button" onclick="removePresetItem('${g.key}', ${i})" class="text-rose-500 font-black ml-1">×</button>
                    </span>
                  `
                  )
                  .join('')}
              </div>
              <div class="flex gap-1.5">
                <input type="text" id="new-plabel-${g.key}" placeholder="Nhãn (VD: 25k)" class="w-1/3 h-8 px-2 rounded-lg bg-white border border-slate-200 font-bold" />
                <input type="number" id="new-pval-${g.key}" placeholder="Giá trị số" class="flex-1 h-8 px-2 rounded-lg bg-white border border-slate-200 font-bold" />
                <button type="button" onclick="addPresetItem('${g.key}')" class="px-3 h-8 rounded-lg btn-primary-gradient font-extrabold">+ Thêm</button>
              </div>
            </div>
          `;
        })
        .join('');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function addPresetItem(key) {
      const lbl = (document.getElementById(`new-plabel-${key}`)?.value || '').trim();
      const val = Number(document.getElementById(`new-pval-${key}`)?.value);
      if (!lbl || isNaN(val)) {
        showToast('Nhập đủ nhãn và giá trị số!');
        return;
      }
      if (!Array.isArray(userPresets[key])) userPresets[key] = [];
      userPresets[key].push({ label: lbl, value: val });
      savePresetsToStorage();
      renderAllPresetButtons();
      openPresetModal();
    }

    function removePresetItem(key, idx) {
      if (!Array.isArray(userPresets[key])) return;
      userPresets[key].splice(idx, 1);
      savePresetsToStorage();
      renderAllPresetButtons();
      openPresetModal();
    }

    function resetPresetsToDefault() {
      userPresets = JSON.parse(JSON.stringify(DEFAULT_PRESETS));
      savePresetsToStorage();
      renderAllPresetButtons();
      openPresetModal();
      showToast('Đã khôi phục nút bấm gốc!');
    }

    function closePresetModal() {
      const modal = document.getElementById('modal-presets');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function openWarrantyModal() {
      const modal = document.getElementById('modal-warranty');
      if (!modal) return;
      const specInp = document.getElementById('bh-pack-spec');
      if (specInp && !specInp.value) {
        specInp.value = `Khối ${lastCalculatedResult.cellCount || 5} Cell • ${formatVND(lastCalculatedResult.sellingPrice || 0)}`;
      }
      renderWarrantyCanvas();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeWarrantyModal() {
      const modal = document.getElementById('modal-warranty');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function renderWarrantyCanvas() {
      const cvs = document.getElementById('warranty-canvas');
      if (!cvs) return;
      cvs.width = 640;
      cvs.height = 400;
      const ctx = cvs.getContext('2d');
      if (!ctx) return;

      const grad = ctx.createLinearGradient(0, 0, 640, 400);
      grad.addColorStop(0, '#0f172a');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 640, 400);

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 4;
      ctx.strokeRect(16, 16, 608, 368);

      ctx.fillStyle = '#fbbf24';
      ctx.font = '900 26px Inter, sans-serif';
      ctx.fillText((storeInfo.name || 'NTT STORE').toUpperCase(), 38, 62);

      ctx.fillStyle = '#e0f2fe';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText('PHIẾU XÁC NHẬN & BẢO HÀNH PIN 06 THÁNG', 38, 90);

      const custName = (document.getElementById('bh-customer-name')?.value || '').trim() || 'Quý khách hàng';
      const specText = (document.getElementById('bh-pack-spec')?.value || '').trim() || 'Pin máy công cụ';
      const dateStr = new Date().toLocaleDateString('vi-VN');

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 18px Inter, sans-serif';
      ctx.fillText(`Khách hàng: ${custName}`, 38, 150);
      ctx.fillText(`Cấu hình: ${specText}`, 38, 190);
      ctx.fillText(`Ngày kích hoạt: ${dateStr} (Bảo hành 06 tháng)`, 38, 230);
      ctx.fillText(`Hotline / Zalo: ${storeInfo.phone || '0900.000.000'}`, 38, 270);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 14px Inter, sans-serif';
      ctx.fillText('Cam kết Cell mới chính hãng • Cân áp chuẩn • Lỗi kỹ thuật đổi mới', 38, 342);
    }

    function downloadWarrantyImage() {
      const cvs = document.getElementById('warranty-canvas');
      if (!cvs) return;
      const a = document.createElement('a');
      a.download = `Phieu_Bao_Hanh_${Date.now()}.png`;
      a.href = cvs.toDataURL('image/png');
      a.click();
      showToast('Đã lưu ảnh phiếu bảo hành!');
    }

    function shareWarrantyImage() {
      downloadWarrantyImage();
      openStoreZaloChat();
    }

    function selectPowerSeries(s) {
      powerSeriesS = Number(s) || 0;
      const inp = document.getElementById('input-power-s');
      if (inp) inp.value = '';
      document.querySelectorAll('.powers-btn').forEach((b) => {
        const v = Number(b.getAttribute('data-powers'));
        b.classList.toggle('btn-primary-gradient', v === powerSeriesS);
        b.classList.toggle('bg-slate-100', v !== powerSeriesS);
        b.classList.toggle('text-slate-700', v !== powerSeriesS);
      });
      recalculatePower();
    }

    function selectPowerParallel(p) {
      powerParallelP = Number(p) || 0;
      const inp = document.getElementById('input-power-p');
      if (inp) inp.value = '';
      document.querySelectorAll('.powerp-btn').forEach((b) => {
        const v = Number(b.getAttribute('data-powerp'));
        b.classList.toggle('btn-primary-gradient', v === powerParallelP);
        b.classList.toggle('bg-slate-100', v !== powerParallelP);
        b.classList.toggle('text-slate-700', v !== powerParallelP);
      });
      recalculatePower();
    }

    function onCustomPowerSInput() {
      const v = parseInt(document.getElementById('input-power-s')?.value, 10);
      powerSeriesS = v > 0 ? v : 0;
      document.querySelectorAll('.powers-btn').forEach((b) => {
        b.classList.remove('btn-primary-gradient');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      recalculatePower();
    }

    function onCustomPowerPInput() {
      const v = parseInt(document.getElementById('input-power-p')?.value, 10);
      powerParallelP = v > 0 ? v : 0;
      document.querySelectorAll('.powerp-btn').forEach((b) => {
        b.classList.remove('btn-primary-gradient');
        b.classList.add('bg-slate-100', 'text-slate-700');
      });
      recalculatePower();
    }

    function clearPowerField(id) {
      const el = document.getElementById(id);
      if (el) el.value = '';
      if (id === 'input-power-s') powerSeriesS = 0;
      if (id === 'input-power-p') powerParallelP = 0;
      recalculatePower();
    }

    function recalculatePower() {
      const s = powerSeriesS || 0;
      const p = powerParallelP || 0;
      const mah = parseFloat(document.getElementById('input-power-mah')?.value) || 0;
      const ampPerCell = parseFloat(document.getElementById('input-power-amp')?.value) || 0;
      const loadW = parseFloat(document.getElementById('input-power-load')?.value) || 0;

      const totalCells = s * p;
      const nominalVolt = +(s * 3.6).toFixed(1);
      const maxVolt = +(s * 4.2).toFixed(1);
      const totalAh = +((mah * p) / 1000).toFixed(2);
      const totalWh = Math.round(nominalVolt * totalAh);
      const totalAmp = Math.round(ampPerCell * p);
      const maxWatt = Math.round(nominalVolt * totalAmp);

      const sumEl = document.getElementById('power-pack-summary');
      const stEl = document.getElementById('power-status-badge');
      const maxWEl = document.getElementById('power-max-watt');
      const maxAEl = document.getElementById('power-max-amp');
      const voltEl = document.getElementById('power-voltage-val');
      const capEl = document.getElementById('power-capacity-val');
      const runEl = document.getElementById('power-runtime-val');

      if (sumEl) sumEl.textContent = `${s}S • ${p}P (${totalCells} Cell)`;
      if (maxWEl) maxWEl.textContent = `${maxWatt.toLocaleString('vi-VN')} W`;
      if (maxAEl) maxAEl.textContent = `Dòng xả: ${totalAmp} A`;
      if (voltEl) voltEl.textContent = s > 0 ? `${nominalVolt}V (Đầy ${maxVolt}V)` : '0 V';
      if (capEl) capEl.textContent = `${totalAh}Ah • ${totalWh}Wh`;

      if (stEl) {
        if (maxWatt >= 1000) stEl.textContent = '🔥 Siêu khỏe (Tải nặng)';
        else if (maxWatt >= 500) stEl.textContent = '⚡ Khỏe (Khoan/Cắt)';
        else if (maxWatt > 0) stEl.textContent = '✓ Phù hợp bắt vít';
        else stEl.textContent = 'Chờ nhập số liệu';
      }

      if (runEl) {
        if (totalWh > 0 && loadW > 0) {
          const mins = Math.round((totalWh * 0.85 / loadW) * 60);
          runEl.textContent = mins >= 60 ? `~${Math.floor(mins / 60)} giờ ${mins % 60} phút` : `~${mins} phút chạy liên tục`;
        } else {
          runEl.textContent = '--';
        }
      }

      const ampPct = Math.min(100, Math.round((totalAmp / 90) * 100));
      const whPct = Math.min(100, Math.round((totalWh / 250) * 100));
      const barAmpLbl = document.getElementById('power-bar-amp-label');
      const barAmpFill = document.getElementById('power-bar-amp-fill');
      const barWhLbl = document.getElementById('power-bar-wh-label');
      const barWhFill = document.getElementById('power-bar-wh-fill');
      if (barAmpLbl) barAmpLbl.textContent = `${totalAmp}A / 90A`;
      if (barAmpFill) barAmpFill.style.width = `${ampPct}%`;
      if (barWhLbl) barWhLbl.textContent = `${totalWh}Wh / 250Wh`;
      if (barWhFill) barWhFill.style.width = `${whPct}%`;

      const chargeAhInp = document.getElementById('input-charge-ah');
      if (chargeAhInp && !chargeAhInp.dataset.manualEdited && totalAh > 0) {
        chargeAhInp.value = totalAh;
        recalculateChargingTime();
      }
    }

    function selectChargerAmp(amp) {
      const inp = document.getElementById('input-charge-amp');
      if (inp) inp.value = amp;
      recalculateChargingTime();
    }

    function recalculateChargingTime() {
      const ah = parseFloat(document.getElementById('input-charge-ah')?.value) || 0;
      const amp = parseFloat(document.getElementById('input-charge-amp')?.value) || 0;
      const resEl = document.getElementById('charge-time-result');
      const noteEl = document.getElementById('charge-safety-note');
      const badgeEl = document.getElementById('charge-safety-badge');

      if (ah <= 0 || amp <= 0) {
        if (resEl) resEl.textContent = '--';
        if (noteEl) noteEl.textContent = 'Nhập dung lượng (Ah) và dòng sạc (A)';
        if (badgeEl) badgeEl.textContent = 'Chờ nhập';
        return;
      }

      const hours = (ah / amp) * 1.15;
      const totalMins = Math.round(hours * 60);
      const h = Math.floor(totalMins / 60);
      const m = totalMins % 60;
      if (resEl) resEl.textContent = h > 0 ? `~${h}g ${m}p` : `~${m} phút`;

      const cRate = amp / ah;
      if (cRate > 1) {
        if (badgeEl) badgeEl.textContent = '⚠️ Sạc hơi nhanh';
        if (noteEl) noteEl.textContent = 'Dòng sạc lớn hơn 1C, nên theo dõi nhiệt độ pin khi sạc';
      } else {
        if (badgeEl) badgeEl.textContent = '✓ Dòng sạc chuẩn';
        if (noteEl) noteEl.textContent = 'Tốc độ sạc an toàn, giúp cân bằng cell và bền pin';
      }
    }

    function copyPowerSummary() {
      const sum = document.getElementById('power-pack-summary')?.textContent || '';
      const maxW = document.getElementById('power-max-watt')?.textContent || '';
      const maxA = document.getElementById('power-max-amp')?.textContent || '';
      const cap = document.getElementById('power-capacity-val')?.textContent || '';
      copyTextToClipboard(`⚡ Thông số khối pin ${sum}\n• Công suất tối đa: ${maxW} (${maxA})\n• Dung lượng: ${cap}`, 'Đã copy thông số kỹ thuật!');
    }

    function toggleAdvancedPinFilters() {
      const box = document.getElementById('advanced-pin-filters-box');
      if (box) box.classList.toggle('hidden');
    }

    function onPriceSearchInput(val) {
      priceSearchQuery = String(val || '').trim();
      const clr = document.getElementById('btn-clear-price-search');
      if (clr) clr.classList.toggle('hidden', !priceSearchQuery);
      renderPriceListCards();
    }

    function clearPriceSearch() {
      const inp = document.getElementById('input-search-price');
      if (inp) inp.value = '';
      onPriceSearchInput('');
    }

    function setPriceGroupFilter(g) {
      priceGroupFilter = g;
      renderPriceListCards();
    }

    function setPriceCellFilter(c) {
      priceCellFilter = c;
      renderPriceListCards();
    }

    function setPriceCapFilter(cap) {
      priceCapFilter = cap;
      renderPriceListCards();
    }

    function setPriceTierFilter(t) {
      priceTierFilter = t;
      renderPriceListCards();
    }

    function formatPriceGroupButtonLabel(g) {
      if (g === 'ALL') return 'Tất cả';
      if (g === '21V') return '21V (5S)';
      if (g === '16.8V') return '16.8V (4S)';
      if (g === '12.6V') return '12.6V (3S)';
      if (g === 'KHAC') return 'Khác';
      return g;
    }

    function renderDynamicPriceFilterPills() {
      const groupBox = document.getElementById('filter-group-pills');
      const cellBox = document.getElementById('filter-cell-pills');
      const capBox = document.getElementById('filter-cap-pills');
      const tierBox = document.getElementById('filter-tier-pills');

      const groupOrder = ['21V', '16.8V', '12.6V', 'KHAC'];
      const rawGroups = Array.from(new Set(storePriceList.map((it) => it.group).filter(Boolean)));
      rawGroups.sort((a, b) => {
        const ia = groupOrder.indexOf(a);
        const ib = groupOrder.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      const groups = ['ALL', ...rawGroups];
      if (!groups.includes(priceGroupFilter)) priceGroupFilter = 'ALL';

      const itemsByGroup = priceGroupFilter === 'ALL'
        ? storePriceList
        : storePriceList.filter((it) => it.group === priceGroupFilter);

      const cells = ['ALL', ...Array.from(new Set(itemsByGroup.map((it) => normalizeCellLabel(it.cells))))];
      if (!cells.includes(priceCellFilter)) priceCellFilter = 'ALL';

      const itemsByCell = priceCellFilter === 'ALL'
        ? itemsByGroup
        : itemsByGroup.filter((it) => normalizeCellLabel(it.cells) === priceCellFilter);

      const caps = ['ALL', ...Array.from(new Set(itemsByCell.map((it) => it.capacity).filter(Boolean)))];
      if (!caps.includes(priceCapFilter)) priceCapFilter = 'ALL';

      const tierOrder = ['Standard', 'Plus', 'Premium'];
      const rawTiers = Array.from(new Set(itemsByCell.map((it) => it.tier).filter(Boolean)));
      rawTiers.sort((a, b) => {
        const ia = tierOrder.indexOf(a);
        const ib = tierOrder.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
      const tiers = ['ALL', ...rawTiers];
      if (!tiers.includes(priceTierFilter)) priceTierFilter = 'ALL';

      if (groupBox) {
        groupBox.innerHTML = groups
          .map(
            (g) => `
            <button type="button" data-pgroup="${escapeHtmlSafe(g)}" onclick="setPriceGroupFilter('${escapeHtmlSafe(g)}')" class="pgroup-btn px-3 py-1.5 rounded-full ${priceGroupFilter === g ? 'btn-primary-gradient' : 'bg-slate-100 text-slate-700'} font-extrabold text-xs whitespace-nowrap transition">
              ${escapeHtmlSafe(formatPriceGroupButtonLabel(g))}
            </button>
          `
          )
          .join('');
      }

      if (cellBox) {
        cellBox.innerHTML = cells
          .map(
            (c) => `
            <button type="button" onclick="setPriceCellFilter('${escapeHtmlSafe(c)}')" class="px-3 py-1 rounded-full ${priceCellFilter === c ? 'btn-primary-gradient' : 'bg-slate-100 text-slate-700'} font-extrabold text-[11px] whitespace-nowrap transition">
              ${c === 'ALL' ? 'Tất cả' : escapeHtmlSafe(c)}
            </button>
          `
          )
          .join('');
      }

      if (capBox) {
        capBox.innerHTML = caps
          .map(
            (cap) => `
            <button type="button" onclick="setPriceCapFilter('${escapeHtmlSafe(cap)}')" class="px-3 py-1 rounded-full ${priceCapFilter === cap ? 'btn-primary-gradient' : 'bg-slate-100 text-slate-700'} font-extrabold text-[11px] whitespace-nowrap transition">
              ${cap === 'ALL' ? 'Tất cả' : escapeHtmlSafe(cap)}
            </button>
          `
          )
          .join('');
      }

      if (tierBox) {
        tierBox.innerHTML = tiers
          .map((t) => {
            const isActive = priceTierFilter === t;
            const ringCls = isActive ? 'ring-2 ring-slate-900' : '';
            if (t === 'ALL') {
              return `<button type="button" data-ptier="ALL" onclick="setPriceTierFilter('ALL')" class="ptier-btn ${ringCls} px-3 py-1.5 rounded-full bg-slate-900 text-white font-extrabold text-xs whitespace-nowrap transition">Tất cả</button>`;
            }
            if (t === 'Standard') {
              return `<button type="button" data-ptier="Standard" onclick="setPriceTierFilter('Standard')" class="ptier-btn ${ringCls} px-3 py-1.5 rounded-full bg-blue-50 text-blue-900 border border-blue-200 font-extrabold text-xs whitespace-nowrap transition">Standard</button>`;
            }
            if (t === 'Plus') {
              return `<button type="button" data-ptier="Plus" onclick="setPriceTierFilter('Plus')" class="ptier-btn ${ringCls} px-3 py-1.5 rounded-full bg-teal-50 text-teal-900 border border-teal-200 font-extrabold text-xs whitespace-nowrap transition">Plus</button>`;
            }
            if (t === 'Premium') {
              return `<button type="button" data-ptier="Premium" onclick="setPriceTierFilter('Premium')" class="ptier-btn ${ringCls} px-3 py-1.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 font-extrabold text-xs whitespace-nowrap transition">Premium</button>`;
            }
            return `<button type="button" data-ptier="${escapeHtmlSafe(t)}" onclick="setPriceTierFilter('${escapeHtmlSafe(t)}')" class="ptier-btn ${ringCls} px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-extrabold text-xs whitespace-nowrap transition">${escapeHtmlSafe(t)}</button>`;
          })
          .join('');
      }
    }

    function renderPriceListCards() {
      renderDynamicPriceFilterPills();
      const container = document.getElementById('price-list-container');
      if (!container) return;

      const qNorm = normalizeVietnameseText(priceSearchQuery);
      const filtered = storePriceList.filter((it) => {
        if (priceGroupFilter !== 'ALL' && it.group !== priceGroupFilter) return false;
        if (priceCellFilter !== 'ALL' && normalizeCellLabel(it.cells) !== priceCellFilter) return false;
        if (priceCapFilter !== 'ALL' && it.capacity !== priceCapFilter) return false;
        if (priceTierFilter !== 'ALL' && it.tier !== priceTierFilter) return false;
        if (machinePresetFilter !== 'ALL' && MACHINE_PRESET_CONFIG[machinePresetFilter]) {
          if (!MACHINE_PRESET_CONFIG[machinePresetFilter].match(it)) return false;
        }
        if (qNorm) {
          const hay = normalizeVietnameseText(`${it.group} ${it.cells} ${it.tier} ${it.capacity} ${it.discharge} ${it.note} ${it.status}`);
          if (!hay.includes(qNorm)) return false;
        }
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = '<div class="rounded-2xl bg-white/90 p-6 text-center text-xs font-bold text-slate-400 border border-slate-200">Không tìm thấy cấu hình pin phù hợp bộ lọc.</div>';
        return;
      }

      const grouped = {};
      filtered.forEach((it) => {
        const key = `${it.group} • ${normalizeCellLabel(it.cells)}`;
        if (!grouped[key]) grouped[key] = [];
        grouped[key].push(it);
      });

      const hideEdits = isCustomerPreviewActive || isQuickEditLocked;

      container.innerHTML = Object.entries(grouped)
        .map(([groupTitle, items]) => {
          return `
          <section class="bg-white/95 rounded-2xl p-3 border border-slate-200/90 modern-card-shadow space-y-2.5">
            <div class="flex items-center justify-between gap-2 px-1">
              <div class="flex items-center gap-2">
                <span class="text-sm font-black text-slate-900">⚡ ${escapeHtmlSafe(groupTitle)}</span>
              </div>
              <span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-extrabold text-[10px]">${items.length} gói</span>
            </div>
            <div class="space-y-2">
              ${items
                .map((it) => {
                  const tierLower = String(it.tier || 'Standard').toLowerCase();
                  const cardClass = tierLower === 'premium' ? 'tier-card-premium' : tierLower === 'plus' ? 'tier-card-plus' : 'tier-card-standard';
                  const badgeClass = tierLower === 'premium' ? 'tier-badge-premium' : tierLower === 'plus' ? 'tier-badge-plus' : 'tier-badge-standard';
                  const priceColor = tierLower === 'premium' ? 'text-amber-950' : tierLower === 'plus' ? 'text-teal-900' : 'text-blue-900';
                  const isInCart = isPriceItemInCart(it.id);
                  const isSelected = selectedPriceIds.has(it.id);
                  const isComparing = comparePinIds.includes(it.id);

                  return `
                  <div class="rounded-2xl p-3 border-2 ${cardClass} space-y-2 transition">
                    <div class="flex items-start justify-between gap-2">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${badgeClass}">${escapeHtmlSafe(it.tier)}</span>
                        <span class="px-2 py-0.5 rounded-md bg-white/85 text-slate-900 text-[11px] font-extrabold">${escapeHtmlSafe(it.capacity)}</span>
                        <span class="px-2 py-0.5 rounded-md bg-white/85 text-slate-900 text-[11px] font-extrabold">Xả ${escapeHtmlSafe(it.discharge)}</span>
                      </div>
                      <div class="text-base font-black ${priceColor} shrink-0">${formatVND(it.price)}</div>
                    </div>

                    <div class="text-xs font-bold text-slate-700">${escapeHtmlSafe(it.note || '')}</div>

                    <div class="flex items-center justify-between gap-1.5 pt-1 flex-wrap">
                      <div class="flex items-center gap-1.5">
                        ${
                          isCustomerPreviewActive
                            ? `<button type="button" onclick="togglePriceItemInCustomerCart('${it.id}')" class="px-2.5 py-1.5 rounded-xl ${isInCart ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-white'} font-extrabold text-[11px] transition">${isInCart ? '✓ Đã chọn' : '+ Chọn mua'}</button>`
                            : `<button type="button" onclick="toggleSelectPriceItem('${it.id}')" class="px-2.5 py-1.5 rounded-xl ${isSelected ? 'bg-indigo-600 text-white' : 'bg-white/90 text-slate-800'} font-extrabold text-[11px] transition">${isSelected ? '✓ Đã gộp' : '+ Chọn gộp'}</button>`
                        }
                        <button type="button" onclick="toggleComparePinId('${it.id}')" class="px-2.5 py-1.5 rounded-xl ${isComparing ? 'bg-amber-400 text-slate-950' : 'bg-white/90 text-slate-800'} font-extrabold text-[11px] transition">⚖️ So sánh</button>
                      </div>

                      <div class="flex items-center gap-1">
                        ${
                          !hideEdits
                            ? `<button type="button" onclick="openPriceEditModal('${it.id}')" class="px-2 py-1.5 rounded-xl bg-white/90 text-slate-800 font-bold text-[11px]">Sửa</button>
                               <button type="button" onclick="deletePriceItem('${it.id}')" class="px-2 py-1.5 rounded-xl bg-rose-50 text-rose-600 font-bold text-[11px]">Xóa</button>`
                            : ''
                        }
                        <button type="button" onclick="copyTextToClipboard('Pin ${escapeHtmlSafe(it.group)} ${escapeHtmlSafe(normalizeCellLabel(it.cells))} [${escapeHtmlSafe(it.tier)}] (${escapeHtmlSafe(it.capacity)} - Xả ${escapeHtmlSafe(it.discharge)}): ${formatVND(it.price)}', 'Đã copy giá gói pin!')" class="px-2.5 py-1.5 rounded-xl btn-primary-gradient font-extrabold text-[11px]">Copy giá</button>
                      </div>
                    </div>
                  </div>
                `;
                })
                .join('')}
            </div>
          </section>
        `;
        })
        .join('');
    }

    function updatePriceModalCellSuggestions() {
      const grp = document.getElementById('edit-price-group')?.value || '21V';
      const box = document.getElementById('price-modal-cell-suggestions');
      if (!box) return;
      const map = {
        '21V': ['5 Cell', '10 Cell', '15 Cell', '20 Cell'],
        '16.8V': ['4 Cell', '8 Cell'],
        '12.6V': ['3 Cell', '6 Cell'],
        KHAC: ['2 Cell', '6 Cell', '12 Cell']
      };
      box.innerHTML = (map[grp] || map['21V'])
        .map((c) => `<button type="button" onclick="document.getElementById('edit-price-cells').value='${c}'" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 font-extrabold text-[11px] text-slate-700">${c}</button>`)
        .join('');
    }

    function setPriceStatusTag(tag) {
      const inp = document.getElementById('edit-price-status');
      if (inp) inp.value = tag;
    }

    function openPriceEditModal(id = '') {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-price-edit');
      const titleEl = document.getElementById('price-modal-title');
      if (!modal) return;
      const item = id ? storePriceList.find((p) => p.id === id) : null;
      document.getElementById('edit-price-id').value = item ? item.id : '';
      document.getElementById('edit-price-group').value = item ? item.group : '21V';
      document.getElementById('edit-price-tier').value = item ? item.tier : 'Standard';
      document.getElementById('edit-price-cells').value = item ? item.cells : '5 Cell';
      document.getElementById('edit-price-capacity').value = item ? item.capacity : '';
      document.getElementById('edit-price-discharge').value = item ? item.discharge : '';
      document.getElementById('edit-price-note').value = item ? item.note : '';
      document.getElementById('edit-price-status').value = item ? item.status || '' : '';
      document.getElementById('edit-price-amount').value = item ? item.price : '';
      if (titleEl) titleEl.textContent = item ? 'Sửa cấu hình Pin' : 'Thêm cấu hình Pin';
      updatePriceModalCellSuggestions();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closePriceEditModal() {
      const modal = document.getElementById('modal-price-edit');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function savePriceItem() {
      const id = document.getElementById('edit-price-id')?.value || '';
      const group = document.getElementById('edit-price-group')?.value || '21V';
      const tier = document.getElementById('edit-price-tier')?.value || 'Standard';
      const cells = normalizeCellLabel(document.getElementById('edit-price-cells')?.value || '5 Cell');
      const capacity = (document.getElementById('edit-price-capacity')?.value || '').trim() || '2.5Ah';
      const discharge = (document.getElementById('edit-price-discharge')?.value || '').trim() || '30A';
      const note = (document.getElementById('edit-price-note')?.value || '').trim();
      const status = (document.getElementById('edit-price-status')?.value || '').trim();
      const price = Number(document.getElementById('edit-price-amount')?.value) || 0;

      if (price <= 0) {
        showToast('Vui lòng nhập giá bán hợp lệ!');
        return;
      }

      if (id) {
        const idx = storePriceList.findIndex((p) => p.id === id);
        if (idx !== -1) storePriceList[idx] = { id, group, tier, cells, capacity, discharge, note, status, price };
      } else {
        storePriceList.push({ id: 'pin_' + Date.now(), group, tier, cells, capacity, discharge, note, status, price });
      }
      savePriceListToStorage();
      renderPriceListCards();
      closePriceEditModal();
      showToast('Đã lưu cấu hình pin!');
    }

    function deletePriceItem(id) {
      if (isQuickEditLocked) return;
      storePriceList = storePriceList.filter((p) => p.id !== id);
      selectedPriceIds.delete(id);
      savePriceListToStorage();
      renderPriceListCards();
      showToast('Đã xóa gói pin');
    }

    function onProductSearchInput(val) {
      productSearchQuery = String(val || '').trim();
      const clr = document.getElementById('btn-clear-product-search');
      if (clr) clr.classList.toggle('hidden', !productSearchQuery);
      renderProductList();
    }

    function clearProductSearch() {
      const inp = document.getElementById('input-search-product');
      if (inp) inp.value = '';
      onProductSearchInput('');
    }

    function renderProductList() {
      const container = document.getElementById('product-list-container');
      if (!container) return;
      const qNorm = normalizeVietnameseText(productSearchQuery);
      const filtered = storeProducts.filter((p) => {
        if (!qNorm) return true;
        return normalizeVietnameseText(`${p.name} ${p.note} ${p.status}`).includes(qNorm);
      });

      if (filtered.length === 0) {
        container.innerHTML = `<div class="col-span-2 rounded-2xl bg-white/95 p-6 text-center text-xs font-bold text-slate-400 border border-slate-200">${storeProducts.length === 0 ? 'Chưa có sản phẩm phụ kiện nào. Shop có thể bấm "+ Thêm món" để đăng sạc, vỏ mạch...' : 'Không tìm thấy sản phẩm phù hợp.'}</div>`;
        return;
      }

      const hideEdits = isCustomerPreviewActive || isQuickEditLocked;
      container.innerHTML = filtered
        .map(
          (p) => `
          <div class="bg-white/95 rounded-2xl p-2.5 border border-slate-200/90 modern-card-shadow flex flex-col justify-between gap-2">
            <div>
              <div onclick="openProductZoomModal('${p.id}')" class="relative w-full aspect-square rounded-xl bg-slate-100 overflow-hidden border border-slate-200 flex items-center justify-center cursor-pointer">
                ${p.img ? `<img src="${escapeHtmlSafe(p.img)}" alt="" class="w-full h-full object-cover" />` : '<span class="text-2xl">🔌</span>'}
                ${p.status ? `<span class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md bg-rose-600 text-white text-[9px] font-extrabold">${escapeHtmlSafe(p.status)}</span>` : ''}
              </div>
              <div class="mt-2 font-black text-xs text-slate-900 line-clamp-2">${escapeHtmlSafe(p.name)}</div>
              <div class="text-sm font-black text-sky-700 mt-0.5">${formatVND(p.price)}</div>
              ${p.note ? `<div class="text-[10px] text-slate-500 font-medium line-clamp-1 mt-0.5">${escapeHtmlSafe(p.note)}</div>` : ''}
            </div>
            <div class="space-y-1">
              ${
                isCustomerPreviewActive
                  ? `<button type="button" onclick="addProductToCustomerCart('${p.id}')" class="w-full h-8 rounded-xl btn-primary-gradient font-extrabold text-[11px]">+ Thêm vào giỏ</button>`
                  : `<button type="button" onclick="copyTextToClipboard('${escapeHtmlSafe(p.name)}: ${formatVND(p.price)}', 'Đã copy giá sản phẩm!')" class="w-full h-8 rounded-xl btn-primary-gradient font-extrabold text-[11px]">Copy giá</button>`
              }
              ${
                !hideEdits
                  ? `<div class="grid grid-cols-2 gap-1">
                       <button type="button" onclick="openProductModal('${p.id}')" class="h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-[10px]">Sửa</button>
                       <button type="button" onclick="deleteProductItem('${p.id}')" class="h-7 rounded-lg bg-rose-50 text-rose-600 font-bold text-[10px]">Xóa</button>
                     </div>`
                  : ''
              }
            </div>
          </div>
        `
        )
        .join('');
    }

    function openProductModal(id = '') {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-product-edit');
      const titleEl = document.getElementById('product-modal-title');
      if (!modal) return;
      const item = id ? storeProducts.find((p) => p.id === id) : null;
      document.getElementById('edit-product-id').value = item ? item.id : '';
      document.getElementById('edit-product-name').value = item ? item.name : '';
      document.getElementById('edit-product-price').value = item ? item.price : '';
      document.getElementById('edit-product-img-url').value = item ? item.img || '' : '';
      document.getElementById('edit-product-note').value = item ? item.note || '' : '';
      document.getElementById('edit-product-status').value = item ? item.status || '' : '';
      onProductImgUrlInput(item ? item.img || '' : '');
      if (titleEl) titleEl.textContent = item ? 'Sửa sản phẩm' : 'Thêm sản phẩm';
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeProductModal() {
      const modal = document.getElementById('modal-product-edit');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function handleProductImageUpload(inputEl) {
      const file = inputEl && inputEl.files && inputEl.files[0];
      if (!file) return;
      compressImageFileToDataUrl(file, 520, 0.82, (dataUrl) => {
        document.getElementById('edit-product-img-url').value = dataUrl;
        onProductImgUrlInput(dataUrl);
      });
      inputEl.value = '';
    }

    function onProductImgUrlInput(val) {
      const prev = document.getElementById('edit-product-img-preview');
      const empty = document.getElementById('edit-product-img-empty');
      if (!prev || !empty) return;
      if (val && val.trim()) {
        prev.src = val.trim();
        prev.classList.remove('hidden');
        empty.classList.add('hidden');
      } else {
        prev.classList.add('hidden');
        empty.classList.remove('hidden');
      }
    }

    function clearProductImage() {
      document.getElementById('edit-product-img-url').value = '';
      onProductImgUrlInput('');
    }

    function setProductStatusTag(tag) {
      document.getElementById('edit-product-status').value = tag;
    }

    function saveProductItem() {
      const id = document.getElementById('edit-product-id')?.value || '';
      const name = (document.getElementById('edit-product-name')?.value || '').trim();
      const price = Number(document.getElementById('edit-product-price')?.value) || 0;
      const img = (document.getElementById('edit-product-img-url')?.value || '').trim();
      const note = (document.getElementById('edit-product-note')?.value || '').trim();
      const status = (document.getElementById('edit-product-status')?.value || '').trim();
      if (!name || price <= 0) {
        showToast('Nhập tên và giá sản phẩm!');
        return;
      }
      if (id) {
        const idx = storeProducts.findIndex((p) => p.id === id);
        if (idx !== -1) storeProducts[idx] = { id, name, price, img, note, status };
      } else {
        storeProducts.unshift({ id: 'prod_' + Date.now(), name, price, img, note, status });
      }
      saveProductsToStorage();
      renderProductList();
      closeProductModal();
      showToast('Đã lưu sản phẩm!');
    }

    function deleteProductItem(id) {
      if (isQuickEditLocked) return;
      storeProducts = storeProducts.filter((p) => p.id !== id);
      saveProductsToStorage();
      renderProductList();
      showToast('Đã xóa sản phẩm');
    }

    function openProductZoomModal(id) {
      const item = storeProducts.find((p) => p.id === id);
      if (!item) return;
      const modal = document.getElementById('modal-product-zoom');
      if (!modal) return;
      document.getElementById('product-zoom-img').src = item.img || 'https://placehold.co/400x400/e2e8f0/0f172a?text=NTT+Store';
      document.getElementById('product-zoom-name').textContent = item.name;
      document.getElementById('product-zoom-price').textContent = formatVND(item.price);
      document.getElementById('product-zoom-note').textContent = item.note || '';
      const addBtn = document.getElementById('product-zoom-add-btn');
      if (addBtn) {
        addBtn.onclick = () => {
          addProductToCustomerCart(item.id);
          closeProductZoomModal();
        };
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeProductZoomModal() {
      const modal = document.getElementById('modal-product-zoom');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function onKnowledgeSearchInput(val) {
      knowledgeSearchQuery = String(val || '').trim();
      const clr = document.getElementById('btn-clear-knowledge-search');
      if (clr) clr.classList.toggle('hidden', !knowledgeSearchQuery);
      renderKnowledgeList();
    }

    function clearKnowledgeSearch() {
      const inp = document.getElementById('input-search-knowledge');
      if (inp) inp.value = '';
      onKnowledgeSearchInput('');
    }

    function setKnowledgeCategoryFilter(cat) {
      knowledgeCategoryFilter = cat;
      document.querySelectorAll('.kcat-btn').forEach((b) => {
        const active = b.getAttribute('data-kcat') === cat;
        b.classList.toggle('btn-primary-gradient', active);
        b.classList.toggle('bg-slate-100', !active);
        b.classList.toggle('text-slate-700', !active);
      });
      renderKnowledgeList();
    }

    function renderKnowledgeList() {
      const container = document.getElementById('knowledge-list-container');
      if (!container) return;
      const qNorm = normalizeVietnameseText(knowledgeSearchQuery);
      const filtered = storeKnowledgeList.filter((k) => {
        if (knowledgeCategoryFilter !== 'ALL' && k.category !== knowledgeCategoryFilter) return false;
        if (qNorm) {
          const hay = normalizeVietnameseText(`${k.title} ${k.summary} ${k.content} ${k.category}`);
          if (!hay.includes(qNorm)) return false;
        }
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = '<div class="rounded-2xl bg-white/95 p-6 text-center text-xs font-bold text-slate-400 border border-slate-200">Không tìm thấy bài viết phù hợp.</div>';
        return;
      }

      const hideEdits = isCustomerPreviewActive || isQuickEditLocked;
      container.innerHTML = filtered
        .map(
          (k) => `
          <article class="bg-white/95 rounded-2xl p-3.5 border border-slate-200/90 modern-card-shadow space-y-2">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-lg shrink-0">${escapeHtmlSafe(k.icon || '🔋')}</div>
                <div class="min-w-0">
                  <span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-extrabold text-[10px]">${escapeHtmlSafe(k.category || 'Cơ bản')}</span>
                  <h3 class="text-xs sm:text-sm font-black text-slate-900 mt-1 leading-snug">${escapeHtmlSafe(k.title)}</h3>
                </div>
              </div>
              ${
                !hideEdits
                  ? `<div class="flex items-center gap-1 shrink-0">
                       <button type="button" onclick="openKnowledgeEditModal('${k.id}')" class="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold text-[10px]">Sửa</button>
                       <button type="button" onclick="deleteKnowledgeItem('${k.id}')" class="px-2 py-1 rounded-lg bg-rose-50 text-rose-600 font-bold text-[10px]">Xóa</button>
                     </div>`
                  : ''
              }
            </div>
            ${k.summary ? `<p class="text-[11px] font-bold text-sky-800">${escapeHtmlSafe(k.summary)}</p>` : ''}
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 font-medium leading-relaxed whitespace-pre-line">${escapeHtmlSafe(k.content)}</div>
            <div class="flex justify-end">
              <button type="button" onclick="copyTextToClipboard('${escapeHtmlSafe(k.title)}\\n${escapeHtmlSafe(k.content).replace(/\n/g, '\\n')}', 'Đã copy bài kiến thức!')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 text-slate-700 font-extrabold text-[11px]">Copy chia sẻ</button>
            </div>
          </article>
        `
        )
        .join('');
    }

    function openKnowledgeEditModal(id = '') {
      if (isQuickEditLocked) {
        showToast('Đang khóa chỉnh sửa, hãy mở khóa trước!');
        return;
      }
      const modal = document.getElementById('modal-knowledge-edit');
      const titleEl = document.getElementById('knowledge-modal-title');
      if (!modal) return;
      const item = id ? storeKnowledgeList.find((k) => k.id === id) : null;
      document.getElementById('edit-knowledge-id').value = item ? item.id : '';
      document.getElementById('edit-knowledge-icon').value = item ? item.icon || '🔋' : '🔋';
      document.getElementById('edit-knowledge-category').value = item ? item.category || 'Cơ bản' : 'Cơ bản';
      document.getElementById('edit-knowledge-title').value = item ? item.title : '';
      document.getElementById('edit-knowledge-summary').value = item ? item.summary || '' : '';
      document.getElementById('edit-knowledge-content').value = item ? item.content || '' : '';
      if (titleEl) titleEl.textContent = item ? 'Sửa bài Kiến thức' : 'Thêm bài Kiến thức';
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeKnowledgeEditModal() {
      const modal = document.getElementById('modal-knowledge-edit');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function saveKnowledgeItem() {
      const id = document.getElementById('edit-knowledge-id')?.value || '';
      const icon = (document.getElementById('edit-knowledge-icon')?.value || '').trim() || '🔋';
      const category = document.getElementById('edit-knowledge-category')?.value || 'Cơ bản';
      const title = (document.getElementById('edit-knowledge-title')?.value || '').trim();
      const summary = (document.getElementById('edit-knowledge-summary')?.value || '').trim();
      const content = (document.getElementById('edit-knowledge-content')?.value || '').trim();

      if (!title || !content) {
        showToast('Nhập tiêu đề và nội dung bài viết!');
        return;
      }
      if (id) {
        const idx = storeKnowledgeList.findIndex((k) => k.id === id);
        if (idx !== -1) storeKnowledgeList[idx] = { id, icon, category, title, summary, content };
      } else {
        storeKnowledgeList.unshift({ id: 'k_' + Date.now(), icon, category, title, summary, content });
      }
      saveKnowledgeToStorage();
      renderKnowledgeList();
      closeKnowledgeEditModal();
      showToast('Đã lưu bài viết kiến thức!');
    }

    function deleteKnowledgeItem(id) {
      if (isQuickEditLocked) return;
      storeKnowledgeList = storeKnowledgeList.filter((k) => k.id !== id);
      saveKnowledgeToStorage();
      renderKnowledgeList();
      showToast('Đã xóa bài viết');
    }

    function openCustomerCartModal() {
      const modal = document.getElementById('modal-customer-cart');
      const listEl = document.getElementById('customer-cart-items-list');
      const totalEl = document.getElementById('customer-cart-modal-total');
      if (!modal || !listEl) return;

      if (customerCart.length === 0) {
        listEl.innerHTML = '<div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center text-slate-400 font-bold">Giỏ hàng đang trống. Hãy chọn pin hoặc sản phẩm để thêm vào giỏ nhé!</div>';
      } else {
        listEl.innerHTML = customerCart
          .map(
            (c, idx) => `
            <div class="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-black text-slate-900 truncate">${escapeHtmlSafe(c.name)}</div>
                <div class="text-[10px] font-bold text-sky-700">${formatVND(c.price)} ${c.spec ? '• ' + escapeHtmlSafe(c.spec) : ''}</div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="changeCartItemQty(${idx}, -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-black">-</button>
                <span class="w-5 text-center font-black">${c.qty}</span>
                <button type="button" onclick="changeCartItemQty(${idx}, 1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-black">+</button>
              </div>
            </div>
          `
          )
          .join('');
      }

      const totalMoney = customerCart.reduce((s, c) => s + (Number(c.price) || 0) * (Number(c.qty) || 1), 0);
      if (totalEl) totalEl.textContent = formatVND(totalMoney);

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeCustomerCartModal() {
      const modal = document.getElementById('modal-customer-cart');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function changeCartItemQty(idx, delta) {
      if (!customerCart[idx]) return;
      customerCart[idx].qty += delta;
      if (customerCart[idx].qty <= 0) customerCart.splice(idx, 1);
      saveCustomerCartToStorage();
      updateCustomerCartUI();
      openCustomerCartModal();
    }

    function clearCustomerCart() {
      customerCart = [];
      saveCustomerCartToStorage();
      updateCustomerCartUI();
      openCustomerCartModal();
      showToast('Đã xóa giỏ hàng');
    }

    function appendOrderNoteChip(txt) {
      const inp = document.getElementById('cust-order-note');
      if (!inp) return;
      inp.value = inp.value ? `${inp.value}, ${txt}` : txt;
    }

    function submitCustomerCartOrder(openZalo) {
      if (customerCart.length === 0) {
        showToast('Giỏ hàng đang trống!');
        return;
      }
      const name = (document.getElementById('cust-order-name')?.value || '').trim();
      const phone = (document.getElementById('cust-order-phone')?.value || '').trim();
      const addr = (document.getElementById('cust-order-address')?.value || '').trim();
      const note = (document.getElementById('cust-order-note')?.value || '').trim();
      const total = customerCart.reduce((s, c) => s + (Number(c.price) || 0) * (Number(c.qty) || 1), 0);

      const lines = customerCart.map((c, i) => `${i + 1}. ${c.name} x${c.qty} = ${formatVND(c.price * c.qty)}`);
      const orderText = [
        `🛒 ĐƠN ĐẶT HÀNG ${storeInfo.name || 'NTT STORE'}`,
        ...lines,
        `💰 Tổng tạm tính: ${formatVND(total)}`,
        name ? `👤 Khách hàng: ${name}` : '',
        phone ? `📞 SĐT: ${phone}` : '',
        addr ? `📍 Địa chỉ: ${addr}` : '',
        note ? `📝 Ghi chú: ${note}` : ''
      ]
        .filter(Boolean)
        .join('\n');

      closeCustomerCartModal();
      copyTextToClipboard(orderText, 'Đã copy đơn hàng!');
      openManualCopyModal(orderText, 'Đơn đặt hàng của bạn');
      if (openZalo) openStoreZaloChat();
    }

    function closeOrderPreviewModal() {
      const modal = document.getElementById('modal-order-preview');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function recopyOrderPreviewText() {
      const val = document.getElementById('order-preview-text')?.value || '';
      copyTextToClipboard(val, 'Đã copy lại nội dung!');
    }

    function openZaloChatFromPreview() {
      openStoreZaloChat();
    }

    function toggleAiChatModal(show) {
      if (show && isCustomerPreviewActive && !getCustomerAuthSession()) {
        openCustomerLoginModal('Trợ lý AI tư vấn kỹ thuật chỉ mở cho khách đã đặt mua hàng. Vui lòng đăng nhập SĐT để sử dụng!');
        return;
      }
      const modal = document.getElementById('modal-ai-chat');
      const nameEl = document.getElementById('ai-chat-store-name');
      if (nameEl) nameEl.textContent = storeInfo.name || 'NTT Store';
      if (!modal) return;
      if (show) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        const msgBox = document.getElementById('ai-chat-messages');
        if (msgBox && !msgBox.innerHTML.trim()) {
          resetAiChatHistory();
        }
      } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function resetAiChatHistory() {
      const msgBox = document.getElementById('ai-chat-messages');
      if (!msgBox) return;
      msgBox.innerHTML = `
        <div class="p-3 rounded-2xl bg-white border border-slate-200 text-slate-800 leading-relaxed shadow-2xs">
          Xin chào! Em là trợ lý kỹ thuật của <strong>${escapeHtmlSafe(storeInfo.name || 'NTT Store')}</strong> ⚡<br/>
          Anh/chị đang dùng máy gì (khoan vít, bulong, máy mài, cưa xích...) hoặc cần tư vấn gói pin nào ạ?
        </div>
      `;
    }

    function sendQuickAiQuestion(text) {
      const inp = document.getElementById('ai-chat-input');
      if (inp) inp.value = text;
      handleAiChatSubmit(new Event('submit'));
    }

    function handleAiChatSubmit(e) {
      if (e) e.preventDefault();
      const inp = document.getElementById('ai-chat-input');
      const msgBox = document.getElementById('ai-chat-messages');
      const q = (inp?.value || '').trim();
      if (!q || !msgBox) return;
      inp.value = '';

      msgBox.innerHTML += `<div class="ml-8 p-3 rounded-2xl bg-sky-600 text-white font-semibold leading-relaxed">${escapeHtmlSafe(q)}</div>`;

      const qLow = normalizeVietnameseText(q);
      let reply = '';
      if (qLow.includes('mai') || qLow.includes('cat')) {
        reply = 'Máy mài góc / cắt sắt ăn dòng rất lớn, anh/chị nên chọn khối <strong>21V 10 Cell (Plus 5.0Ah - 460k hoặc Premium 6.0Ah - 580k)</strong> hoặc <strong>15 Cell (650k)</strong> để xả khỏe 60A–75A không bị ngắt tải nhé!';
      } else if (qLow.includes('bulong') || qLow.includes('khoan')) {
        reply = 'Với máy khoan tường / bắn bulong, gói <strong>21V 5 Cell Plus (270k)</strong> gọn nhẹ hoặc <strong>21V 10 Cell Standard/Plus (380k – 460k)</strong> dùng cả ngày rất bền ạ.';
      } else if (qLow.includes('bao hanh') || qLow.includes('giao')) {
        reply = `Tất cả pin đóng tại <strong>${escapeHtmlSafe(storeInfo.name || 'NTT Store')}</strong> đều dùng cell mới chính hãng đo nội trở chuẩn và <strong>bảo hành 06 tháng</strong>. Ship COD toàn quốc kiểm tra hàng trước khi thanh toán ạ!`;
      } else {
        const samplePrices = storePriceList.slice(0, 4).map((p) => `• ${p.group} ${p.cells} (${p.tier} - ${p.capacity}): ${formatVND(p.price)}`).join('<br/>');
        reply = `Dạ shop đang có sẵn các cấu hình pin phổ biến:<br/>${samplePrices}<br/>Anh/chị có thể bấm vào mục <strong>Pin</strong> bên dưới hoặc nhắn Zalo <strong>${escapeHtmlSafe(storeInfo.phone || '0900.000.000')}</strong> để thợ tư vấn chi tiết hơn ạ!`;
      }

      msgBox.innerHTML += `<div class="mr-6 p-3 rounded-2xl bg-white border border-slate-200 text-slate-800 leading-relaxed shadow-2xs">${reply}</div>`;
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    function refreshStorageUsageDisplay() {
      const el = document.getElementById('storage-usage-text');
      if (!el) return;
      try {
        let totalBytes = 0;
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i) || '';
          const v = localStorage.getItem(k) || '';
          totalBytes += (k.length + v.length) * 2;
        }
        el.textContent = `${Math.max(1, Math.round(totalBytes / 1024))} KB`;
      } catch (e) {
        el.textContent = '1 KB';
      }
    }

    function initApp() {
      try {
        initDarkWorkshopMode();
        renderStoreInfo();
        setupPwaManifestAndWorker();
        renderAllPresetButtons();
        selectDetailedCellCount(5);
        recalculateAll();
        recalculatePower();
        recalculateChargingTime();
        updateHistoryBadge();
        updateVipCustomersCountUI();
        refreshStorageUsageDisplay();
        applyCustomerViewMode();
        startVipCountdownTicker();
        switchInputMode('home');
      } catch (err) {
        console.error('Init error:', err);
      }
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  </script>
</body>
</html>
