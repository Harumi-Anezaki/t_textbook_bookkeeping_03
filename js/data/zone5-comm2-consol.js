(function () {
  const reg = window.BokiApp.registerIslandCards;

  // 島12：本支店会計
  reg('isl12', 3, [
    {
      id: 'c12_01', type: 'concept', importance: 3,
      title: '12-1. 本店勘定・支店勘定と未達事項の整理',
      summary: '本店と支店は「1つの会社」なので、内部のやり取り（支店勘定・本店勘定）は必ず同額で一致し相殺消去される。',
      keywords: '本支店会計 本店勘定 支店勘定 未達事項 支店へ売上 本店より仕入',
      blocks: [
        { type: 'p', text: '本店の帳簿にある<strong>「支店」勘定（資産的）</strong>と、支店の帳簿にある<strong>「本店」勘定（純資産的）</strong>は鏡写しの関係。ズレていたら<strong>未達事項</strong>（片方しか記帳していない取引）を処理して一致させます！' },
        { type: 'tAccount', accounts: [
          { title: '本店側：支店勘定', left: [{ label: '現金送付', amt: 50000 }, { label: '商品発送', amt: 80000 }], right: [{ label: '残高', amt: 130000, highlight: true }] },
          { title: '支店側：本店勘定', left: [{ label: '残高', amt: 130000, highlight: true }], right: [{ label: '現金到着', amt: 50000 }, { label: '未達商品(整理)', amt: 80000, highlight: true }] }
        ]}
      ]
    },
    {
      id: 'c12_02', type: 'journal', importance: 3,
      title: '12-2. 内部取引の相殺と「繰延内部利益」の控除',
      summary: '本店が支店に利益を乗せて送った商品のうち、支店に売れ残った分の内部利益は会社全体では未実現！',
      keywords: '内部利益 繰延内部利益 繰延内部利益戻入 繰延内部利益控除 合併財務諸表',
      blocks: [
        { type: 'p', text: '本店が原価100円の商品を<strong>20%の利益を付加（120円）</strong>して支店に送った場合、支店の期末在庫にある利益分は外部に売れていないので取り消します。' },
        { type: 'formula', text: '期末内部利益 ＝ 支店期末商品のうち本店仕入分 × 利益率 ÷ (1 ＋ 利益率)' },
        { type: 'journal', caption: '支店の期末商品（本店仕入分）60,000円（原価に20%加算）の内部利益を控除',
          debit: [{ acct: '繰延内部利益控除', el: 'expense', amt: 10000 }],
          credit: [{ acct: '繰延内部利益', el: 'asset', amt: 10000 }],
          note: '60,000 × 0.2 ÷ 1.2 ＝ 10,000円！期首の繰延内部利益があれば逆仕訳（繰延内部利益戻入）を行います。'
        }
      ]
    },
    {
      id: 'c12_03', type: 'quiz', importance: 3,
      title: '12-3. 確認問題：本支店会計の内部利益',
      summary: '「原価に25%加算」の内部利益を一発で計算しよう。',
      keywords: '確認問題 内部利益 本支店会計',
      blocks: [
        { type: 'quiz', id: 'q12_1', kind: 'number',
          question: '本店は支店へ商品を原価に25%の利益を付加して発送している。支店の期末商品棚卸高のうち本店仕入分が100,000円あるとき、控除すべき内部利益はいくら？',
          answer: 20000, unit: '円', placeholder: '20000',
          explain: '100,000 × 0.25 ÷ 1.25 ＝ 20,000円です（原価80,000円＋内部利益20,000円＝100,000円）。'
        }
      ]
    }
  ]);

  // 島13：連結会計（商業簿記ラスボス島：縦長2列×5行＝充実の完全攻略）
  reg('isl13', 2, [
    {
      id: 'c13_01', type: 'concept', importance: 3, span: 2,
      title: '13-1. 連結会計の全体像と「タイムテーブル」攻略法',
      summary: '第2問で出題率トップクラス！親会社(P)と子会社(S)を1つのグループとみなし、内部取引・資本をすべて消去する。',
      keywords: '連結会計 親会社 子会社 タイムテーブル のれん 非支配株主持分 支配獲得日',
      blocks: [
        { type: 'p', text: '連結財務諸表は<strong>「P社とS社の財務諸表を単純合算し、グループ内部の資本・取引・未実現利益を修正消去仕訳で消す」</strong>ことで作ります。2級では必ず<strong>タイムテーブル</strong>を書くとミスが激減します！' },
        { type: 'statements', mode: 'report', title: '連結タイムテーブル（例：P社がS社株式80%を1,000千円で取得／S社純資産：資本金800・利益剰余金200）', unit: '千円',
          headers: ['時点', 'S社 資本金', 'S社 利益剰余金', 'P社持分(80%)', '非支配持分(20%)', 'のれん(10年償却)'],
          rows: [
            { cells: ['X1/3/31 支配獲得日', 800, 200, 800, 200, '1,000−800 ＝ 200'], accent: true },
            { cells: ['X2/3/31 当期純利益(+150) / 配当(−50)', 800, 300, '＋120 / −40', '＋30 / −10', '償却 −20 → 残180'] }
          ]
        }
      ]
    },
    {
      id: 'c13_02', type: 'journal', importance: 3,
      title: '13-2. 支配獲得日の開始仕訳（投資と資本の相殺消去）',
      summary: 'P社の「S社株式」とS社の「純資産」を相殺！差額が「のれん」、残りの株主分が「非支配株主持分」。',
      keywords: '開始仕訳 投資と資本の相殺消去 のれん 非支配株主持分 子会社株式',
      blocks: [
        { type: 'journal', caption: 'X1/3/31 支配獲得日の連結修正仕訳（80%を1,000千円で取得）',
          debit: [
            { acct: '資本金', el: 'equity', amt: 800 },
            { acct: '利益剰余金', el: 'equity', amt: 200 },
            { acct: 'のれん', el: 'asset', amt: 200 }
          ],
          credit: [
            { acct: 'S社株式', el: 'asset', amt: 1000 },
            { acct: '非支配株主持分', el: 'equity', amt: 200 }
          ],
          note: '土地等に時価評価差額がある場合は「評価差額（純資産）」も相殺対象に含めます。'
        }
      ]
    },
    {
      id: 'c13_03', type: 'journal', importance: 3,
      title: '13-3. 連結2年目以降の3大ルーティン仕訳',
      summary: '①のれん償却、②子会社当期純利益の非支配按分、③子会社配当金の修正！毎回この3点セットを切る。',
      keywords: 'のれん償却 非支配株主に帰属する当期純利益 受取配当金 連結2年目 開始仕訳',
      blocks: [
        { type: 'journal', caption: '① のれんの償却（200÷10年＝20千円）',
          debit: [{ acct: 'のれん償却', el: 'expense', amt: 20 }],
          credit: [{ acct: 'のれん', el: 'asset', amt: 20 }]
        },
        { type: 'journal', caption: '② S社当期純利益150のうち非支配株主(20%)分30を按分',
          debit: [{ acct: '非支配株主に帰属する当期純利益', el: 'expense', amt: 30 }],
          credit: [{ acct: '非支配株主持分', el: 'equity', amt: 30 }]
        },
        { type: 'journal', caption: '③ S社配当50（P社受取40・非支配10）の修正',
          debit: [
            { acct: '受取配当金', el: 'revenue', amt: 40 },
            { acct: '非支配株主持分', el: 'equity', amt: 10 }
          ],
          credit: [{ acct: '利益剰余金（配当）', el: 'equity', amt: 50 }]
        }
      ]
    },
    {
      id: 'c13_04', type: 'journal', importance: 3,
      title: '13-4. 成果連結①：債権債務・取引高の相殺消去と貸倒引当金',
      summary: 'P↔S間の売上/仕入、売掛金/買掛金はグループ内取引なので全額消去。連動して貸倒引当金も戻す！',
      keywords: '成果連結 債権債務の相殺 取引高の相殺 貸倒引当金調整',
      blocks: [
        { type: 'journal', caption: 'P社→S社への売上500、期末売掛金100（貸倒引当金2%設定済）の消去',
          debit: [
            { acct: '売上高', el: 'revenue', amt: 500 },
            { acct: '買掛金', el: 'liability', amt: 100 },
            { acct: '貸倒引当金', el: 'asset', amt: 2 }
          ],
          credit: [
            { acct: '売上原価', el: 'expense', amt: 500 },
            { acct: '売掛金', el: 'asset', amt: 100 },
            { acct: '貸倒引当金繰入', el: 'expense', amt: 2 }
          ],
          note: '債権を消したら「貸倒引当金も消す」のを忘れないのが2級合格のコツ！'
        }
      ]
    },
    {
      id: 'c13_05', type: 'journal', importance: 3,
      title: '13-5. 成果連結②：未実現利益の消去（ダウン vs アップストリーム）',
      summary: '子会社→親会社（アップストリーム）だけは非支配株主持分にも未実現利益を負担させる！',
      keywords: '未実現利益 ダウンストリーム アップストリーム 期末商品 土地 固定資産',
      blocks: [
        { type: 'journal', caption: 'ダウンストリーム（P→S）：S社期末在庫にP社の利益40が含まれている',
          debit: [{ acct: '売上原価', el: 'expense', amt: 40 }],
          credit: [{ acct: '商品', el: 'asset', amt: 40 }],
          note: '翌期は開始仕訳で（借）利益剰余金40／（貸）売上原価40（実現）を切ります！'
        },
        { type: 'journal', caption: 'アップストリーム（S→P）：P社期末在庫にS社利益40（非支配20%＝8を按分！）',
          debit: [{ acct: '非支配株主持分', el: 'equity', amt: 8 }],
          credit: [{ acct: '非支配株主に帰属する当期純利益', el: 'expense', amt: 8 }],
          note: '※上記の（借）売上原価40／（貸）商品40に加えて、この非支配負担仕訳を追加！'
        }
      ]
    },
    {
      id: 'c13_06', type: 'diagram', importance: 3, span: 2,
      title: '13-6. 連結精算表（P社＋S社＋修正消去＝連結F/S）',
      summary: '第2問のゴール！支配獲得後1年目（のれん償却20・非支配利益30・配当50・内部売上500消去）の全体像。',
      keywords: '連結精算表 連結財務諸表 のれん 非支配株主持分',
      blocks: [
        { type: 'consolidation', title: '連結精算表（X2/3/31 抜粋・実例）', unit: '千円', rows: [
          { name: '売上高', p: 3000, s: 1200, adjD: 500, adjC: '', consol: 3700 },
          { name: '売上原価', p: 1800, s: 750, adjD: '', adjC: 500, consol: 2050 },
          { name: 'のれん償却', p: '', s: '', adjD: 20, adjC: '', consol: 20 },
          { name: '受取配当金', p: 40, s: '', adjD: 40, adjC: '', consol: 0 },
          { name: '非支配株主帰属利益', p: '', s: '', adjD: 30, adjC: '', consol: 30, accent: true },
          { name: 'S社株式', p: 1000, s: '', adjD: '', adjC: 1000, consol: 0 },
          { name: 'のれん', p: '', s: '', adjD: 200, adjC: 20, consol: 180, accent: true },
          { name: '資本金', p: 2000, s: 800, adjD: 800, adjC: '', consol: 2000 },
          { name: '利益剰余金（期末）', p: 900, s: 300, adjD: 290, adjC: 50, consol: 960 },
          { name: '非支配株主持分', p: '', s: '', adjD: 10, adjC: 230, consol: 220, accent: true }
        ]},
        { type: 'point', text: '連結B/Sの<strong>資本金は必ずP社単独の金額</strong>になり、S社株式は必ず<strong>0</strong>になります。検算に使いましょう！' }
      ]
    },
    {
      id: 'c13_07', type: 'quiz', importance: 3, span: 2,
      title: '13-7. 確認問題：連結会計ラスボス演習',
      summary: 'のれんの算定とアップストリームの非支配負担を完全制覇しよう。',
      keywords: '確認問題 連結会計 のれん 非支配株主持分 アップストリーム',
      blocks: [
        { type: 'quiz', id: 'q13_1', kind: 'number',
          question: 'P社はS社（資本金500千円・利益剰余金300千円）の発行済株式75%を700千円で取得した。支配獲得日に計上される「のれん」はいくら？（単位：千円）',
          answer: 100, unit: '千円', placeholder: '100',
          explain: 'S社純資産は 500 ＋ 300 ＝ 800千円。P社持分75%は 800 × 0.75 ＝ 600千円。取得原価700 − 600 ＝ 100千円がのれんです！'
        },
        { type: 'quiz', id: 'q13_2', kind: 'choice',
          question: '未実現利益の消去において、「非支配株主持分」の減少仕訳が必要になるのはどちら？',
          options: [
            'アップストリーム（子会社 S → 親会社 P への販売）',
            'ダウンストリーム（親会社 P → 子会社 S への販売）',
            'どちらでも常に必要',
            'どちらでも不要'
          ],
          answerIndex: 0,
          explain: 'アップストリームでは子会社S社が計上した利益を取り消すため、S社の利益の一部を持つ非支配株主にも負担させます。'
        }
      ]
    }
  ]);
})();
