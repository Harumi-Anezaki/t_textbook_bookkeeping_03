(function () {
  const reg = window.BokiApp.registerIslandCards;

  // 島01：簿記の超入門（4列×2行＝6〜8枚）
  reg('isl01', 3, [
    {
      id: 'c01_01', type: 'concept', importance: 3,
      title: '1-1. 簿記とは？「5つのグループ」とホームポジション',
      summary: '資産・負債・純資産・収益・費用の定位置（左か右か）を最初に覚えれば仕訳は迷わない。',
      keywords: '簿記 入門 5要素 資産 負債 純資産 収益 費用 ホームポジション 借方 貸方',
      blocks: [
        { type: 'p', text: '簿記は、会社のお金やモノの動きを<strong>「左側（借方：かりかた）」</strong>と<strong>「右側（貸方：かしかた）」</strong>に分けて記録するルールです。すべての勘定科目は次の5つのグループに分かれます。' },
        { type: 'statements', mode: 'account', title: '5要素のホームポジション（増えたら定位置・減ったら逆！）', leftHead: '左側が定位置（増えたら左）', rightHead: '右側が定位置（増えたら右）', unit: '位置',
          left: [
            { name: '【資産】現金・売掛金・建物など（財産）', amt: 'B/S 左' },
            { name: '【費用】仕入・給料・家賃など（コスト）', amt: 'P/L 左' }
          ],
          right: [
            { name: '【負債】買掛金・借入金など（借金）', amt: 'B/S 右' },
            { name: '【純資産】資本金・繰越利益剰余金など（元手）', amt: 'B/S 右' },
            { name: '【収益】売上・受取利息など（稼ぎ）', amt: 'P/L 右' }
          ]
        },
        { type: 'point', text: '覚え方：<strong>「資・費（シヒ）は左、負・純・収（フジュンシュウ）は右」</strong>。増えたらホームポジション、減ったら反対側に書きます！' }
      ]
    },
    {
      id: 'c01_02', type: 'journal', importance: 3,
      title: '1-2. 仕訳（しわけ）の作り方と貸借平均の原理',
      summary: '取引を「原因」と「結果」の2面でとらえ、左と右の合計金額を必ず一致させる。',
      keywords: '仕訳 貸借平均 現金 資本金 借入金 売上 仕入',
      blocks: [
        { type: 'p', text: '取引が起きたら、左右の合計金額が必ず一致するように仕訳を切ります（<strong>貸借平均の原理</strong>）。' },
        { type: 'journal', caption: '例1：現金100,000円を出資して会社を設立した',
          debit: [{ acct: '現金', el: 'asset', amt: 100000 }],
          credit: [{ acct: '資本金', el: 'equity', amt: 100000 }],
          note: '現金（資産＋）は左、資本金（純資産＋）は右。'
        },
        { type: 'journal', caption: '例2：商品30,000円を現金で仕入れた',
          debit: [{ acct: '仕入', el: 'expense', amt: 30000 }],
          credit: [{ acct: '現金', el: 'asset', amt: 30000 }],
          note: '仕入（費用＋）は左、現金（資産−）は定位置の逆なので右。'
        },
        { type: 'journal', caption: '例3：商品を50,000円で売り上げ、現金で受け取った',
          debit: [{ acct: '現金', el: 'asset', amt: 50000 }],
          credit: [{ acct: '売上', el: 'revenue', amt: 50000 }],
          note: '現金（資産＋）は左、売上（収益＋）は右。'
        }
      ]
    },
    {
      id: 'c01_03', type: 'diagram', importance: 3,
      title: '1-3. 総勘定元帳（T勘定）への転記ルール',
      summary: '仕訳帳から科目ごとのT勘定へ書き写す。相手科目を書くのが鉄則。',
      keywords: '転記 総勘定元帳 T勘定 相手科目 残高',
      blocks: [
        { type: 'p', text: '仕訳を切ったら、科目ごとの集計表である<strong>総勘定元帳（T勘定）</strong>に書き写します（転記）。仕訳で左にあればT勘定の左に、右にあれば右に記入し、ラベルには<strong>「相手勘定科目」</strong>を書きます。' },
        { type: 'tAccount', accounts: [
          {
            title: '現 金（資産）',
            left: [
              { label: '資本金', amt: 100000, highlight: true },
              { label: '売上', amt: 50000 }
            ],
            right: [
              { label: '仕入', amt: 30000 },
              { label: '次期繰越(残高)', amt: 120000, highlight: true }
            ],
            leftTotal: 150000, rightTotal: 150000
          },
          {
            title: '売 上（収益）',
            left: [{ label: '損益(振替)', amt: 50000 }],
            right: [{ label: '現金', amt: 50000, highlight: true }],
            leftTotal: 50000, rightTotal: 50000
          }
        ]},
        { type: 'point', text: '現金T勘定の左合計150,000 − 右30,000 ＝ 残高120,000円。この「T勘定で残高を追う力」が2級工業簿記でも超役立ちます。' }
      ]
    },
    {
      id: 'c01_04', type: 'diagram', importance: 3,
      title: '1-4. 簿記一巡の手続き（1年間のゴール）',
      summary: '期中仕訳→転記→試算表→決算整理→財務諸表（P/L・B/S）の全体フロー。',
      keywords: '簿記一巡 財務諸表 貸借対照表 損益計算書 当期純利益',
      blocks: [
        { type: 'ul', items: [
          '<strong>① 期中取引</strong>：日々の取引を仕訳帳に記録 → 総勘定元帳へ転記',
          '<strong>② 試算表作成</strong>：転記ミスがないか貸借合計をチェック',
          '<strong>③ 決算整理</strong>：在庫・減価償却・引当金などを期末に調整',
          '<strong>④ 財務諸表作成</strong>：1年間の成績表<strong>「損益計算書(P/L)」</strong>と期末の財産一覧<strong>「貸借対照表(B/S)」</strong>を完成！'
        ]},
        { type: 'statements', mode: 'account', title: 'P/LとB/Sのつながり（当期純利益が橋渡し）', leftHead: 'P/L（成績表）', rightHead: 'B/S（財産一覧）', unit: '関係',
          left: [
            { name: '費用（左）＋ 当期純利益', amt: '収益（右）' },
            { name: '例：仕入30,000＋利益20,000', amt: '売上50,000', accent: true }
          ],
          right: [
            { name: '資産（左）', amt: '負債＋純資産（右）' },
            { name: '例：現金120,000', amt: '資本金100,000＋利益20,000', accent: true }
          ]
        }
      ]
    },
    {
      id: 'c01_05', type: 'quiz', importance: 3, span: 2,
      title: '1-5. 確認問題：ホームポジションと仕訳',
      summary: '5要素の増減ルールを使って基本仕訳を判定しよう。',
      keywords: '確認問題 仕訳 借入金 現金',
      blocks: [
        { type: 'quiz', id: 'q01_1', kind: 'choice',
          question: '銀行から現金200,000円を借り入れたときの仕訳として正しいものはどれ？',
          options: [
            '（借）現金 200,000 ／（貸）借入金 200,000',
            '（借）借入金 200,000 ／（貸）現金 200,000',
            '（借）現金 200,000 ／（貸）売上 200,000',
            '（借）支払利息 200,000 ／（貸）現金 200,000'
          ],
          answerIndex: 0,
          explain: '現金（資産）が増えたので借方（左）、借入金（負債＝返す義務）が増えたので貸方（右）に記入します。'
        },
        { type: 'quiz', id: 'q01_2', kind: 'number',
          question: '期首の現金が50,000円、期中に現金売上が80,000円、現金仕入が35,000円あったとき、期末の現金残高はいくら？',
          answer: 95000, unit: '円', placeholder: '95000',
          explain: '50,000（期首）＋ 80,000（増加） − 35,000（減少） ＝ 95,000円です。'
        }
      ]
    }
  ]);

  // 島02：現金・預金・商品売買の基礎
  reg('isl02', 3, [
    {
      id: 'c02_01', type: 'concept', importance: 3,
      title: '2-1. 簿記上の「現金」と現金過不足',
      summary: '他人振出小切手や郵便為替証書も「現金」。ズレたら現金過不足で一時処理。',
      keywords: '現金 通貨代用証券 他人振出小切手 現金過不足 雑益 雑損',
      blocks: [
        { type: 'p', text: '簿記の「現金」には紙幣・硬貨だけでなく、銀行ですぐ換金できる<strong>通貨代用証券（他人振出小切手・送金小切手・郵便為替証書・配当金領収証など）</strong>も含まれます。' },
        { type: 'journal', caption: '帳簿残高10,000円に対し、実際有高が9,500円だった（500円不足）',
          debit: [{ acct: '現金過不足', el: 'expense', amt: 500 }],
          credit: [{ acct: '現金', el: 'asset', amt: 500 }],
          note: '帳簿を「実際」に合わせる！決算まで原因不明なら借方「雑損」へ振替（過剰なら貸方「雑益」）。'
        },
        { type: 'revision', text: '2027年4月以降の試験では紙の小切手・手形の出題が廃止されますが、2026年度試験（〜2027年3月末）では現行通り出題されます。' }
      ]
    },
    {
      id: 'c02_02', type: 'journal', importance: 3,
      title: '2-2. 当座預金・当座借越と小口現金',
      summary: '自分が振り出した小切手は「当座預金」の減少。定額資金前渡法（インプレストシステム）。',
      keywords: '当座預金 当座借越 小口現金 定額資金前渡法 インプレスト',
      blocks: [
        { type: 'p', text: '<strong>他人振出小切手＝現金</strong>、<strong>自己振出小切手＝当座預金</strong>。この区別は超頻出です！残高を超えて引き出すと<strong>当座借越（負債）</strong>になります。' },
        { type: 'journal', caption: '小口現金係に20,000円を小切手で前渡し（定額資金前渡法）',
          debit: [{ acct: '小口現金', el: 'asset', amt: 20000 }],
          credit: [{ acct: '当座預金', el: 'asset', amt: 20000 }],
          note: '後日、交通費3,000円・消耗品費2,000円の報告と同時に同額を補給した場合：借方（旅費交通費3,000・消耗品費2,000）／貸方（当座預金5,000）。'
        }
      ]
    },
    {
      id: 'c02_03', type: 'journal', importance: 3,
      title: '2-3. 商品売買（三分法）・掛け取引・返品・諸掛',
      summary: '仕入・売上・繰越商品の3科目で処理。付随費用（引取運賃）は仕入原価に含める。',
      keywords: '三分法 仕入 売上 売掛金 買掛金 返品 諸掛 引取運賃 発送費',
      blocks: [
        { type: 'p', text: '3級の基本は<strong>三分法</strong>（仕入・売上・繰越商品）。代金後払いの掛け取引では、売る側が<strong>売掛金（資産）</strong>、買う側が<strong>買掛金（負債）</strong>を使います。' },
        { type: 'journal', caption: '商品40,000円を掛け仕入し、当社負担の引取運賃2,000円を現金払い',
          debit: [{ acct: '仕入', el: 'expense', amt: 42000 }],
          credit: [{ acct: '買掛金', el: 'liability', amt: 40000 }, { acct: '現金', el: 'asset', amt: 2000 }],
          note: '仕入諸掛（引取運賃など）は「仕入」に含める！売上時の当社負担運賃は「発送費（費用）」で別計上。'
        },
        { type: 'point', text: '返品があったときは、仕入・売上の<strong>逆仕訳</strong>を切って取り消します。' }
      ]
    },
    {
      id: 'c02_04', type: 'journal', importance: 2, revision2027: true,
      title: '2-4. 手形取引・電子記録債権（でんさい）・クレジット売掛金',
      summary: '約束手形と電子記録債権・債務の仕訳、クレジット手数料の処理。',
      keywords: '受取手形 支払手形 電子記録債権 電子記録債務 でんさい クレジット売掛金 支払手数料',
      blocks: [
        { type: 'journal', caption: '買掛金50,000円の支払いのため電子記録債務の発生記録を行った',
          debit: [{ acct: '買掛金', el: 'liability', amt: 50000 }],
          credit: [{ acct: '電子記録債務', el: 'liability', amt: 50000 }],
          note: '約束手形の場合は貸方「支払手形」。受け取る側は「受取手形」または「電子記録債権（資産）」。'
        },
        { type: 'journal', caption: '商品100,000円をクレジット払いで販売（信販会社手数料3%）',
          debit: [{ acct: 'クレジット売掛金', el: 'asset', amt: 97000 }, { acct: '支払手数料', el: 'expense', amt: 3000 }],
          credit: [{ acct: '売上', el: 'revenue', amt: 100000 }],
          note: '手数料は販売時に「支払手数料」として費用計上します。'
        },
        { type: 'revision', text: '2027年度からは紙の手形が出題範囲外となり、電子記録債権・債務が中心になります。' }
      ]
    },
    {
      id: 'c02_05', type: 'quiz', importance: 3, span: 2,
      title: '2-5. 確認問題：現金・商品売買・クレジット',
      summary: '引取運賃の算入とクレジット売掛金の計算をマスターしよう。',
      keywords: '確認問題 仕入諸掛 クレジット売掛金',
      blocks: [
        { type: 'quiz', id: 'q02_1', kind: 'number',
          question: '商品80,000円を掛けで仕入れ、当社負担の引取運賃4,500円を現金で支払った。「仕入」勘定の金額はいくら？',
          answer: 84500, unit: '円', placeholder: '84500',
          explain: '仕入諸掛は取得原価に含めるため、80,000 ＋ 4,500 ＝ 84,500円を借方「仕入」とします。'
        },
        { type: 'quiz', id: 'q02_2', kind: 'choice',
          question: '得意先から売掛金回収として「得意先振出の小切手」を受け取ったときの借方科目は？',
          options: ['当座預金', '現金', '受取手形', '小口現金'],
          answerIndex: 1,
          explain: '他人が振り出した小切手は通貨代用証券なので「現金」で処理します（自分が振り出したら当座預金）。'
        }
      ]
    }
  ]);
})();
