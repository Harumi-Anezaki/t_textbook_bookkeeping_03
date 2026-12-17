(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  function fmt(n) {
    if (n === '' || n == null) return '';
    return typeof n === 'number' ? n.toLocaleString('ja-JP') : String(n);
  }

  window.BokiApp.Components.consolidation = function (data) {
    const rowsHtml = (data.rows || []).map((r) => {
      const cls = r.total ? 'row-total' : (r.accent ? 'row-accent' : '');
      return `
        <tr class="${cls}">
          <td>${r.name}</td>
          <td class="num">${fmt(r.p)}</td>
          <td class="num">${fmt(r.s)}</td>
          <td class="num col-adj">${fmt(r.adjD)}</td>
          <td class="num col-adj">${fmt(r.adjC)}</td>
          <td class="num col-consol">${fmt(r.consol)}</td>
        </tr>
      `;
    }).join('');

    return `
      <div class="boki-table-wrap">
        <div class="boki-table-title"><span>${data.title || '連結精算表'}</span><span>単位：${data.unit || '千円'}</span></div>
        <table class="boki-table">
          <thead>
            <tr>
              <th rowspan="2">科目</th>
              <th rowspan="2">P社</th>
              <th rowspan="2">S社</th>
              <th colspan="2">修正消去</th>
              <th rowspan="2">連結F/S</th>
            </tr>
            <tr>
              <th>借方</th><th>貸方</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  };
})();
