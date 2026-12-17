(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  window.BokiApp.Components.schlatter = function (data) {
    const stdH = data.stdHours || 800;
    const actH = data.actHours || 850;
    const baseH = data.baseHours || 1000;
    const varRate = data.varRate || 500;
    const fixRate = data.fixRate || 300;
    const actCost = data.actCost || 740000;

    // SVG座標系: 460 x 260
    const ox = 56, oy = 212;
    const w = 360, h = 165;
    const maxH = Math.max(baseH, actH, stdH) * 1.12;
    const xOf = (hr) => ox + (hr / maxH) * w;

    const xStd = xOf(stdH);
    const xAct = xOf(actH);
    const xBase = xOf(baseH);

    // 縦軸: 固定費エリア(下側) + 変動費エリア(上側)
    const yZero = oy;
    const yFixTop = oy - 62; // 基準操業度における固定費の高さ相当
    const yTotalTop = yFixTop - 68; // 標準配賦線トップ
    const yActLine = yTotalTop - 22; // 実際発生額ライン

    // 予算許容額ライン（傾き = 変動費率）
    const yBudgetAt0 = yFixTop;
    const yBudgetAtAct = yFixTop - (actH / baseH) * 68;
    const yStdAtStd = yZero - ((stdH / baseH) * (yZero - yTotalTop));

    return `
      <div class="svg-diagram-wrap">
        <div class="svg-diagram-title">${data.title || 'シュラッター図（公式法変動予算）'}</div>
        <svg viewBox="0 0 460 260" role="img" aria-label="シュラッター図">
          <defs>
            <marker id="arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#334155"/>
            </marker>
          </defs>
          <!-- 背景枠 -->
          <rect x="0" y="0" width="460" height="260" fill="#ffffff" rx="6"/>

          <!-- 差異エリア色分け -->
          <!-- 予算差異（実際発生 - 実際操業度の予算許容額） -->
          <rect x="${ox}" y="${yActLine}" width="${xAct - ox}" height="${Math.max(12, yBudgetAtAct - yActLine)}" fill="rgba(239, 68, 68, 0.22)" stroke="#ef4444" stroke-dasharray="3,2"/>
          <!-- 能率差異（標準操業度と実際操業度の間） -->
          <rect x="${Math.min(xStd, xAct)}" y="${yBudgetAtAct}" width="${Math.abs(xAct - xStd)}" height="${yZero - yBudgetAtAct}" fill="rgba(245, 158, 11, 0.24)" stroke="#d97706" stroke-dasharray="3,2"/>
          <!-- 操業度差異（実際操業度と基準操業度の間・固定費） -->
          <rect x="${Math.min(xAct, xBase)}" y="${yFixTop}" width="${Math.abs(xBase - xAct)}" height="${yZero - yFixTop}" fill="rgba(59, 130, 246, 0.22)" stroke="#2563eb" stroke-dasharray="3,2"/>

          <!-- 固定費ライン -->
          <line x1="${ox}" y1="${yFixTop}" x2="${xBase}" y2="${yFixTop}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
          <!-- 予算線（固定費 + 変動費率×操業度） -->
          <line x1="${ox}" y1="${yBudgetAt0}" x2="${xBase}" y2="${yTotalTop}" stroke="#059669" stroke-width="2.5"/>
          <!-- 標準配賦線（原点から基準操業度トップへ） -->
          <line x1="${ox}" y1="${yZero}" x2="${xBase}" y2="${yTotalTop}" stroke="#1e293b" stroke-width="2.5"/>

          <!-- 縦の補助線（標準・実際・基準） -->
          <line x1="${xStd}" y1="${yActLine - 6}" x2="${xStd}" y2="${yZero}" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="3,3"/>
          <line x1="${xAct}" y1="${yActLine - 6}" x2="${xAct}" y2="${yZero}" stroke="#dc2626" stroke-width="2"/>
          <line x1="${xBase}" y1="${yTotalTop - 6}" x2="${xBase}" y2="${yZero}" stroke="#2563eb" stroke-width="1.8"/>

          <!-- 軸 -->
          <line x1="${ox}" y1="${yZero}" x2="442" y2="${yZero}" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-s)"/>
          <line x1="${ox}" y1="${yZero}" x2="${ox}" y2="18" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-s)"/>

          <!-- ラベル -->
          <text x="10" y="28" font-size="11" font-weight="700" fill="#0f172a">金額/率</text>
          <text x="10" y="${yFixTop + 4}" font-size="10" font-weight="700" fill="#475569">固定費</text>
          <text x="10" y="${yZero - 24}" font-size="10" fill="#2563eb">固定@${fixRate}</text>
          <text x="10" y="${yFixTop - 24}" font-size="10" fill="#059669">変動@${varRate}</text>

          <text x="${xStd}" y="${yZero + 16}" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">標準 ${stdH}h</text>
          <text x="${xAct}" y="${yZero + 30}" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">実際 ${actH}h</text>
          <text x="${xBase}" y="${yZero + 16}" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">基準 ${baseH}h</text>

          <text x="${(ox + xAct) / 2}" y="${yActLine + 14}" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">予算差異 (実際${actCost.toLocaleString()}円)</text>
          <text x="${(xStd + xAct) / 2}" y="${yFixTop - 8}" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">能率差異</text>
          <text x="${(xAct + xBase) / 2}" y="${yZero - 24}" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">操業度差異</text>
        </svg>
        <div class="svg-legend">
          <span class="legend-item"><span class="legend-dot" style="background:#ef4444"></span>予算差異</span>
          <span class="legend-item"><span class="legend-dot" style="background:#f59e0b"></span>能率差異</span>
          <span class="legend-item"><span class="legend-dot" style="background:#3b82f6"></span>操業度差異</span>
          <span style="color:#475569">${data.formula || '標準配賦額 − 実際発生額 ＝ 総差異'}</span>
        </div>
      </div>
    `;
  };
})();
