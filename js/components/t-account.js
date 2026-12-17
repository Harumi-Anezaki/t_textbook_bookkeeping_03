(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  function fmt(n) {
    return typeof n === 'number' ? n.toLocaleString('ja-JP') : String(n ?? '');
  }

  function renderOne(acc) {
    const renderRows = (rows) => (rows || []).map((r) => `
      <div class="t-entry ${r.highlight ? 'is-highlight' : ''}">
        <span>${r.label}</span>
        <span>${fmt(r.amt)}</span>
      </div>
    `).join('');
    const leftTotal = acc.leftTotal != null ? `<div class="t-total">${fmt(acc.leftTotal)}</div>` : '';
    const rightTotal = acc.rightTotal != null ? `<div class="t-total">${fmt(acc.rightTotal)}</div>` : '';
    return `
      <div class="t-account">
        <div class="t-account-title">${acc.title}</div>
        <div class="t-account-body">
          <div class="t-side t-side-left">${renderRows(acc.left)}${leftTotal}</div>
          <div class="t-side">${renderRows(acc.right)}${rightTotal}</div>
        </div>
      </div>
    `;
  }

  window.BokiApp.Components.tAccount = function (data) {
    const list = Array.isArray(data.accounts) ? data.accounts : [data];
    return `<div class="t-accounts-row">${list.map(renderOne).join('')}</div>`;
  };
})();
