(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  window.BokiApp.Components.cvpChart = function (data) {
    const bepSales = data.bepSales || '1,000,000円';
    const fixedCost = data.fixedCost || '400,000円';
    const cmRatio = data.cmRatio || '40%';
    const currSales = data.currSales || '1,250,000円';

    return `
      <div class="svg-diagram-wrap">
        <div class="svg-diagram-title">${data.title || 'CVP分析（損益分岐点グラフ）'}</div>
        <svg viewBox="0 0 430 230" role="img" aria-label="損益分岐点グラフ">
          <rect x="0" y="0" width="430" height="230" fill="#ffffff" rx="6"/>
          <!-- 利益領域（BEPより右の三角形） -->
          <polygon points="230,115 370,35 370,82" fill="rgba(16,185,129,0.22)"/>
          <!-- 損失領域（BEPより左の三角形） -->
          <polygon points="60,195 60,145 230,115" fill="rgba(239,68,68,0.18)"/>

          <!-- 固定費ライン -->
          <line x1="60" y1="145" x2="380" y2="145" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5,3"/>
          <!-- 総原価線 -->
          <line x1="60" y1="145" x2="380" y2="79" stroke="#ea580c" stroke-width="2.5"/>
          <!-- 売上高線 -->
          <line x1="60" y1="195" x2="380" y2="29" stroke="#2563eb" stroke-width="2.5"/>

          <!-- BEP点 -->
          <line x1="230" y1="115" x2="230" y2="195" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3,3"/>
          <circle cx="230" cy="115" r="5" fill="#7c3aed"/>

          <!-- 現在売上点 -->
          <line x1="340" y1="50" x2="340" y2="195" stroke="#059669" stroke-width="1.5" stroke-dasharray="3,3"/>

          <!-- 軸 -->
          <line x1="60" y1="195" x2="405" y2="195" stroke="#0f172a" stroke-width="2"/>
          <line x1="60" y1="195" x2="60" y2="18" stroke="#0f172a" stroke-width="2"/>

          <!-- ラベル -->
          <text x="54" y="149" text-anchor="end" font-size="10" font-weight="700" fill="#475569">固定費</text>
          <text x="54" y="161" text-anchor="end" font-size="9.5" fill="#475569">${fixedCost}</text>
          <text x="382" y="34" font-size="10.5" font-weight="800" fill="#2563eb">売上高線</text>
          <text x="382" y="83" font-size="10.5" font-weight="800" fill="#ea580c">総原価線</text>
          <text x="230" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6d28d9">損益分岐点(BEP)</text>
          <text x="230" y="211" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">${bepSales}</text>
          <text x="340" y="211" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">実際 ${currSales}</text>
          <text x="315" y="75" font-size="11" font-weight="800" fill="#047857">営業利益</text>
          <text x="112" y="158" font-size="10.5" font-weight="800" fill="#b91c1c">損失</text>
        </svg>
        <div class="svg-legend">
          <span>貢献利益率: <strong>${cmRatio}</strong></span>
          <span>｜ 損益分岐点売上高 ＝ 固定費 ÷ 貢献利益率</span>
        </div>
      </div>
    `;
  };
})();
