# 地域店舗向けデモサイト 共通技術・品質基準（GEMINI.md）

本プロジェクト（`demo-seitai` ベース）で生成するすべての地域店舗Webサイトは、Web制作サブスクサービスの営業時にスマートフォンでそのまま見せて成約につなげる「高品質デモサイト」として、以下の基準を必ず満たすこと。

---

## 1. 技術スタック・ファイル構成（サーバー不要のシンプル構成）
- 外部ビルドツール（Webpack / Vite / Node.js 等）やバックエンドサーバーに依存せず、静的ホスティングやブラウザ直開きでも動作する **素の HTML / CSS / JavaScript** で構築する。
- ルート直下には共通設定（`GEMINI.md`、`.agents/`）と `sites/` のみを置き、店舗サイトをルート直下に直接生成しないこと。
- 1店舗につき必ず `sites/<サイト名>/`（例：`sites/aozora-seitai/`、`sites/komorebi-hair/`）配下に専用フォルダを作成し、以下の構成で一式を出力する。
  - `sites/<サイト名>/index.html`
  - `sites/<サイト名>/styles.css`
  - `sites/<サイト名>/script.js`
  - `sites/<サイト名>/images/`（必要に応じて生成画像やSVGを配置）
- 日本語Webフォントは Google Fonts（`Noto Sans JP` ＋ 見出し用に `Shippori Mincho` 等）を使用する。

---

## 2. スマホファースト・レスポンシブ設計
- **基準ビューポート**：スマートフォン幅 `390px` で最も美しく読みやすいレイアウトを基準とし、メディアクエリ（`min-width: 768px`）でタブレット・PC（`1280px`）へ拡張する。
- **横スクロール禁止**：`html, body` の `scrollWidth <= innerWidth` を厳守する。
- **画面下部の追従CTA（必須）**：
  - スマホ画面下部に `position: fixed` のフローティングCTAバーを常時表示する（例：「LINEで簡単予約」「電話する」など、業種に合わせた2ボタン構成）。
  - 追従CTAがフッターや最下部コンテンツに被らないよう、`footer` に十分な `padding-bottom`（`96px`〜`100px`）を確保する。
  - PC幅（`768px`以上）では画面右下にコンパクトなフローティングカードとして配置する。

---

## 3. 清潔感・信頼感を重視した余白・タイポグラフィ設計
- **フォントサイズと行間**：
  - 本文：スマホ `15px` / PC `16px`、行間 `line-height: 1.75`〜`1.8`
  - セクション見出し（`h2`）：スマホ `22px`〜`24px` / PC `28px`〜`32px`
  - ファーストビュー見出し（`h1`）：スマホ `26px`〜`28px` / PC `34px`〜`38px`
- **余白とコントラスト**：
  - セクション上下余白はスマホ `56px` / PC `72px`〜`80px` を確保し、情報の詰め込みを防ぐ。
  - 背景色を「白（`#FFFFFF` / クリーム `#FAF8F4`）」と「淡いサブ背景（ベージュ等）」で交互に切り替え、視線の区切りを明確にする。
  - 文字色は純黒（`#000`）を避け、可読性の高い濃色（`#2A302B`）と補足用グレー（`#5C655E`）でコントラスト比 `4.5:1` 以上を保つ。

---

## 4. SEO基本メタタグ・OGP・構造化データ（必須）
すべての `index.html` の `<head>` 内に、店舗情報に応じた以下を必ず埋め込むこと。

1. **基本SEOメタタグ**
   - `<title>`：「店舗名｜地域名・駅徒歩〇分の〇〇（業種）」
   - `<meta name="description" content="...">`（120文字前後、地域名＋業種＋強みを含む）
2. **OGPタグ**
   - `og:type` (`website`), `og:title`, `og:description`, `og:locale` (`ja_JP`), `og:site_name`
   - `twitter:card` (`summary_large_image`)
3. **構造化データ（JSON-LD）**
   - `<script type="application/ld+json">` で `schema.org` の `LocalBusiness`（または業種に応じた `HealthAndBeautyBusiness` / `BeautySalon` / `Restaurant` / `HomeAndConstructionBusiness` 等）を記述し、`name`, `address`, `telephone`, `openingHoursSpecification`, `priceRange` を含める。

---

## 5. インタラクション・デモ動作仕様
- **予約・問い合わせフォーム**：送信ボタンを押しても外部送信せず、入力バリデーション後にモーダルで「予約リクエストを受け付けました（デモ表示）」と入力内容サマリーを表示する。
- **XSS対策**：フォーム入力値をモーダルへ描画する際は `innerHTML` に生文字列を連結せず、必ず `textContent` / `createTextNode` を使用する。
- **日本語の自然な折り返し**：モーダルタイトルの `（デモ表示）` やボタン内の重要語句が途中で不自然に改行されないよう、`nowrap` クラス等を活用する。
