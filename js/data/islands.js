(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.CARDS = window.BokiApp.CARDS || [];

  window.BokiApp.ISLANDS = [
    // 西エリア：簿記3級基礎（島01〜04）
    { id: 'isl01', order: 1, zone: 'boki3', title: '簿記の超入門（5要素・仕訳・転記）', subtitle: 'ゼロから始める簿記のルールとホームポジション', x: 360, y: 420, w: 4160, h: 2200, color: '#2563eb', bg: 'rgba(239,246,255,0.82)' },
    { id: 'isl02', order: 2, zone: 'boki3', title: '現金・預金・商品売買の基礎', subtitle: '三分法・掛け取引・手形/でんさい・小口現金', x: 360, y: 2820, w: 4160, h: 2450, color: '#1d4ed8', bg: 'rgba(239,246,255,0.82)' },
    { id: 'isl03', order: 3, zone: 'boki3', title: '債権債務・固定資産・経過勘定', subtitle: '貸借・定額法減価償却・繰延と見越・税金', x: 360, y: 5470, w: 4160, h: 2450, color: '#1e40af', bg: 'rgba(239,246,255,0.82)' },
    { id: 'isl04', order: 4, zone: 'boki3', title: '帳簿・試算表・決算整理と8桁精算表', subtitle: '3級の総仕上げ：精算表からP/L・B/S作成まで', x: 360, y: 8120, w: 4160, h: 2800, color: '#0284c7', bg: 'rgba(240,249,255,0.84)' },

    // 北東エリア：商業簿記2級（島05〜13）
    { id: 'isl05', order: 5, zone: 'comm2', title: '現金預金・債権の応用', subtitle: '銀行勘定調整表・手形裏書/割引・でんさい応用', x: 5300, y: 420, w: 2620, h: 1460, color: '#059669', bg: 'rgba(236,253,245,0.82)' },
    { id: 'isl06', order: 6, zone: 'comm2', title: '商品売買と収益認識', subtitle: '売上原価対立法・棚卸減耗損・商品評価損・契約負債', x: 8120, y: 420, w: 2620, h: 1460, color: '#047857', bg: 'rgba(236,253,245,0.82)' },
    { id: 'isl07', order: 7, zone: 'comm2', title: '有価証券の4区分', subtitle: '売買目的・満期保有(償却原価法)・関係会社・その他', x: 10940, y: 420, w: 2620, h: 1460, color: '#0d9488', bg: 'rgba(240,253,250,0.82)' },
    { id: 'isl08', order: 8, zone: 'comm2', title: '固定資産とリース取引', subtitle: '定率法・生産高比例法・圧縮記帳・無形資産・リース', x: 5300, y: 2060, w: 2620, h: 1520, color: '#0f766e', bg: 'rgba(240,253,250,0.82)' },
    { id: 'isl09', order: 9, zone: 'comm2', title: '引当金・外貨建取引・研究開発費', subtitle: '賞与/退職給付/修繕引当金・為替換算と為替予約', x: 8120, y: 2060, w: 2620, h: 1520, color: '#10b981', bg: 'rgba(236,253,245,0.82)' },
    { id: 'isl10', order: 10, zone: 'comm2', title: '純資産と株主資本等変動計算書', subtitle: '株式発行・剰余金配当・利益準備金1/10ルール・合併', x: 10940, y: 2060, w: 2620, h: 1520, color: '#059669', bg: 'rgba(236,253,245,0.82)' },
    { id: 'isl11', order: 11, zone: 'comm2', title: '税効果会計と2級財務諸表', subtitle: '一時差異・繰延税金資産/負債・報告式P/LとB/S', x: 5300, y: 3760, w: 4000, h: 1520, color: '#047857', bg: 'rgba(236,253,245,0.82)' },
    { id: 'isl12', order: 12, zone: 'comm2', title: '本支店会計', subtitle: '本店/支店勘定照合・未達事項・内部利益控除・合併F/S', x: 9500, y: 3760, w: 4060, h: 1520, color: '#0f766e', bg: 'rgba(240,253,250,0.82)' },
    { id: 'isl13', order: 13, zone: 'comm2', title: '連結会計（商業簿記ラスボス島）', subtitle: '開始仕訳・のれん・非支配株主持分・未実現利益・連結精算表', x: 13760, y: 420, w: 2640, h: 4860, color: '#7c3aed', bg: 'rgba(245,243,255,0.86)' },

    // 南東エリア：工業簿記2級（島14〜22）
    { id: 'isl14', order: 14, zone: 'ind2', title: '工業簿記の全体像と勘定連絡', subtitle: '商業との違い・原価の3要素・材料→仕掛品→製品→売上原価', x: 5300, y: 5900, w: 3560, h: 1540, color: '#ea580c', bg: 'rgba(255,247,237,0.84)' },
    { id: 'isl15', order: 15, zone: 'ind2', title: '費目別計算（材料・労務・経費）', subtitle: '予定価格/予定賃率・価格差異・賃率差異・外注加工賃', x: 9060, y: 5900, w: 3560, h: 1540, color: '#d97706', bg: 'rgba(255,251,235,0.84)' },
    { id: 'isl16', order: 16, zone: 'ind2', title: '製造間接費と部門別計算', subtitle: '予定配賦・シュラッター図入門・直接配賦法/相互配賦法', x: 5300, y: 7640, w: 3560, h: 1540, color: '#c2410c', bg: 'rgba(255,247,237,0.84)' },
    { id: 'isl17', order: 17, zone: 'ind2', title: '個別原価計算', subtitle: '製造指図書・原価計算表・仕損費（補修/代品）の処理', x: 9060, y: 7640, w: 3560, h: 1540, color: '#ea580c', bg: 'rgba(255,247,237,0.84)' },
    { id: 'isl18', order: 18, zone: 'ind2', title: '単純総合原価計算', subtitle: '完成品換算量・ボックス図（平均法・先入先出法）', x: 5300, y: 9380, w: 3560, h: 1560, color: '#b45309', bg: 'rgba(255,251,235,0.84)' },
    { id: 'isl19', order: 19, zone: 'ind2', title: '応用総合原価計算', subtitle: '仕損/減損の度外視法・工程別(累加法)・組別・等級別', x: 9060, y: 9380, w: 3560, h: 1560, color: '#c2410c', bg: 'rgba(255,247,237,0.84)' },
    { id: 'isl20', order: 20, zone: 'ind2', title: '製造原価報告書(C/R)と本社工場会計', subtitle: 'C/RとP/Lのつながり・工場独立会計の代行仕訳', x: 12820, y: 5900, w: 3580, h: 1540, color: '#e11d48', bg: 'rgba(255,241,242,0.84)' },
    { id: 'isl21', order: 21, zone: 'ind2', title: '標準原価計算と差異分析', subtitle: '標準原価カード・差異分析ボックス図・シュラッター図完全版', x: 12820, y: 7640, w: 3580, h: 1540, color: '#dc2626', bg: 'rgba(254,242,242,0.84)' },
    { id: 'isl22', order: 22, zone: 'ind2', title: '直接原価計算とCVP分析（ゴール島）', subtitle: '高低点法・固定費調整・損益分岐点・安全余裕率', x: 12820, y: 9380, w: 3580, h: 1560, color: '#9333ea', bg: 'rgba(250,245,255,0.86)' }
  ];

  // 島内に重なりゼロでカードを自動グリッド配置する登録ヘルパー
  window.BokiApp.registerIslandCards = function (islandId, cols, specs) {
    const isl = window.BokiApp.ISLANDS.find((i) => i.id === islandId);
    if (!isl) throw new Error('Unknown islandId: ' + islandId);

    const padX = 44;
    const padTop = 128;
    const padBottom = 36;
    const gapX = 32;
    const gapY = 28;
    const usableW = isl.w - padX * 2;
    const colW = Math.floor((usableW - gapX * (cols - 1)) / cols);

    // 行グループ化（span対応）
    const rows = [];
    let curRow = [];
    let curSpan = 0;
    specs.forEach((sp) => {
      const span = Math.min(cols, sp.span || 1);
      if (curSpan + span > cols) {
        rows.push(curRow);
        curRow = [];
        curSpan = 0;
      }
      curRow.push({ sp, span });
      curSpan += span;
    });
    if (curRow.length > 0) rows.push(curRow);

    const usableH = isl.h - padTop - padBottom;
    const rowH = Math.floor((usableH - gapY * (rows.length - 1)) / rows.length);

    rows.forEach((row, rIdx) => {
      let colCursor = 0;
      row.forEach(({ sp, span }) => {
        const cx = isl.x + padX + colCursor * (colW + gapX);
        const cy = isl.y + padTop + rIdx * (rowH + gapY);
        const cw = colW * span + gapX * (span - 1);
        const ch = rowH;
        window.BokiApp.CARDS.push(Object.assign({}, sp, {
          islandId,
          x: cx,
          y: cy,
          w: cw,
          h: ch
        }));
        colCursor += span;
      });
    });
  };
})();
