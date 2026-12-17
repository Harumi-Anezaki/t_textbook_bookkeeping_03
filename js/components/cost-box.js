(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  function renderCell(c, cls) {
    if (!c) return '';
    const bar = c.progress != null
      ? `<div class="progress-mini"><div class="progress-mini-bar" style="width:${c.progress}%"></div></div>`
      : '';
    return `
      <div class="cost-box-cell ${cls}">
        <div class="cost-box-label">${c.label}</div>
        <div class="cost-box-vals">${c.qty || ''}${c.equiv ? ` <span style="color:#ea580c">(${c.equiv})</span>` : ''}</div>
        ${c.cost ? `<div class="cost-box-vals" style="font-weight:700">${c.cost}</div>` : ''}
        ${bar}
      </div>
    `;
  }

  window.BokiApp.Components.costBox = function (data) {
    const leftHtml = (data.left || []).map((c, i) => renderCell(c, i === 0 ? 'cell-begin' : 'cell-input')).join('');
    const rightHtml = (data.right || []).map((c) => {
      const cls = c.type === 'loss' ? 'cell-loss' : (c.type === 'end' ? 'cell-end' : 'cell-complete');
      return renderCell(c, cls);
    }).join('');
    const foot = data.note ? `<div style="margin-top:6px;font-size:12px;color:#475569">${data.note}</div>` : '';
    return `
      <div class="cost-box-wrap">
        <div class="cost-box-title">
          <span>${data.title || '総合原価計算ボックス図'}</span>
          <span style="color:#ea580c">${data.method || ''}</span>
        </div>
        <div class="cost-box-grid">
          <div class="cost-box-col cost-box-col-left">${leftHtml}</div>
          <div class="cost-box-col">${rightHtml}</div>
        </div>
        ${foot}
      </div>
    `;
  };
})();
