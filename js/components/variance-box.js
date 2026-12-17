(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  window.BokiApp.Components.varianceBox = function (data) {
    const stdP = data.stdPrice || 500;
    const actP = data.actPrice || 520;
    const stdQ = data.stdQty || 400;
    const actQ = data.actQty || 420;
    const pLabel = data.priceLabel || '価格差異';
    const qLabel = data.qtyLabel || '数量差異';
    const pVal = (stdP - actP) * actQ;
    const qVal = (stdQ - actQ) * stdP;

    const fmtDiff = (v) => (v >= 0 ? `+${v.toLocaleString()}円 (有利)` : `${v.toLocaleString()}円 (不利)`);

    return `
      <div class="svg-diagram-wrap">
        <div class="svg-diagram-title">${data.title || '差異分析ボックス図（内側が標準・外側が実際）'}</div>
        <svg viewBox="0 0 420 210" role="img" aria-label="差異分析ボックス図">
          <rect x="0" y="0" width="420" height="210" fill="#ffffff" rx="6"/>
          <!-- 外枠（実際） -->
          <rect x="70" y="34" width="280" height="130" fill="rgba(239,68,68,0.14)" stroke="#dc2626" stroke-width="2"/>
          <!-- 内枠（標準） -->
          <rect x="70" y="74" width="215" height="90" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="2"/>
          <!-- 価格差異ゾーン（上段フル幅） -->
          <rect x="70" y="34" width="280" height="40" fill="rgba(239,68,68,0.22)" stroke="#dc2626" stroke-dasharray="4,2"/>
          <!-- 数量差異ゾーン（右下） -->
          <rect x="285" y="74" width="65" height="90" fill="rgba(245,158,11,0.25)" stroke="#d97706" stroke-dasharray="4,2"/>

          <text x="62" y="42" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">実際 @${actP}</text>
          <text x="62" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">標準 @${stdP}</text>

          <text x="285" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">標準 ${stdQ}</text>
          <text x="350" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">実際 ${actQ}</text>

          <text x="210" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">${pLabel}：${fmtDiff(pVal)}</text>
          <text x="317" y="122" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">${qLabel}</text>
          <text x="317" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">${fmtDiff(qVal)}</text>
          <text x="178" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">標準原価（基準）</text>
        </svg>
        <div style="font-size:11.5px;color:#475569;margin-top:4px">${data.note || '語呂：価格差異は「実際数量」を掛け、数量差異は「標準単価」を掛ける（内が標準・外が実際）。'}</div>
      </div>
    `;
  };
})();
