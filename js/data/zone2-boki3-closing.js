(function () {
  const reg = window.BokiApp.registerIslandCards;

  // 島03：債権債務・固定資産・経過勘定
  reg('isl03', 3, [
    {
      id: 'c03_01', type: 'journal', importance: 3,
      title: '3-1. 前払金/前受金・立替金/預り金・仮払金/仮受金',
      summary: '似た名前の債権・債務6ペアを「お金の流れ」で一発整理。',
      keywords: '前払金 前受金 立替金 預り金 仮払金 仮受金 所得税預り金 社会保険料預り金',
      blocks: [
        { type: 'statements', mode: 'report', title: '3級頻出の債権・債務ペア一覧', headers: ['状況', '資産（左）', '負債（右）'],
          rows: [
            { cells: ['手付金（商品売買）', '前払金', '前受金'] },
            { cells: ['他人の分を一時負担/預り', '立替金', '預り金（源泉税等）'] },
            { cells: ['金額・内容が未確定', '仮払金（出張概算等）', '仮受金（不明入金）'] },
            { cells: ['商品以外の売買の後払い', '未収入金', '未払金'] }
          ]
        },
        { type: 'journal', caption: '給料250,000円から所得税20,000円・社会保険料30,000円を天引きして振込',
          debit: [{ acct: '給料', el: 'expense', amt: 250000 }],
          credit: [
            { acct: '所得税預り金', el: 'liability', amt: 20000 },
            { acct: '社会保険料預り金', el: 'liability', amt: 30000 },
            { acct: '普通預金', el: 'asset', amt: 200000 }
          ]
        }
      ]
    },
    {
      id: 'c03_02', type: 'journal', importance: 3,
      title: '3-2. 有形固定資産と定額法減価償却・売却',
      summary: '建物・備品は耐用年数にわたって費用化（間接法）。月割計算と売却損益に注意。',
      keywords: '固定資産 減価償却 定額法 減価償却累計額 固定資産売却益 固定資産売却損',
      blocks: [
        { type: 'formula', text: '1年の減価償却費（定額法）＝（取得原価 − 残存価額）÷ 耐用年数' },
        { type: 'journal', caption: '取得原価100,000円・残存0円・耐用年数5年の備品を期末に減価償却（間接法）',
          debit: [{ acct: '減価償却費', el: 'expense', amt: 20000 }],
          credit: [{ acct: '備品減価償却累計額', el: 'asset', amt: 20000 }],
          note: '累計額は「資産のマイナス（評価勘定）」なので貸方に溜まります。期中取得は月割計算！'
        },
        { type: 'journal', caption: '上記の備品（累計額60,000円＝帳簿価額40,000円）を45,000円で売却（未収）',
          debit: [
            { acct: '備品減価償却累計額', el: 'asset', amt: 60000 },
            { acct: '未収入金', el: 'asset', amt: 45000 }
          ],
          credit: [
            { acct: '備品', el: 'asset', amt: 100000 },
            { acct: '固定資産売却益', el: 'revenue', amt: 5000 }
          ]
        }
      ]
    },
    {
      id: 'c03_03', type: 'concept', importance: 3,
      title: '3-3. 費用・収益の繰延べと見越し（経過勘定）',
      summary: '「当期分だけP/Lに載せる」ための4兄弟：前払費用・前受収益・未払費用・未収収益。',
      keywords: '経過勘定 前払費用 前受収益 未払費用 未収収益 繰延 見越 再振替仕訳',
      blocks: [
        { type: 'p', text: '保険料や利息など<strong>時間の経過で発生する費用・収益</strong>は、現金のやり取り時期にかかわらず「当期に属する月数分だけ」をP/Lに計上します。' },
        { type: 'statements', mode: 'report', title: '経過勘定4パターン早見表', headers: ['処理', '意味', '決算整理仕訳（借 ／ 貸）', '翌期首'],
          rows: [
            { cells: ['費用の繰延', '翌期分を払いすぎ', '前払費用(資) ／ 支払保険料(費)', '逆仕訳(再振替)'] },
            { cells: ['収益の繰延', '翌期分をもらいすぎ', '受取家賃(収) ／ 前受収益(負)', '逆仕訳(再振替)'] },
            { cells: ['費用の見越', '当期分がまだ未払い', '支払利息(費) ／ 未払費用(負)', '逆仕訳(再振替)'] },
            { cells: ['収益の見越', '当期分がまだ未収', '未収収益(資) ／ 受取利息(収)', '逆仕訳(再振替)'] }
          ]
        },
        { type: 'point', text: '翌期首には必ず<strong>再振替仕訳（決算整理の真逆）</strong>を行います。' }
      ]
    },
    {
      id: 'c03_04', type: 'journal', importance: 2,
      title: '3-4. 消費税（税抜方式）と法人税等',
      summary: '仮払消費税と仮受消費税を期末に相殺して未払消費税へ。法人税は仮払法人税等と相殺。',
      keywords: '消費税 仮払消費税 仮受消費税 未払消費税 法人税等 仮払法人税等 未払法人税等',
      blocks: [
        { type: 'journal', caption: '決算時：仮受消費税50,000円・仮払消費税32,000円を清算',
          debit: [{ acct: '仮受消費税', el: 'liability', amt: 50000 }],
          credit: [{ acct: '仮払消費税', el: 'asset', amt: 32000 }, { acct: '未払消費税', el: 'liability', amt: 18000 }]
        },
        { type: 'journal', caption: '決算時：法人税等が80,000円と確定（中間納付の仮払法人税等30,000円あり）',
          debit: [{ acct: '法人税、住民税及び事業税', el: 'expense', amt: 80000 }],
          credit: [{ acct: '仮払法人税等', el: 'asset', amt: 30000 }, { acct: '未払法人税等', el: 'liability', amt: 50000 }]
        }
      ]
    },
    {
      id: 'c03_05', type: 'quiz', importance: 3, span: 2,
      title: '3-5. 確認問題：減価償却と経過勘定',
      summary: '決算整理で頻出する月割計算を実際に解いてみよう。',
      keywords: '確認問題 減価償却 前払保険料 経過勘定',
      blocks: [
        { type: 'quiz', id: 'q03_1', kind: 'number',
          question: '10月1日に1年分の保険料24,000円を現金で支払った（決算日は3月31日）。決算整理で計上すべき「前払保険料」はいくら？',
          answer: 12000, unit: '円', placeholder: '12000',
          explain: '当期（10〜3月）が6か月、翌期（4〜9月）が6か月なので、24,000円 × 6/12 ＝ 12,000円を前払保険料として繰り延べます。'
        },
        { type: 'quiz', id: 'q03_2', kind: 'number',
          question: '取得原価300,000円・残存0円・耐用年数5年（定額法）の備品を当期首に売却した。前期末の減価償却累計額が180,000円、売却代金が100,000円のとき、固定資産売却損はいくら？',
          answer: 20000, unit: '円', placeholder: '20000',
          explain: '帳簿価額は 300,000 − 180,000 ＝ 120,000円。100,000円で売ったので 120,000 − 100,000 ＝ 20,000円の売却損です。'
        }
      ]
    }
  ]);

  // 島04：帳簿・試算表・決算と8桁精算表（3級総仕上げ）
  reg('isl04', 3, [
    {
      id: 'c04_01', type: 'journal', importance: 3,
      title: '4-1. 3級の決算整理「しーくりくりしー」と貸倒引当金',
      summary: '売上原価の算定（仕入/繰越商品）と、売掛金に対する貸倒引当金（差額補充法）。',
      keywords: '決算整理 売上原価 しーくりくりしー 繰越商品 貸倒引当金 差額補充法',
      blocks: [
        { type: 'p', text: '三分法では期末に<strong>「しーくり・くりしー」</strong>の仕訳を切って、仕入勘定の中で売上原価を計算します。' },
        { type: 'journal', caption: '期首商品10,000円・期末商品15,000円のときの売上原価算定',
          debit: [{ acct: '仕入', el: 'expense', amt: 10000 }, { acct: '繰越商品', el: 'asset', amt: 15000 }],
          credit: [{ acct: '繰越商品', el: 'asset', amt: 10000 }, { acct: '仕入', el: 'expense', amt: 15000 }],
          note: '売上原価 ＝ 期首商品 ＋ 当期仕入 − 期末商品。'
        },
        { type: 'journal', caption: '売掛金100,000円に2%の貸倒引当金を設定（残高500円あり→差額補充法）',
          debit: [{ acct: '貸倒引当金繰入', el: 'expense', amt: 1500 }],
          credit: [{ acct: '貸倒引当金', el: 'asset', amt: 1500 }],
          note: '必要額2,000円 − 既存残高500円 ＝ 1,500円を追加計上！'
        }
      ]
    },
    {
      id: 'c04_02', type: 'concept', importance: 2,
      title: '4-2. 主要簿・補助簿と帳簿の締切（損益振替）',
      summary: '仕訳帳・総勘定元帳と、現金出納帳・商品有高帳・売掛金元帳などの使い分け。',
      keywords: '主要簿 補助簿 商品有高帳 先入先出法 移動平均法 損益勘定 繰越利益剰余金',
      blocks: [
        { type: 'ul', items: [
          '<strong>主要簿</strong>：仕訳帳・総勘定元帳（必ず作成）',
          '<strong>補助記入帳</strong>：現金出納帳・当座預金出納帳・仕入帳・売上帳・受取手形記入帳など',
          '<strong>補助元帳</strong>：売掛金元帳（得意先別）・買掛金元帳（仕入先別）・<strong>商品有高帳（先入先出法／移動平均法）</strong>'
        ]},
        { type: 'point', text: '決算の最後（帳簿の締切）では、全収益・全費用を<strong>「損益」勘定</strong>へ集め、その差額（当期純利益）を<strong>「繰越利益剰余金」</strong>へ振り替えます。' }
      ]
    },
    {
      id: 'c04_03', type: 'diagram', importance: 3,
      title: '4-3. 完成した損益計算書(P/L)と貸借対照表(B/S)',
      summary: '精算表の右4列がそのままP/LとB/Sになる構造を視覚で掴む。',
      keywords: '損益計算書 貸借対照表 当期純利益 繰越利益剰余金',
      blocks: [
        { type: 'statements', mode: 'account', title: '損益計算書（P/L）', leftHead: '費用', rightHead: '収益', unit: '円',
          left: [
            { name: '売上原価', amt: 115000 },
            { name: '給料', amt: 40000 },
            { name: '減価償却費', amt: 10000 },
            { name: '当期純利益', amt: 35000, accent: true },
            { name: '合計', amt: 200000, total: true }
          ],
          right: [
            { name: '売上', amt: 200000 },
            { name: '', amt: '' },
            { name: '', amt: '' },
            { name: '', amt: '' },
            { name: '合計', amt: 200000, total: true }
          ]
        },
        { type: 'statements', mode: 'account', title: '貸借対照表（B/S）', leftHead: '資産', rightHead: '負債・純資産', unit: '円',
          left: [
            { name: '現金', amt: 120000 },
            { name: '売掛金', amt: 50000 },
            { name: '商品(期末)', amt: 15000 },
            { name: '備品', amt: 100000 },
            { name: '合計', amt: 285000, total: true }
          ],
          right: [
            { name: '買掛金', amt: 40000 },
            { name: '備品減価償却累計額', amt: 30000 },
            { name: '資本金', amt: 180000 },
            { name: '繰越利益剰余金', amt: 35000, accent: true },
            { name: '合計', amt: 285000, total: true }
          ]
        }
      ]
    },
    {
      id: 'c04_04', type: 'diagram', importance: 3, span: 2,
      title: '4-4. 8桁精算表（試算表→修正記入→P/L・B/S の完全連動）',
      summary: '決算整理仕訳を修正記入欄に書き、横計算でP/LとB/Sへ振り分ける全体図。',
      keywords: '精算表 8桁精算表 残高試算表 修正記入 当期純利益',
      blocks: [
        { type: 'worksheet', title: '8桁精算表（実例：しーくり・減価償却反映後）', unit: '円', rows: [
          { name: '現金', tbD: 120000, bsD: 120000 },
          { name: '売掛金', tbD: 50000, bsD: 50000 },
          { name: '繰越商品', tbD: 10000, adjD: 15000, adjC: 10000, bsD: 15000 },
          { name: '備品', tbD: 100000, bsD: 100000 },
          { name: '買掛金', tbC: 40000, bsC: 40000 },
          { name: '備品減価償却累計額', tbC: 20000, adjC: 10000, bsC: 30000 },
          { name: '資本金', tbC: 180000, bsC: 180000 },
          { name: '売上', tbC: 200000, plC: 200000 },
          { name: '仕入', tbD: 120000, adjD: 10000, adjC: 15000, plD: 115000 },
          { name: '給料', tbD: 40000, plD: 40000 },
          { name: '減価償却費', adjD: 10000, plD: 10000 },
          { name: '当期純利益', plD: 35000, bsC: 35000, accent: true },
          { name: '合計', tbD: 440000, tbC: 440000, adjD: 35000, adjC: 35000, plD: 200000, plC: 200000, bsD: 285000, bsC: 285000, total: true }
        ]},
        { type: 'point', text: '黄色行の<strong>当期純利益 35,000円</strong>が、P/Lの借方（左）とB/Sの貸方（右）でピッタリ一致すれば完成です！' }
      ]
    },
    {
      id: 'c04_05', type: 'quiz', importance: 3,
      title: '4-5. 確認問題：3級決算マスター',
      summary: '売上原価と精算表の当期純利益を自力で算出しよう。',
      keywords: '確認問題 売上原価 精算表 貸倒引当金',
      blocks: [
        { type: 'quiz', id: 'q04_1', kind: 'number',
          question: '期首商品棚卸高25,000円、当期商品仕入高180,000円、期末商品棚卸高35,000円のとき、売上原価はいくら？',
          answer: 170000, unit: '円', placeholder: '170000',
          explain: '売上原価 ＝ 25,000 ＋ 180,000 − 35,000 ＝ 170,000円です。'
        },
        { type: 'quiz', id: 'q04_2', kind: 'choice',
          question: '8桁精算表で「当期純利益」が発生した場合、記入される欄の組み合わせはどれ？',
          options: [
            'P/Lの借方（左）と B/Sの貸方（右）',
            'P/Lの貸方（右）と B/Sの借方（左）',
            'P/Lの借方（左）と B/Sの借方（左）',
            '修正記入の借方と貸方'
          ],
          answerIndex: 0,
          explain: '収益＞費用なのでP/Lは借方に利益を記入してバランスさせ、その利益が純資産を増やすためB/Sは貸方に記入します。'
        }
      ]
    }
  ]);
})();
