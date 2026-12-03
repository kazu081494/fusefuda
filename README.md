# 月花乱舞（げっからんぶ）

同時に伏せて、一斉に開ける。読み合いのカードゲーム（試作）。

## 遊び方

`index.html` をブラウザで開くだけで、CPU と対戦できる。ビルドもサーバーも要らない。

- ルールはゲーム内の「ルールを読む」と [RULES.md](./RULES.md) にある
- デッキと持ち時間の設定は、そのブラウザの中にだけ保存される

## ファイル

- `index.html` … ゲーム本体（HTML・CSS・JavaScript を1ファイルに収めている）
- `RULES.md` … 現在のルールと、そう決めた理由。**ルールを変える前に読むこと**
- `art/PROMPTS.md` … 札の絵を画像生成AIで作るための指示文と決まり。届いた画像は `art/raw/` に置き、`python3 tools/art.py` で `art/cards/` に変換して組み込む
- `tools/smoke.js` … 自動で何試合か進めて、エラーが出ないか確かめるスクリプト（Playwright が要る：`node tools/smoke.js`）
- `tools/sim/` … バランスを見るシミュレーション（`node tools/sim/decksim.js` など）
- `CLAUDE.md` … Claude で作業するときの引き継ぎメモ

ネット対戦や広告を入れる段階で、1ファイルの構成から組み直す予定。
