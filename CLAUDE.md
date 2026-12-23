# CLAUDE.md

Claude Code がこのリポジトリで作業するときの前提とルールです。
人間向けの説明（セットアップ・コマンド一覧・ディレクトリ）は [README.md](README.md) にあります。

## このアプリは何か

ブラウザで URL を開いたとき、ネットワークから PC 内部・ソフトウェアまでの各レイヤーで何が起きているかを、**同じ瞬間（共時的）に** 見比べられる学習用 Web アプリ。

- 対象読者: 1〜5年目の IT 社員。資格の用語（DNS、TCP、RAM など）は知っているが、それらがどう組み合わさって Web アクセスが成り立つのか、なぜその技術が選ばれたのかがつながっていない人。
- 粒度: パケットの中身の細部までは書かず、流れをつかめる粒度にする。
- 軸: プロトコルごとではなく「この動作をしたいとき」ごとにシナリオを作る（複数のプロトコルを組み合わせ、必要な部分だけ扱う）。
- 最初のシナリオ: 「https://example.com を開く」。段階は DNS → TCP → TLS → HTTP → 描画（URL クリックは前提、HTTP/1.1 想定）。段階の中に小ステップがある2階層。
- ズーム: 見る場所（全体／端末の中／ネットワークの中）は部品のクリックで選び、中に入ってから ＋/− で大きさを変える。中から全体へは「全体に戻る」ボタン。プロトコルの層は色分けで見せる（[ADR 0005](docs/adr/0005-zoom-two-axes.md)、[Discovery](docs/discovery/zoom.md)）。

## 一番大事な作業ルール：代行しすぎない

これは作者（そた）が **TypeScript / React / BDD を学ぶためのプロジェクト** です。

- アプリ本体（`src/App.tsx` やコンポーネント）の実装は、作者が自分で書く。Claude は頼まれない限り実装コードを丸ごと書かない。
- Claude の役割はヒント、解説、レビュー、方針の相談相手。答えを出す前に「どこを見ればいいか」「何を調べればいいか」を示す。
- 作者が「書いて」「直して」とはっきり頼んだときは書いてよい。その場合も、なぜそう書くのかを短く説明する。
- テスト基盤・設定ファイル・ドキュメント・ステップ定義など、学習の主眼でない部分は手伝ってよい。迷ったら聞く。

## BDD の進め方

1. **Discovery**: ルール・具体例・疑問を `docs/discovery/<feature>.md` に書き出す
2. **Formulation**: `features/<feature>.feature` に Gherkin で書く
3. **Automation**: `features/steps/<feature>.steps.ts` にステップ定義を書く
4. 作者が **1シナリオずつ `@wip` を外し、`npm run test:bdd` で赤を確認 → 実装して緑** にする

### Gherkin の約束

- キーワードは英語（`Feature` / `Rule` / `Scenario` / `Given` / `When` / `Then`）、本文は日本語（[ADR 0003](docs/adr/0003-gherkin-language.md)）。
- 未実装のシナリオには `@wip` を付ける。`playwright.config.ts` の `tags: 'not @wip'` で bddgen の対象から外れる（[ADR 0004](docs/adr/0004-wip-tag.md)）。`@wip` はシナリオ単位で付ける。
- `features/app.feature` は古い日本語キーワード（`# language: ja`）のまま。触るときに英語キーワードへ揃える。

### 画面の約束（open-url のステップ定義が前提にしている構造）

詳細は `features/steps/open-url.steps.ts` の冒頭コメント。実装はこれを満たせば緑になる。

- シナリオ名は見出し（h1〜h6）で表示する
- ステップ選択は `<select aria-label="ステップ選択">`
  - 段階ごとに `<optgroup label="DNS">` などでまとめる
  - 小ステップは `<option>TCP：コネクション確立</option>` のように「段階：小ステップ」（全角コロン）
- 図は `<figure>`、説明は `<section aria-label="説明">`
- 「前へ」「次へ」ボタン。最初のステップでは「前へ」、最後のステップでは「次へ」が非活性

ステップ定義は role / アクセシブルネームで要素を探す（`getByRole`）。CSS クラスや data-testid に頼らない。

## 技術スタック

- TypeScript + React 19 + Vite（[ADR 0001](docs/adr/0001-tech-stack.md)）。バックエンドは未決（Java か Go）。第1サイクルは静的サイト。
- MUI（`@mui/material`、画面の部品。[ADR 0006](docs/adr/0006-ui-library-mui.md)）
- Storybook 10（部品づくり、`src/**/*.stories.tsx`。a11y アドオンあり）
- Vitest（単体テスト `src/**/*.test.ts(x)`、Storybook のストーリーもテストとして実行）
- Playwright + playwright-bdd（E2E、`features/`）
- oxlint（lint）
- 開発環境は主に WSL。CI は GitHub Actions、`main` に入ると GitHub Pages に公開。

## コマンド

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバー |
| `npm run lint` | oxlint |
| `npm run build` | 型チェック + ビルド |
| `npm run test:unit` | Vitest 単体テスト |
| `npm run test:stories` | Storybook のストーリーをテスト |
| `npm run test:bdd` | `bddgen` してから Playwright で Gherkin を実行 |
| `npm test` | 上の3つのテストすべて |

CI（`.github/workflows/ci.yml`）は lint → build → test:unit → test:stories → test:bdd の順に走る。

## ディレクトリ

```
features/                 Gherkin（.feature）
features/steps/           ステップ定義（fixtures.ts で Given/When/Then を作る）
src/                      React アプリ本体・ストーリー・単体テスト
docs/discovery/           Discovery の結果（feature ごと）
docs/adr/                 軽量 ADR（設計判断の記録）
docs/scenario-backlog.md  シナリオ候補・アイデア置き場（受信箱 → 候補 → 採用済み/見送り）
```

## ドキュメントの約束

- 設計判断をしたら `docs/adr/` に ADR を足す。書き方とテンプレートは [docs/adr/README.md](docs/adr/README.md)。ファイル名は `NNNN-短い名前.md`（4桁連番）、A4 半分程度。決め直すときは消さずにステータスを変えて新しい ADR を足す。
- 新しいシナリオのアイデアは `docs/scenario-backlog.md` の受信箱へ。
- ドキュメント・コメント・コミットメッセージは日本語で書く。

## 作業の進め方

- 作業はブランチを切って PR で出す。`main` に直接 push しない。
- コミットメッセージは `feat:` / `test:` / `docs:` などの接頭辞 + 日本語の要約。
- 新しい機能は1サイクル（〜2027年3月）でアジャイルに少しずつ足す。大きく先回りした実装はしない。
