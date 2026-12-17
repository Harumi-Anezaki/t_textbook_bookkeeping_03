(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  const EL_MAP = {
    asset: { label: '資', cls: 'el-asset' },
    liability: { label: '負', cls: 'el-liability' },
    equity: { label: '純', cls: 'el-equity' },
    revenue: { label: '収', cls: 'el-revenue' },
    expense: { label: '費', cls: 'el-expense' }
  };

  function fmt(n) {
    if (typeof n === 'number') return n.toLocaleString('ja-JP');
    return String(n ?? '');
  }

  function renderSide(rows) {
    return rows.map((r) => {
      const el = r.el && EL_MAP[r.el]
        ? `<span class="el-badge ${EL_MAP[r.el].cls}">${EL_MAP[r.el].label}</span>`
        : '';
      return `<div class="journal-line"><span>${el}${r.acct}</span><span class="journal-amt">${fmt(r.amt)}</span></div>`;
    }).join('');
  }

  window.BokiApp.Components.journal = function (data) {
    const cap = data.caption ? `<div class="journal-caption">${data.caption}</div>` : '';
    const note = data.note ? `<div class="journal-note">${data.note}</div>` : '';
    return `
      <div class="journal-wrap">
        ${cap}
        <div class="journal-grid">
          <div class="journal-col journal-col-debit">
            <div class="journal-col-head">借方（左）</div>
            ${renderSide(data.debit || [])}
          </div>
          <div class="journal-col journal-col-credit">
            <div class="journal-col-head">貸方（右）</div>
            ${renderSide(data.credit || [])}
          </div>
        </div>
        ${note}
      </div>
    `;
  };
})();
