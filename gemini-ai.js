(function () {
  'use strict';

  async function askRealGemini(questionText) {
    const info = typeof storeInfo !== 'undefined' ? storeInfo : {};
    const apiKey = String(info.geminiApiKey || '').trim();
    const proxyUrl = String(info.geminiProxyUrl || '').trim();
    if (!apiKey && !proxyUrl) return { ok: false, reason: 'NO_KEY' };

    const prices = typeof storePriceList !== 'undefined' && Array.isArray(storePriceList) ? storePriceList : [];
    const products = typeof storeProducts !== 'undefined' && Array.isArray(storeProducts) ? storeProducts : [];
    const cells = typeof storeCellLibrary !== 'undefined' && Array.isArray(storeCellLibrary) ? storeCellLibrary : [];
    const fmt = typeof formatVND === 'function'
      ? formatVND
      : function (n) { return Math.round(Number(n) || 0).toLocaleString('vi-VN') + ' đ'; };

    const priceText = prices
      .map(function (p) {
        return '- Pin ' + (p.group || '') + ' ' + (p.cells || '') + ' [' + (p.tier || '') + ']: ' +
          (p.capacity || '') + ', xả ' + (p.discharge || '') + ', giá ' + fmt(p.price) + (p.note ? ' (' + p.note + ')' : '');
      })
      .join('\n');

    const prodText = products
      .map(function (p) {
        return '- ' + (p.name || '') + ': ' + fmt(p.price) + (p.note ? ' (' + p.note + ')' : '');
      })
      .join('\n');

    const cellText = cells
      .map(function (c) {
        return '- ' + (c.name || c.shortName || '') + ' (' + (c.size || '') + '): ' +
          (c.capacityMah || 0) + 'mAh, xả liên tục ' + (c.dischargeContA || 0) + 'A, nội trở ' + (c.irText || '--') +
          (c.shopNote ? ' (' + c.shopNote + ')' : '');
      })
      .join('\n');

    const systemInstruction = [
      'Bạn là nhân viên tư vấn kỹ thuật pin máy công cụ chuyên nghiệp, thân thiện của cửa hàng "' + (info.name || 'NTT Store') + '".',
      'Thông tin cửa hàng: Hotline/Zalo ' + (info.phone || '') + ', Địa chỉ: ' + (info.address || '') + ', Giờ làm việc: ' + (info.hours || '') + '.',
      info.geminiCustomPrompt ? 'Quy tắc riêng của shop: ' + info.geminiCustomPrompt : '',
      'Bảng giá pin hiện có:\n' + (priceText || 'Đang cập nhật'),
      'Sản phẩm/phụ kiện:\n' + (prodText || 'Đang cập nhật'),
      'Thư viện cell pin:\n' + (cellText || 'Đang cập nhật'),
      'Trả lời ngắn gọn, rõ ràng bằng tiếng Việt, xưng "em" và gọi khách là "anh/chị". Chỉ báo đúng giá có trong danh sách; nếu cấu hình chưa có thì gợi ý nhắn Zalo ' + (info.phone || '') + ' để thợ báo chi tiết.'
    ].filter(Boolean).join('\n\n');

    const reqBody = JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: questionText }] }],
      generationConfig: { temperature: 0.5, maxOutputTokens: 700 }
    });

    const targets = proxyUrl
      ? [{ url: proxyUrl, headers: { 'Content-Type': 'application/json' } }]
      : [
          {
            url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey),
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
          },
          {
            url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(apiKey),
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
          }
        ];

    let lastErrorMsg = '';
    for (let i = 0; i < targets.length; i++) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;
      try {
        const res = await fetch(targets[i].url, {
          method: 'POST',
          headers: targets[i].headers,
          signal: controller ? controller.signal : undefined,
          body: reqBody
        });
        const data = await res.json().catch(function () { return {}; });
        if (res.ok) {
          const raw = data && data.candidates && data.candidates[0] &&
            data.candidates[0].content && data.candidates[0].content.parts &&
            data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
          if (raw) return { ok: true, text: String(raw).trim() };
        } else {
          lastErrorMsg = (data && data.error && data.error.message) ? data.error.message : ('HTTP ' + res.status);
        }
      } catch (e) {
        lastErrorMsg = e && e.message ? e.message : 'Lỗi kết nối mạng';
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
      }
    }

    return { ok: false, reason: lastErrorMsg || 'API_ERROR' };
  }

  function buildLocalFallbackReply(q) {
    const info = typeof storeInfo !== 'undefined' ? storeInfo : {};
    const prices = typeof storePriceList !== 'undefined' && Array.isArray(storePriceList) ? storePriceList : [];
    const fmt = typeof formatVND === 'function'
      ? formatVND
      : function (n) { return Math.round(Number(n) || 0).toLocaleString('vi-VN') + ' đ'; };
    const esc = typeof escapeHtmlSafe === 'function'
      ? escapeHtmlSafe
      : function (s) { return String(s || '').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    const norm = typeof normalizeVietnameseText === 'function'
      ? normalizeVietnameseText
      : function (s) { return String(s || '').toLowerCase(); };

    const qLow = norm(q);
    if (qLow.includes('mai') || qLow.includes('cat')) {
      return 'Máy mài góc / cắt sắt ăn dòng rất lớn, anh/chị nên chọn khối <strong>21V 10 Cell (Plus hoặc Premium)</strong> hoặc <strong>15 Cell</strong> để xả khỏe 60A–75A không bị ngắt tải nhé!';
    }
    if (qLow.includes('bulong') || qLow.includes('khoan')) {
      return 'Với máy khoan tường / bắn bulong, gói <strong>21V 5 Cell Plus</strong> gọn nhẹ hoặc <strong>21V 10 Cell</strong> dùng cả ngày rất bền ạ.';
    }
    if (qLow.includes('bao hanh') || qLow.includes('giao')) {
      return 'Tất cả pin đóng tại <strong>' + esc(info.name || 'NTT Store') + '</strong> đều dùng cell mới chính hãng đo nội trở chuẩn và <strong>bảo hành 06 tháng</strong>. Ship COD toàn quốc kiểm tra hàng trước khi thanh toán ạ!';
    }
    const samplePrices = prices.slice(0, 4).map(function (p) {
      return '• ' + esc(p.group) + ' ' + esc(p.cells) + ' (' + esc(p.tier) + ' - ' + esc(p.capacity) + '): ' + fmt(p.price);
    }).join('<br/>');
    return 'Dạ shop đang có sẵn các cấu hình pin phổ biến:<br/>' + samplePrices + '<br/>Anh/chị có thể bấm vào mục <strong>Pin</strong> bên dưới hoặc nhắn Zalo <strong>' + esc(info.phone || '0900.000.000') + '</strong> để thợ tư vấn chi tiết hơn ạ!';
  }

  function installGeminiOverride() {
    if (typeof window.handleAiChatSubmit !== 'function') return;
    if (window.handleAiChatSubmit.__geminiWrappedV2) return;

    const fallbackSubmit = window.handleAiChatSubmit;
    const esc = typeof escapeHtmlSafe === 'function'
      ? escapeHtmlSafe
      : function (s) { return String(s || '').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

    const wrapped = async function (e) {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      const inp = document.getElementById('ai-chat-input');
      const submitBtn = document.getElementById('ai-chat-submit-btn');
      const msgBox = document.getElementById('ai-chat-messages');
      const q = (inp && inp.value ? inp.value : '').trim();
      if (!q || !msgBox) return fallbackSubmit.call(this, e);

      const info = typeof storeInfo !== 'undefined' ? storeInfo : {};
      const hasRemote = Boolean(String(info.geminiApiKey || '').trim() || String(info.geminiProxyUrl || '').trim());
      if (!hasRemote) {
        return fallbackSubmit.call(this, e);
      }

      inp.value = '';
      msgBox.innerHTML += '<div class="ml-8 p-3 rounded-2xl bg-sky-600 text-white font-semibold leading-relaxed">' + esc(q) + '</div>';
      const loadingId = 'ntt-gem-load-' + Date.now();
      msgBox.innerHTML += '<div id="' + loadingId + '" class="mr-6 p-3 rounded-2xl bg-white border border-slate-200 text-slate-500 font-bold italic">⏳ Trợ lý AI đang kiểm tra bảng giá & thông số...</div>';
      msgBox.scrollTop = msgBox.scrollHeight;
      if (submitBtn) submitBtn.disabled = true;

      const result = await askRealGemini(q);
      const loadEl = document.getElementById(loadingId);
      if (loadEl) loadEl.remove();
      if (submitBtn) submitBtn.disabled = false;

      if (result.ok && result.text) {
        const htmlReply = esc(result.text)
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/\n/g, '<br/>');
        msgBox.innerHTML += '<div class="mr-6 p-3 rounded-2xl bg-white border border-slate-200 text-slate-800 leading-relaxed shadow-2xs">' + htmlReply + '</div>';
        msgBox.scrollTop = msgBox.scrollHeight;
        return;
      }

      const warnTag = result.reason && result.reason !== 'NO_KEY'
        ? '<div class="mt-2 pt-1.5 border-t border-slate-200/70 text-[10px] text-amber-600 font-bold">⚠️ Lỗi API Key: ' + esc(result.reason) + '</div>'
        : '';
      msgBox.innerHTML += '<div class="mr-6 p-3 rounded-2xl bg-white border border-slate-200 text-slate-800 leading-relaxed shadow-2xs">' + buildLocalFallbackReply(q) + warnTag + '</div>';
      msgBox.scrollTop = msgBox.scrollHeight;
    };

    wrapped.__geminiWrappedV2 = true;
    window.handleAiChatSubmit = wrapped;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installGeminiOverride);
  } else {
    installGeminiOverride();
  }
  setTimeout(installGeminiOverride, 200);
})();
