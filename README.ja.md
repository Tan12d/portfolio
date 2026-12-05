<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · **日本語**

**インド・ジャムシェードプルのフルスタック開発者でありクリエイティブコーダーによる、速くて遊び心があり、プライバシーを大切にする個人サイトです。**

[**公開サイト**](https://tanmoydas.runs-on.dev) · [ドキュメント](docs/README.md) · [変更履歴](docs/CHANGELOG.md) · [問題を報告](docs/CONTRIBUTING.md)

ターミナルからあいさつ： `npx tanmoy-das`

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-R3F-000000?logo=threedotjs&logoColor=white)
![Hosted on Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?logo=vercel&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-ccff00)
<!-- Lighthouse scores for the live home page (Nov 2026). Refresh: run the PageSpeed link, update the numbers. Performance isn't shown until measured on PageSpeed (local runs vary too much). -->
[![Lighthouse Accessibility 100](https://img.shields.io/badge/Lighthouse_Accessibility-100-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)
[![Lighthouse Best Practices 96](https://img.shields.io/badge/Lighthouse_Best_Practices-96-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)
[![Lighthouse SEO 100](https://img.shields.io/badge/Lighthouse_SEO-100-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)

<img src="docs/assets/preview.webp" alt="ダークモードのポートフォリオのトップページ：液体金属のナビゲーションバー、「I build fast, focused web apps from first idea to production」という見出し、イラストのアバター、Resume ボタン、回転する ASCII トーラスを描くターミナルウィンドウ" width="100%" />

</div>

> この翻訳は英語版の [README](README.md) より古い場合があります。内容に差異がある場合は英語版が正となります。

---

## 目次

- [概要](#overview)
- [見どころ](#highlights)
- [技術スタック](#tech-stack)
- [アーキテクチャ](#architecture)
- [プロジェクト構成](#project-structure)
- [はじめに](#getting-started)
- [環境変数](#environment-variables)
- [スクリプト](#scripts)
- [コンテンツの編集](#editing-content)
- [品質・テスト・CI](#quality)
- [セキュリティとプライバシー](#security)
- [アクセシビリティ・パフォーマンス・SEO](#accessibility)
- [デプロイ](#deployment)
- [ドキュメント](#documentation)
- [コントリビュート](#contributing)
- [つながる](#connect)
- [クレジット](#credits)
- [ライセンス](#license)

<a name="overview"></a>
## 概要

これは **Tanmoy Das** の個人ポートフォリオです。単なる静的ページではなく、本格的な Next.js アプリケーションです。約 20 のルート、10 のサーバー API ルート、6 つの外部サービスからのライブデータ、そしていくつものインタラクティブな実験（WebGL、ハンドトラッキング、合成オーディオ）を備えています。

いくつかの原則に基づいて作られています。

- **すべての機能はオプション。** API キーがひとつもなくてもサイトは動きます。各連携（チャットボット、メール、ゲストブック、統計、アナリティクス、通知）は、キーがなければ自動的にきれいに無効になります。
- **秘密情報はブラウザに届かない。** すべてのキーはサーバールートの中だけで使われます。
- **重いビジュアルは後から読み込む。** 3D シーン、シェーダー、Web カメラ用モデルは表示されたときだけマウントされ、すべてのアニメーションに動きを抑えたバージョンがあります。
- **初期設定でプライベート。** Cookie も IP の記録もありません。訪問数は匿名の日別合計で、アナリティクスも Cookie を使いません。

<a name="highlights"></a>
## 見どころ

**ページ**

| ページ | 内容 |
|---|---|
| **ホーム** `/` | カーソルを目で追うマスコット、ドラッグで回せる ASCII トーラス、技術オービット、厳選した作品 |
| **自己紹介** `/about` | プロフィール、キャリアのタイムライン、マグネティックなスポットライト付きマーキー、ジャムシェードプルにピンを立てた 3D 地球儀 |
| **プロジェクト** `/projects` | 番号付きの「展示」カード：傾いた 3D ブラウザウィンドウ内のスクリーンショットがホバーでまっすぐになり、カーソルのスポットライト、ネオンの縁、役割と課題を表示 |
| **コーディングプロフィール** `/developer` | LeetCode、GeeksforGeeks、CodeChef、HackerRank、Codolio、daily.dev、GitHub の**リアルタイム**な解答数と連続記録、バッジ、年間のまとめ |
| **ダッシュボード** `/dashboard` | WakaTime のコーディング時間、Codolio の統計、GitHub のアクティビティ、匿名のサイトトラフィック |
| **Uses** `/uses` | デスク環境と、各アイテムの **はがせる WebGL ステッカー**（手書き風ラベル付き） |
| **ジェスチャーラボ** `/gestures` | Web カメラ越しに両手で 3D 図形を動かし、回し、拡大縮小（MediaPipe、すべてブラウザ内で動作） |
| **ブログ** `/blog` | RSS フィード付きの Markdown 記事 |
| **ゲストブック** `/guestbook` | ポスター風の記帳フォーム。メッセージは航空便の封筒で届き、開くと封蝋が割れます |
| **ターミナル** `/terminal` | コマンドを入力してサイトを探索 |
| **お問い合わせ** `/contact` | オーナーにメールを送るフォーム、揺れる 3D ネックストラップのバッジ、街の地図 |
| **Explore** `/explore`、**サイトグラフ** `/graph` | 全ページをひとつのベントーグリッドに、またクリックできる星座図として表示 |
| その他 | ジェネラティブアートのギャラリー、ゲーム、名言、プライバシー、利用規約、オフラインページ |

**サイト全体**

- **コマンドパレット**（<kbd>Ctrl</kbd> + <kbd>K</kbd>）でどこへでも移動、`G` とアルファベットのページショートカット
- **AI チャットボット**（Groq）が Tanmoy についての質問に答えます。3D のチャットペットから開けます
- **一度訪れるとオフラインでも動作**。Service Worker と保存済みページの一覧付き
- **合成サウンドと音楽**（Web Audio、音声ファイルなし）、状況に応じて変わるカーソル、アニメーションするファビコン、ビュー遷移によるページ切り替え
- **フッター** には ListenBrainz の再生中の曲、ジャムシェードプルの時刻と天気、ページのリアルタイムな炭素評価
- **Slack でのオーナー向け通知**：お問い合わせ、ゲストブックの投稿、履歴書のダウンロード、チャットボットの不正利用、サーバーやブラウザのエラー

<a name="tech-stack"></a>
## 技術スタック

| 分野 | ツール |
|---|---|
| フレームワーク | [Next.js 16](https://nextjs.org)（App Router、Turbopack、React Server Components）、[React 19](https://react.dev) |
| 言語 | TypeScript（strict）、ネイティブ版 TypeScript 7 コンパイラで型チェック |
| スタイル | [Tailwind CSS 4](https://tailwindcss.com)、デザイントークンは `globals.css`、フォントは Syne、Geist、Geist Mono、Instrument Serif |
| モーションとグラフィックス | GSAP、Motion、three.js（React Three Fiber と drei）、OGL、Paper Shaders、Lenis、WebGL2 |
| ブラウザ API | MediaPipe ハンドトラッキング、Web Audio、Service Worker、View Transitions、IntersectionObserver |
| データとサービス | Firestore（REST）、Resend、Groq、WakaTime、Codolio、daily.dev Public API、ListenBrainz、Open-Meteo、Umami、Slack |
| 品質 | ESLint 9 と jsx-a11y、Playwright + axe-core、リンクチェッカー、GitHub Actions、Dependabot |
| ホスティング | Vercel |

各パッケージの用途を含む全一覧は [docs/PACKAGES.md](docs/PACKAGES.md) にあります。

<a name="architecture"></a>
## アーキテクチャ

```mermaid
flowchart LR
  B["Browser<br/>React 19 client components<br/>service worker"]
  subgraph Next["Next.js 16 on Vercel"]
    P["Pages<br/>Server Components + ISR"]
    A["API routes<br/>/api/*"]
  end
  B -->|HTML, RSC| P
  B -->|fetch, sendBeacon| A
  P -->|cached fetch, 6–12 h| C["Codolio · daily.dev"]
  A --> G["Groq<br/>chatbot"]
  A --> R["Resend<br/>contact email"]
  A --> F["Firestore<br/>guestbook, visits"]
  A --> W["WakaTime · ListenBrainz · Open-Meteo"]
  A -.->|after response| S["Slack<br/>alerts"]
  B -.-> U["Umami<br/>cookieless analytics"]
```

- **レンダリング。** ページは可能な限り Server Components です。インタラクティブで重い部分は遅延読み込みされるクライアントコンポーネントです。ライブの数値を表示するページは ISR（`revalidate`）を使い、キャッシュから即座に返しつつバックグラウンドで更新します。
- **API レイヤー。** 外部への呼び出しはすべて `src/app/api` のルートを経由し、入力を検証し、タイムアウト（`AbortSignal.timeout`）と IP ごとのレート制限の下で実行され、サービスが落ちているときは妥当な代替結果を返します。
- **レスポンス後の処理。** Slack 通知は Next の `after()` で実行されるため、訪問者を待たせることはありません。
- **ストレージ。** Firestore に保存するのはゲストブックの投稿と匿名の日別訪問カウンターだけで、それ以外はすべてリポジトリ内のファイル（`src/data`、`content/blog`、`public`）です。

詳しくは [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) と [docs/API.md](docs/API.md) を参照してください。

<a name="project-structure"></a>
## プロジェクト構成

```text
.
├── content/blog/          Markdown blog posts (front matter + body)
├── docs/                  Project documentation (start at docs/README.md)
├── public/                Static files: images, stickers, models, sw.js, security.txt
├── scripts/               check-links.mjs, uses-stickers.mjs
├── src/
│   ├── app/               One folder per route, plus api/, layout.tsx, globals.css,
│   │                      sitemap.ts, robots.ts, manifest.ts, feed.xml, llms.txt, og
│   ├── components/        Site components; ui/ holds registry components
│   ├── config/            Route registry and SEO (seo.ts), person data
│   ├── data/              Editable content: site.ts, developer.ts, gallery.ts, uses.json
│   └── lib/               Server helpers (codolio, dailydev, slack, rate-limit, blog, seo)
├── tests/e2e/             Playwright specs
├── .github/               CI workflow, Dependabot, pull request template
├── next.config.ts         Security headers and Content-Security-Policy
└── AGENTS.md              Rules for AI coding agents
```

注釈付きのツリーは [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md) にあります。

<a name="getting-started"></a>
## はじめに

**必要なもの：** Node.js **22**（`.nvmrc` を参照）と npm。

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開きます。

- ブラウザのセッションごとの最初の訪問ではイントロが再生されます。URL に `?boot=off` を付けるとスキップ、`?boot=on` で再表示できます。
- `npm run dev` の実行中に `npm run build` を実行しないでください。どちらも `.next` に書き込みます。開発中は `npm run typecheck` を使ってください。
- Service Worker（オフラインモード）は本番ビルドでのみ登録されます。

手順ごとのセットアップとよくある問題：[docs/INSTALLATION.md](docs/INSTALLATION.md) と [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)。

<a name="environment-variables"></a>
## 環境変数

すべての変数はオプションです。ローカルでは `.env.local` に、本番ではホスティングの設定に置きます。実際の値は絶対にコミットしないでください。

| 変数 | 有効になる機能 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | 正規 URL、サイトマップ、フィード、SNS カード。本番では公開ドメインを設定 |
| `GROQ_API_KEY` | チャットボットの返答 |
| `RESEND_API_KEY`、`CONTACT_EMAIL` | お問い合わせフォームのメール送信 |
| `FIREBASE_PROJECT_ID`、`FIREBASE_API_KEY` | ゲストブックと匿名の訪問カウンター（未設定時はメモリ上） |
| `WAKATIME_API_KEY` | ダッシュボードのコーディング時間 |
| `LISTENBRAINZ_USERNAME` | フッターの「再生中」 |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`、`NEXT_PUBLIC_UMAMI_SRC` | Cookie を使わないアナリティクス |
| `SLACK_WEBHOOK_URL` | Slack でのオーナー向け通知 |
| `DAILY_DEV_TOKEN` | `/developer` の daily.dev カード |

それぞれの役割と未設定時の挙動：[docs/ENVIRONMENT.md](docs/ENVIRONMENT.md)。

<a name="scripts"></a>
## スクリプト

| コマンド | 内容 |
|---|---|
| `npm run dev` | ポート 3000 で Turbopack の開発サーバーを起動 |
| `npm run build` / `npm run start` | 本番ビルドと本番サーバー |
| `npm run typecheck` | 型チェック（`tsc --noEmit`） |
| `npm run lint` | アクセシビリティのルールを含む ESLint |
| `npm run test:e2e` | Playwright + axe のテスト（デプロイ済みサイトは `BASE_URL` を指定） |
| `npm run check:links` | すべての内部・外部リンクを確認 |
| `npm run analyze` | 本番バンドルを分析 |
| `npm run uses:stickers` | `public/uses/` から `/uses` のステッカーと `src/data/uses.json` を再生成 |

<a name="editing-content"></a>
## コンテンツの編集

コンテンツのほとんどは単純なデータなので、サイトの更新でコンポーネントを触ることはほとんどありません。

| 変更したいもの | 編集する場所 |
|---|---|
| 名前、自己紹介、SNS、スキル、経歴、**プロジェクト** | `src/data/site.ts`（スクリーンショットは `public/projects/`） |
| ブログ記事 | front matter 付きの `content/blog/<slug>.md` を追加 |
| コーディングプロフィールと画像 | `src/data/developer.ts`、画像は `public/developer/` |
| `/uses` のアイテム | `public/uses/` に `Company - Item.webp` を置き、`npm run uses:stickers` を実行 |
| 履歴書 | `public/resume.pdf` を差し替え（ファイルがあるときだけダウンロードボタンが表示されます） |
| ページタイトル、説明、サイトマップ | `src/config/seo.ts`（全ルート共通のレジストリ） |

<a name="quality"></a>
## 品質・テスト・CI

- **型安全性：** アプリ全体と API ルートで strict な TypeScript。
- **リント：** Next.js と `jsx-a11y` のルールを含む ESLint。
- **E2E テスト：** Playwright がサイトマップの全ページで axe-core を実行し、スキップリンク、フォーカスの見え方、画像の代替テキスト、キーボードショートカット、オフライン、Slack、Codolio も確認します。
- **継続的インテグレーション：** `.github/workflows/ci.yml` が `main` への push とプルリクエストごとに、インストール、型チェック、リント、本番ビルドを実行します。
- **依存関係：** Dependabot が npm パッケージと GitHub Actions の更新プルリクエストを作成します。

[docs/TESTING.md](docs/TESTING.md) を参照してください。

<a name="security"></a>
## セキュリティとプライバシー

- **秘密情報** は環境変数にのみ置き、サーバー側でのみ読み込みます。`.env` ファイルは git の管理対象外です。
- **入力の検証** をすべての API の境界で行い（型、長さ、許可された値）、メールで送る内容はすべて HTML エスケープします。
- **IP ごとのレート制限：** チャットは 1 分あたり 12 回、お問い合わせとゲストブックは 10 分あたり 3 回。超えると `Retry-After` 付きの `429` を返します。
- **タイムアウト** をすべての外部呼び出しに設定し、遅いサービスはすぐに失敗させます。
- **ヘッダー：** すべての外部ホストを用途ごとに列挙した厳格な Content-Security-Policy に加え、`nosniff`、`Referrer-Policy`、フレーム埋め込みの防止、制限された `Permissions-Policy`。
- **プライバシー：** Cookie なし、IP の保存なし、匿名の訪問カウント、Cookie を使わないアナリティクス。外部 API の応答に含まれる個人情報はサーバーを出る前に取り除きます。
- **責任ある開示：** [`/.well-known/security.txt`](public/.well-known/security.txt)。

詳細は [docs/SECURITY.md](docs/SECURITY.md) を参照してください。訪問者向けの説明はサイトの `/privacy` ページにあります。

<a name="accessibility"></a>
## アクセシビリティ・パフォーマンス・SEO

- **アクセシビリティ：** スキップリンク、見やすいフォーカス表示、すべての画像の代替テキスト、ラベル付きのコントロール、すべてのアニメーションの動きを抑えたバージョン。axe で自動的にチェックしています。[docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md) を参照。
- **パフォーマンス：** サーバーレンダリング、キャッシュされたライブデータ、`next/image`（AVIF/WebP）、遅延マウントされる 3D と WebGL、WebGL コンテキスト数の上限。[docs/PERFORMANCE.md](docs/PERFORMANCE.md) を参照。
- **SEO：** ひとつのレジストリから生成されるルートごとのメタデータ、JSON-LD 構造化データ（Person、WebSite、コレクション、記事）、サイトマップ、RSS フィード、`/og` の動的 Open Graph 画像、AI ツール向けの `llms.txt`。[docs/SEO.md](docs/SEO.md) を参照。

<a name="deployment"></a>
## デプロイ

サイトは GitHub から **Vercel** にデプロイされます。`main` への push はすべて本番に反映され、プルリクエストごとにプレビュー URL が発行されます。デプロイ用のワークフローは不要です。

1. Vercel でリポジトリをインポートします（フレームワーク：Next.js、Node.js 22）。
2. 上記の環境変数を Production と Preview に追加します。
3. ドメイン `tanmoydas.runs-on.dev` を追加し、Vercel が表示する DNS レコードを作成します。

詳しい手順、リリース前チェックリスト、ロールバックは [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) にあります。

<a name="documentation"></a>
## ドキュメント

[`docs/`](docs/README.md) フォルダが、サイトの仕組みに関する正式な情報源です（英語）。

| テーマ | ドキュメント |
|---|---|
| プロダクト | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| エンジニアリング | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| デザイン | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| 運用 | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| 品質 | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| プロジェクト | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

AI コーディングエージェントは、まず [`AGENTS.md`](AGENTS.md) を読んでください。

<a name="contributing"></a>
## コントリビュート

個人のポートフォリオですが、バグ報告や小さく的を絞ったプルリクエストは歓迎します。まず [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) を読んでください：ブランチ名、確認リスト（型チェック、両テーマ、スマートフォンとデスクトップ、動きを抑えた表示）、プルリクエストのテンプレート。

<a name="connect"></a>
## つながる

気軽に声をかけたり、フォローしたり、練習の様子をのぞいてみてください。

**SNS**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**コーディングプロフィール**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

メッセージを送りたい場合は[お問い合わせフォーム](https://tanmoydas.runs-on.dev/contact)をご利用ください。

<a name="credits"></a>
## クレジット

- **コンポーネント：** [Aceternity UI](https://ui.aceternity.com)、[React Bits](https://reactbits.dev)（Sticker Peel ほか）、Originkit（*Single Glass Keyboard*）、Kokonut UI
- **エフェクト：** 液体金属のナビゲーションバーに [Paper Shaders](https://shaders.paper.design)
- **ハンドトラッキング：** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **データ：** [Codolio](https://codolio.com)、[daily.dev](https://daily.dev)、[WakaTime](https://wakatime.com)、[ListenBrainz](https://listenbrainz.org)、[Open-Meteo](https://open-meteo.com)
- **地図：** © [OpenStreetMap](https://www.openstreetmap.org/copyright) の貢献者
- **炭素排出量の推定：** The Green Web Foundation の [CO2.js](https://www.thegreenwebfoundation.org/co2-js/)

<a name="license"></a>
## ライセンス

ソースコードは [MIT ライセンス](LICENSE) で公開しています。© 2026 Tanmoy Das。

個人的なコンテンツ（文章、写真、履歴書、アートワーク、アバター）はコードのライセンスの対象外です。無断での再利用はご遠慮ください。[docs/LICENSE.md](docs/LICENSE.md) を参照してください。

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · ジャムシェードプルで制作

</div>
