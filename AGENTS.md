# AGENTS.md — AIエージェント作業規約・アーキテクチャ指針

このドキュメントは、本リポジトリ（簿記2級 完全2次元マップ教材）を編集・拡張する開発者およびAIエージェント向けの最上位ガードレールです。作業前に必ず本ファイルおよび `docs/SPEC.md`、`docs/DECISIONS.md` を確認してください。

---

## 1. 絶対制約（Non-Negotiable Constraints）

1. **`file://` 直開き・外部依存ゼロの維持**
   - `index.html` をローカルブラウザで直接開くだけで完全動作する構成を死守すること。
   - `package.json` 必須のバンドル前提構成や、CORSエラーの原因となる `<script type="module">`（ES Modules `import`/`export`）、ローカルHTTPサーバー必須の `fetch()` 読み込みを導入しないこと。
   - 外部CDN（フォント・アイコン・CSS/JSライブラリ）や外部API通信を追加せず、完全オフライン完結を維持すること。
2. **空間UI原則（最小HUD・サイドバー禁止）**
   - 学習コンテンツはすべて2次元キャンバス（`#world`）上の空間配置カードとして表現し、画面を占有する固定サイドバーやモーダル遷移を追加しないこと。
   - 固定UI（HUD）は上部ルートバー（`.hud-top`）、左下検索・ズームバー（`.hud-bottom-left`）、右下ミニマップ（`.hud-minimap`）の最小構成を維持すること。
3. **シークレット・個人パス厳禁**
   - APIキー・トークン・認証情報や、開発PC固有のローカル絶対パスをソースコード・ドキュメント・コメントに一切記載しないこと。
4. **ドキュメント同期**
   - 機能・UI・操作方法・URLパラメータ等のユーザー可視仕様を変更した場合は、完了前に `docs/SPEC.md` および `README.md` / `README.ja.md` / `README.zh-CN.md` の3言語を必ず同期更新すること。

---

## 2. ディレクトリ地図

```text
.
├── index.html                      # エントリHTML（キャンバスレイヤー・最小HUD・defer読込順定義）
├── css/
│   ├── base.css                    # CSS変数（カラーパレット・5要素色・フォント）・リセット
│   ├── canvas.css                  # ビューポート・ワールドグリッド・島・カード枠・HUD・ミニマップ
│   ├── lod.css                     # LOD 0〜3 のズーム段階別表示切替ルール
│   └── boki-components.css         # 仕訳・T勘定・精算表・原価ボックス・SVG図表・確認問題スタイル
├── js/
│   ├── app.js                      # 初期化・URLパラメータ解釈・HUDイベント・キーボード操作統合
│   ├── engine/
│   │   ├── storage.js              # localStorage 永続化・JSONエクスポート/インポート
│   │   ├── spatial-index.js        # 1000pxセル空間インデックス（ビューポート内高速検索）
│   │   ├── camera.js               # パン・カーソル中心ズーム・LOD判定・イージング飛行（flyTo）
│   │   ├── renderer.js             # DOM仮想化マウント・LOD2遅延ハイドレーション・SVG矢印描画
│   │   ├── minimap.js              # 右下SVGミニマップ描画・クリック/ドラッグ移動
│   │   └── route-nav.js            # 推奨ルート移動（島01〜22）・インクリメンタル論点検索
│   ├── components/
│   │   ├── journal.js              # 仕訳ブロック（5要素バッジ・借方/貸方2列）
│   │   ├── t-account.js            # T勘定（総勘定元帳・ハイライト・締切合計線）
│   │   ├── worksheet.js            # 8桁精算表テーブル
│   │   ├── consolidation.js        # 連結精算表テーブル
│   │   ├── statements.js           # 勘定式/報告式 財務諸表・比較表汎用テーブル
│   │   ├── cost-box.js             # 総合原価計算ボックス図（進捗バー付き）
│   │   ├── schlatter.js            # シュラッター図（公式法変動予算SVG）
│   │   ├── variance-box.js         # 標準原価計算 差異分析ボックス図SVG
│   │   ├── cvp-chart.js            # CVP分析（損益分岐点グラフSVG）
│   │   └── quiz-inline.js          # インライン確認問題（選択式・数値入力式・イベント委譲）
│   └── data/
│       ├── islands.js              # 全22島の座標/メタ定義＋重なり防止グリッド配置ヘルパー
│       ├── edges.js                # 推奨学習ルート矢印（route）＋論点間知識リンク矢印（rel）
│       ├── zone1-boki3-basic.js    # 島01〜02（簿記3級：入門・期中取引）
│       ├── zone2-boki3-closing.js  # 島03〜04（簿記3級：固定資産・決算・精算表）
│       ├── zone3-comm2-part1.js    # 島05〜08（商業簿記2級：現金債権・商品・有価証券・固定資産/リース）
│       ├── zone4-comm2-part2.js    # 島09〜11（商業簿記2級：引当金/外貨・純資産・税効果/財務諸表）
│       ├── zone5-comm2-consol.js   # 島12〜13（商業簿記2級：本支店会計・連結会計）
│       ├── zone6-ind2-part1.js     # 島14〜17（工業簿記2級：全体像・費目別・部門別・個別原価計算）
│       └── zone7-ind2-part2.js     # 島18〜22（工業簿記2級：総合原価・C/R本社工場・標準原価・直接/CVP）
└── docs/
    ├── SPEC.md                     # 実装済み機能仕様書（事実ベース）
    ├── DECISIONS.md                # 設計判断・Non-Goals・技術負債バックログ
    └── VERIFY.md                   # 非破壊スモークテスト手順
```

