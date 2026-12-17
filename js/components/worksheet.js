(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  function fmt(n) {
    if (n === '' || n == null) return '';
    return typeof n === 'number' ? n.toLocaleString('ja-JP') : String(n);
  }

  window.BokiApp.Components.worksheet = function (data) {
    const rowsHtml = (data.rows || []).map((r) => {
      const cls = r.total ? 'row-total' : (r.accent ? 'row-accent' : '');
      return `
        <tr class="${cls}">
          <td>${r.name}</td>
          <td class="num">${fmt(r.tbD)}</td>
          <td class="num">${fmt(r.tbC)}</td>
          <td class="num col-adj">${fmt(r.adjD)}</td>
          <td class="num col-adj">${fmt(r.adjC)}</td>
          <td class="num col-pl">${fmt(r.plD)}</td>
          <td class="num col-pl">${fmt(r.plC)}</td>
          <td class="num col-bs">${fmt(r.bsD)}</td>
          <td class="num col-bs">${fmt(r.bsC)}</td>
        </tr>
      `;
    }).join('');

    return `
      <div class="boki-table-wrap">
        <div class="boki-table-title"><span>${data.title || '8桁精算表'}</span><span>単位：${data.unit || '円'}</span></div>
        <table class="boki-table">
          <thead>
            <tr>
              <th rowspan="2">勘定科目</th>
              <th colspan="2">残高試算表</th>
              <th colspan="2">修正記入</th>
              <th colspan="2">損益計算書</th>
              <th colspan="2">貸借対照表</th>
            </tr>
            <tr>
              <th>借方</th><th>貸方</th>
              <th>借方</th><th>貸方</th>
              <th>借方</th><th>貸方</th>
              <th>借方</th><th>貸方</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
  };
})();
