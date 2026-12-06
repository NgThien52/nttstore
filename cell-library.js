// ... existing code ...
      origin: 'Đài Loan chính hãng Molicel (Vỏ xám trắng)',
      status: 'preorder',
      wrapColor: '#475569',
      image: '',
      shopNote: 'Vua dòng xả trong phân khúc 21700 (xả thật 45A liên tục, nội trở siêu thấp dưới 11mΩ). Chuyên đóng pin siêu tải cho máy công cụ hạng nặng và cưa xích pin.'
    }
  ];

  // ===== TRẠNG THÁI ỨNG DỤNG =====
// ... existing code ...
            <div class="ntt-cl-filter-field">
              <label class="ntt-cl-filter-lbl" for="ntt-cl-sel-need">⚡ Nhu cầu / Xả</label>
              <select id="ntt-cl-sel-need" class="ntt-cl-filter-select"></select>
            </div>
// ... existing code ...
    // 3. Dropdown Dòng xả (chỉ để khoảng dòng xả thuần túy)
    const needOptions = [
      { key: 'ALL', label: 'Mọi dòng xả' },
      { key: 'DIS_UNDER_15', label: '⚡ Dưới 15A (<15A)' },
      { key: 'DIS_15_25', label: '⚡ 15A – 25A' },
      { key: 'DIS_25_35', label: '⚡ 25A – 35A' },
      { key: 'DIS_35_PLUS', label: '⚡ Từ 35A trở lên (≥35A)' }
    ];
    selNeed.innerHTML = needOptions.map(function (n) {
      return '<option value="' + n.key + '">' + n.label + '</option>';
    }).join('');
    selNeed.value = filterNeed;
    selNeed.classList.toggle('is-filtered', filterNeed !== 'ALL');

    // 4. Dropdown Dung lượng (khoảng số chẵn)
    const capOptions = [
      { key: 'ALL', label: 'Mọi dung lượng' },
      { key: 'CAP_UNDER_2000', label: '🔋 Dưới 2000 mAh' },
      { key: 'CAP_2000_2500', label: '🔋 2000 – 2500 mAh' },
      { key: 'CAP_2500_3000', label: '🔋 2500 – 3000 mAh' },
      { key: 'CAP_3000_PLUS', label: '🔋 Từ 3000 mAh trở lên' }
    ];
    selCap.innerHTML = capOptions.map(function (cp) {
      return '<option value="' + cp.key + '">' + cp.label + '</option>';
    }).join('');
// ... existing code ...
  function getFilteredCells() {
    const q = searchQuery.trim().toLowerCase();
    const list = cellsList.filter(function (c) {
      if (filterSize !== 'ALL' && c.size !== filterSize) return false;
      if (filterBrand !== 'ALL' && c.brand !== filterBrand) return false;

      const disA = parseFloat(c.dischargeContA) || 0;
      const cap = parseFloat(c.capacityMah) || 0;

      // Lọc theo khoảng dòng xả liên tục (A)
      if (filterNeed === 'DIS_UNDER_15' && disA >= 15) return false;
      if (filterNeed === 'DIS_15_25' && (disA < 15 || disA > 25)) return false;
      if (filterNeed === 'DIS_25_35' && (disA < 25 || disA > 35)) return false;
      if (filterNeed === 'DIS_35_PLUS' && disA < 35) return false;

      // Lọc theo khoảng dung lượng chẵn (mAh)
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
// ... existing code ...
    const isShop = !isCustomerMode();

    grid.innerHTML = filtered.map(function (cell) {
      const isSelected = compareIds.indexOf(cell.id) !== -1;

      return (
        '<article class="ntt-cl-card' + (isSelected ? ' selected-compare' : '') + '">' +
// ... existing code ...
              '<div class="ntt-cl-metric-box">' +
                '<div class="ntt-cl-metric-lbl">Nội trở</div>' +
                '<div class="ntt-cl-metric-val highlight-ir">' + escapeHtml(getCellIrDisplay(cell)) + '</div>' +
              '</div>' +
            '</div>' +
            (cell.shopNote ? '<div class="ntt-cl-card-note">💬 ' + escapeHtml(cell.shopNote) + '</div>' : '') +
// ... existing code ...
    titleEl.textContent = cell.name;

    bodyEl.innerHTML =
      '<div style="position:relative;margin-bottom:12px;">' +
// ... existing code ...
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
// ... existing code ...
          '<tr><td>Trọng lượng</td><td>' + escapeHtml(a.weight || '—') + '</td><td>' + escapeHtml(b.weight || '—') + '</td></tr>' +
          '<tr><td>Chu kỳ sạc</td><td>' + escapeHtml(a.cycleLife || '—') + '</td><td>' + escapeHtml(b.cycleLife || '—') + '</td></tr>' +
        '</tbody>' +
      '</table>' +

      '<div class="ntt-cl-cmp-verdict">' +
// ... existing code ...
    titleEl.textContent = cell ? ('✏️ Sửa Cell: ' + (cell.shortName || cell.name)) : '➕ Thêm Cell Pin mới';

    const authLoggedIn = Boolean(getStoredShopAuth());

    bodyEl.innerHTML =
// ... existing code ...
        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Xuất xứ & Đặc điểm nhận biết</label>' +
          '<input type="text" id="ntt-cl-f-origin" class="ntt-cl-input" placeholder="VD: Hàn Quốc / Malaysia (Vỏ xanh lá)" value="' + escapeHtml(cell ? cell.origin : '') + '" />' +
        '</div>' +

        '<div class="ntt-cl-form-full">' +
          '<label class="ntt-cl-label">Đánh giá thực tế & Khuyên dùng từ NTT Store</label>' +
          '<textarea id="ntt-cl-f-note" class="ntt-cl-textarea" rows="3" placeholder="Ghi chú trải nghiệm thực tế của shop về độ bền, dòng xả, máy nên dùng...">' + escapeHtml(cell ? cell.shopNote : '') + '</textarea>' +
        '</div>' +

        '<div class="ntt-cl-form-full" style="display:flex;gap:8px;margin-top:4px;">' +
          '<button type="submit" class="ntt-cl-btn ntt-cl-btn-primary" style="flex:1;height:42px;font-size:13px;">💾 Lưu & Đồng bộ Cloud</button>' +
        '</div>' +
      '</form>';
// ... existing code ...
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
// ... existing code ...
})();