---

## 3. 現行コード規約（多数派パターンの凍結）

新規コードの追加・既存コードの修正時は、以下の現行パターンに厳密に合わせること。

1. **モジュール定義と名前空間**
   - すべてのJSファイルは即時関数 `(function () { ... })();` でスコープを閉じ、グローバル公開は `window.BokiApp`（UI部品は `window.BokiApp.Components`）配下のみとする。
   - `index.html` の `<script defer src="...">` の読み込み順序（`engine基盤` → `components` → `islands` → `zone1..7` → `edges` → `renderer/minimap/route-nav` → `app.js`）を壊さないこと。
2. **命名規則**
   - ファイル名：`kebab-case.js` / `kebab-case.css`
   - エンジンクラス：`PascalCase`（例：`Camera`, `Renderer`, `RouteNav`）
   - UIコンポーネント関数：`window.BokiApp.Components.<camelCase>(data, cardId)` で純粋なHTML文字列を返す関数として実装する。
   - データID：島は `isl01`〜`isl22`（2桁ゼロ埋め）、カードは `c<島番号2桁>_<連番2桁>`（例：`c01_01`）。
   - CSSクラス：`kebab-case`、状態フラグは `.is-done`, `.is-panning`, `.is-hidden`, `.is-correct`, `.is-wrong`, `.is-highlight` の `is-*` プレフィックスを基本とする。
3. **カード配置とパフォーマンス**
   - カードの手動座標直書きは避け、`window.BokiApp.registerIslandCards(islandId, cols, specs)` を使って島フレーム内に重なりゼロでグリッド登録すること。
   - キャンバス上の動的カードに対するクリックイベントは、個別カードへのリスナー登録ではなく `worldEl` または `document` でのイベント委譲（`e.target.closest(...)`）で処理すること。
4. **ストレージ互換性**
   - `localStorage` キー `boki2_2d_canvas_state_v1` のデータ構造（`doneCards`, `quizResults`, `camera`, `showEdges`）の後方互換性を維持し、既存の進捗JSONファイルが読み込めなくなる破壊的変更を行わないこと。

---

## 4. 既知の外れ値・注意点メモ（変更時の罠）

- **ワールド寸法の複数箇所定義**：ワールドサイズ `16800 × 11400` は `js/engine/camera.js`（`WORLD_W`, `WORLD_H`）のほか、`index.html`（`#edges-layer` と `#minimap-svg` の `viewBox`）、`css/canvas.css`（`.world` の `width`/`height`）、`js/engine/minimap.js`（背景 `<rect>`）にも記載されている。キャンバス寸法を拡張する場合は全箇所を同期すること。
- **LODバッジ初期文字列**：`index.html` 内の初期表記は `LOD1 俯瞰`、`js/app.js` の `LOD_LABELS[1]` は `LOD1 島俯瞰` となっており、起動時にJS側で上書きされる。
- **クイズフィードバックの状態クラス**：カードやボタンの状態は `.is-*` で統一されているが、クイズ判定メッセージ枠（`.quiz-feedback`）のみ `.ok` / `.ng` を使用している。
