(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  function fmt(n) {
    if (n === '' || n == null) return '';
    return typeof n === 'number' ? n.toLocaleString('ja-JP') : String(n);
  }

  window.BokiApp.Components.statements = function (data) {
    if (data.mode === 'account') {
      const maxLen = Math.max((data.left || []).length, (data.right || []).length);
      let rows = '';
      for (let i = 0; i < maxLen; i++) {
        const l = (data.left || [])[i] || {};
        const r = (data.right || [])[i] || {};
        const cls = (l.total || r.total) ? 'row-total' : ((l.accent || r.accent) ? 'row-accent' : '');
        rows += `
          <tr class="${cls}">
            <td>${l.name || ''}</td>
            <td class="num">${fmt(l.amt)}</td>
            <td>${r.name || ''}</td>
            <td class="num">${fmt(r.amt)}</td>
          </tr>
        `;
      }
      return `
        <div class="boki-table-wrap">
          <div class="boki-table-title"><span>${data.title}</span><span>単位：${data.unit || '円'}</span></div>
          <table class="boki-table">
            <thead>
              <tr>
                <th>${data.leftHead || '借方'}</th><th>金額</th>
                <th>${data.rightHead || '貸方'}</th><th>金額</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    // 報告式（P/L, C/R, S/S, 比較表など汎用）
    const headers = (data.headers || []).map((h) => `<th>${h}</th>`).join('');
    const rows = (data.rows || []).map((row) => {
      const cls = row.total ? 'row-total' : (row.accent ? 'row-accent' : '');
      const cells = (row.cells || []).map((c, idx) => {
        const isNum = typeof c === 'number' || (idx > 0 && /^[-+△▲¥\d,%.円]+$/.test(String(c)));
        return `<td class="${isNum ? 'num' : ''}">${fmt(c)}</td>`;
      }).join('');
      return `<tr class="${cls}">${cells}</tr>`;
    }).join('');

    return `
      <div class="boki-table-wrap">
        <div class="boki-table-title"><span>${data.title}</span><span>${data.unit ? '単位：' + data.unit : ''}</span></div>
        <table class="boki-table">
          <thead><tr>${headers}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  };
})();
