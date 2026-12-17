(function () {
  window.BokiApp = window.BokiApp || {};

  window.BokiApp.EDGES = [
    // 1. 推奨学習ルート（島01 → 島22）
    { from: 'isl01', to: 'isl02', kind: 'route', label: '① 仕訳→期中取引' },
    { from: 'isl02', to: 'isl03', kind: 'route', label: '② 債権・固定資産へ' },
    { from: 'isl03', to: 'isl04', kind: 'route', label: '③ 3級決算へ' },
    { from: 'isl04', to: 'isl05', kind: 'route', label: '④ 商業2級へステップアップ！', curve: 260 },
    { from: 'isl05', to: 'isl06', kind: 'route' },
    { from: 'isl06', to: 'isl07', kind: 'route' },
    { from: 'isl07', to: 'isl08', kind: 'route', curve: -120 },
    { from: 'isl08', to: 'isl09', kind: 'route' },
    { from: 'isl09', to: 'isl10', kind: 'route' },
    { from: 'isl10', to: 'isl11', kind: 'route', curve: -120 },
    { from: 'isl11', to: 'isl12', kind: 'route' },
    { from: 'isl12', to: 'isl13', kind: 'route', label: '商業ラスボス：連結へ' },
    { from: 'isl04', to: 'isl14', kind: 'route', label: '⑤ 工業2級（得点源）へ！', curve: -200 },
    { from: 'isl14', to: 'isl15', kind: 'route' },
    { from: 'isl15', to: 'isl16', kind: 'route', curve: -120 },
    { from: 'isl16', to: 'isl17', kind: 'route' },
    { from: 'isl17', to: 'isl18', kind: 'route', curve: -120 },
    { from: 'isl18', to: 'isl19', kind: 'route' },
    { from: 'isl19', to: 'isl20', kind: 'route', curve: 180 },
    { from: 'isl20', to: 'isl21', kind: 'route' },
    { from: 'isl21', to: 'isl22', kind: 'route', label: '工業ゴール：CVP分析' },

    // 2. 論点間の知識リンク（3級→2級発展・商業↔工業の橋渡し）
    { from: 'c02_02', to: 'c05_01', kind: 'rel', label: '当座預金→銀行勘定調整表', curve: 160 },
    { from: 'c02_03', to: 'c06_01', kind: 'rel', label: '三分法→商品評価ボックス', curve: 240 },
    { from: 'c03_02', to: 'c08_01', kind: 'rel', label: '定額法→200%定率法・リース', curve: 180 },
    { from: 'c04_04', to: 'c11_02', kind: 'rel', label: '3級精算表→2級報告式P/L・B/S', curve: 260 },
    { from: 'c07_03', to: 'c11_01', kind: 'rel', label: 'その他有価証券×税効果', curve: -180 },
    { from: 'c10_03', to: 'c13_02', kind: 'rel', label: 'のれん→連結開始仕訳', curve: 140 },
    { from: 'c12_02', to: 'c13_05', kind: 'rel', label: '内部利益→未実現利益消去', curve: 120 },
    { from: 'c12_01', to: 'c20_02', kind: 'rel', label: '本支店照合↔本社工場会計', curve: -220 },
    { from: 'c16_01', to: 'c21_02', kind: 'rel', label: 'シュラッター図入門→完全版', curve: 140 },
    { from: 'c18_02', to: 'c19_01', kind: 'rel', label: '基本ボックス→仕損・減損度外視法', curve: 100 }
  ];
})();
