(function () {
  'use strict';

  async function askRealGemini(questionText) {
    const info = typeof storeInfo !== 'undefined' ? storeInfo : {};
    const apiKey = String(info.geminiApiKey || '').trim();
    const proxyUrl = String(info.geminiProxyUrl || '').trim();
    if (!apiKey && !proxyUrl) return null;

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

    const endpoint = proxyUrl
      ? proxyUrl
      : 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(apiKey);

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(function () { controller.abort(); }, 12000) : null;

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: questionText }] }],
          generationConfig: { temperature: 0.5, maxOutputTokens: 600 }
        })
      });
      if (!res.ok) return null;
      const data = await res.json();
      const raw = data && data.candidates && data.candidates[0] &&
        data.candidates[0].content && data.candidates[0].content.parts &&
        data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text;
      return raw ? String(raw).trim() : null;
    } catch (e) {
      return null;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  function installGeminiOverride() {
    if (typeof window.handleAiChatSubmit !== 'function') return;
    if (window.handleAiChatSubmit.__geminiWrapped) return;

    const fallbackSubmit = window.handleAiChatSubmit;
    const esc = typeof escapeHtmlSafe === 'function'
      ? escapeHtmlSafe
      : function (s) { return String(s || '').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

    const wrapped = async function (e) {
      if (e && typeof e.preventDefault === 'function') e.preventDefault();
      const inp = document.getElementById('ai-chat-input');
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

      const answer = await askRealGemini(q);
      const loadEl = document.getElementById(loadingId);
      if (loadEl) loadEl.remove();

      if (answer) {
        const htmlReply = esc(answer)
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/\n/g, '<br/>');
        msgBox.innerHTML += '<div class="mr-6 p-3 rounded-2xl bg-white border border-slate-200 text-slate-800 leading-relaxed shadow-2xs">' + htmlReply + '</div>';
        msgBox.scrollTop = msgBox.scrollHeight;
        return;
      }

      // Nếu gọi API lỗi/hết hạn mức thì tự trả lời dự phòng tại chỗ
      const prevVal = inp.value;
      inp.value = q;
      const messagesBefore = msgBox.innerHTML;
      fallbackSubmit.call(this, e);
      if (msgBox.innerHTML === messagesBefore) inp.value = prevVal;
    };

    wrapped.__geminiWrapped = true;
    window.handleAiChatSubmit = wrapped;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installGeminiOverride);
  } else {
    installGeminiOverride();
  }
  setTimeout(installGeminiOverride, 200);
})();
