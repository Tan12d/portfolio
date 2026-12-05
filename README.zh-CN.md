<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · **简体中文** · [Русский](README.ru.md) · [日本語](README.ja.md)

**一位来自印度贾姆谢德布尔的全栈开发者兼创意编程者的个人网站：快速、有趣，并尊重隐私。**

[**在线访问**](https://tanmoydas.runs-on.dev) · [文档](docs/README.md) · [更新日志](docs/CHANGELOG.md) · [报告问题](docs/CONTRIBUTING.md)

在终端里打个招呼： `npx tanmoy-das`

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

<img src="docs/assets/preview.webp" alt="深色模式下的作品集首页：液态金属导航栏、标题“I build fast, focused web apps from first idea to production”、卡通头像、Resume 按钮，以及一个正在渲染旋转 ASCII 圆环的终端窗口" width="100%" />

</div>

> 本译文可能落后于英文版 [README](README.md)。如有出入，以英文版为准。

---

## 目录

- [概述](#overview)
- [亮点](#highlights)
- [技术栈](#tech-stack)
- [架构](#architecture)
- [项目结构](#project-structure)
- [快速开始](#getting-started)
- [环境变量](#environment-variables)
- [脚本](#scripts)
- [编辑内容](#editing-content)
- [质量、测试与 CI](#quality)
- [安全与隐私](#security)
- [无障碍、性能与 SEO](#accessibility)
- [部署](#deployment)
- [文档](#documentation)
- [参与贡献](#contributing)
- [联系我](#connect)
- [致谢](#credits)
- [许可证](#license)

<a name="overview"></a>
## 概述

这是 **Tanmoy Das** 的个人作品集。它不是一个简单的静态页面，而是一个完整的 Next.js 应用：约 20 个路由、10 个服务端 API 路由、来自六个外部服务的实时数据，以及一系列交互实验（WebGL、手势追踪、合成音频）。

它遵循以下几条原则：

- **每个功能都是可选的。** 网站无需任何 API 密钥即可运行。每项集成（聊天机器人、邮件、留言板、统计、分析、告警）在缺少密钥时都会自动、干净地关闭。
- **密钥永远不会到达浏览器。** 所有密钥只在服务端路由中使用。
- **重量级视觉效果延迟加载。** 3D 场景、着色器和摄像头模型只在可见时才挂载，且每个动画都有减少动态效果的版本。
- **默认保护隐私。** 不使用 Cookie，不记录 IP。访问量是匿名的每日总数，分析工具也不使用 Cookie。

<a name="highlights"></a>
## 亮点

**页面**

| 页面 | 内容 |
|---|---|
| **首页** `/` | 会注视光标的吉祥物、可拖动旋转的 ASCII 圆环、技术轨道和精选作品 |
| **关于** `/about` | 个人简介、职业时间线、磁性聚光灯跑马灯，以及标注贾姆谢德布尔的 3D 地球 |
| **项目** `/projects` | 编号的“展品”卡片：倾斜的 3D 浏览器窗口截图在悬停时摆正，光标聚光灯、霓虹边框，以及职责与挑战说明 |
| **编程档案** `/developer` | LeetCode、GeeksforGeeks、CodeChef、HackerRank、Codolio、daily.dev 和 GitHub，带**实时**解题数与连续打卡，以及徽章和年度回顾 |
| **仪表盘** `/dashboard` | WakaTime 编程时长、Codolio 统计、GitHub 活动和匿名网站流量 |
| **装备** `/uses` | 桌面全景，以及每件装备的 **WebGL 可撕贴纸**，配手写风格标签 |
| **手势实验室** `/gestures` | 通过摄像头用双手移动、旋转和缩放 3D 形状（MediaPipe，完全在浏览器中运行） |
| **博客** `/blog` | Markdown 文章，附 RSS 订阅 |
| **留言板** `/guestbook` | 海报风格的签名表单；留言以航空信封的形式到来，打开时蜡封会裂开 |
| **终端** `/terminal` | 通过输入命令浏览网站 |
| **联系** `/contact` | 向站长发送邮件的表单、摇摆的 3D 挂绳胸牌和城市地图 |
| **Explore** `/explore`、**站点图谱** `/graph` | 所有页面汇集在一个便当式网格中，并以可点击的力导向星座图呈现 |
| 其他 | 生成艺术画廊、小游戏、名言、隐私、条款和离线页面 |

**全站功能**

- **命令面板**（<kbd>Ctrl</kbd> + <kbd>K</kbd>）可跳转到任意位置，另有 `G` 加字母的页面快捷键
- **AI 聊天机器人**（Groq）回答关于 Tanmoy 的问题，由一个 3D 聊天宠物打开
- **访问一次后即可离线使用**，借助 Service Worker 和已保存页面列表
- **合成音效与音乐**（Web Audio，无音频文件）、随上下文变化的光标、动态网站图标和视图过渡切页
- **页脚** 显示 ListenBrainz 正在播放、贾姆谢德布尔的时间与天气，以及当前页面的实时碳排放评级
- **Slack 站长通知**：联系消息、留言、简历下载、聊天机器人滥用以及服务器或浏览器错误

<a name="tech-stack"></a>
## 技术栈

| 领域 | 工具 |
|---|---|
| 框架 | [Next.js 16](https://nextjs.org)（App Router、Turbopack、React Server Components）、[React 19](https://react.dev) |
| 语言 | TypeScript（strict），使用原生 TypeScript 7 编译器进行类型检查 |
| 样式 | [Tailwind CSS 4](https://tailwindcss.com)，设计令牌位于 `globals.css`；字体 Syne、Geist、Geist Mono、Instrument Serif |
| 动效与图形 | GSAP、Motion、three.js（React Three Fiber 与 drei）、OGL、Paper Shaders、Lenis、WebGL2 |
| 浏览器 API | MediaPipe 手势追踪、Web Audio、Service Worker、View Transitions、IntersectionObserver |
| 数据与服务 | Firestore（REST）、Resend、Groq、WakaTime、Codolio、daily.dev Public API、ListenBrainz、Open-Meteo、Umami、Slack |
| 质量 | ESLint 9 与 jsx-a11y、Playwright + axe-core、链接检查器、GitHub Actions、Dependabot |
| 托管 | Vercel |

每个依赖包的用途见 [docs/PACKAGES.md](docs/PACKAGES.md)。

<a name="architecture"></a>
## 架构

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

- **渲染。** 页面尽可能使用 Server Components；交互性强、体积较大的部分是延迟加载的客户端组件。含实时数据的页面使用增量静态再生成（`revalidate`），从缓存中快速返回，并在后台刷新。
- **API 层。** 每次外部调用都经由 `src/app/api` 中的路由完成：校验输入、设置超时（`AbortSignal.timeout`）和按 IP 限流，并在服务不可用时返回合理的兜底结果。
- **响应之后的工作。** Slack 通知在 Next 的 `after()` 中执行，绝不会拖慢访客。
- **存储。** Firestore 只保存留言和匿名的每日访问计数；其余内容都是仓库中的文件（`src/data`、`content/blog`、`public`）。

更多细节见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) 和 [docs/API.md](docs/API.md)。

<a name="project-structure"></a>
## 项目结构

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

带注释的完整目录树见 [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md)。

<a name="getting-started"></a>
## 快速开始

**环境要求：** Node.js **22**（见 `.nvmrc`）和 npm。

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

- 每个浏览器会话首次访问时会播放开场动画。在任意网址后加 `?boot=off` 可跳过，加 `?boot=on` 可重新播放。
- `npm run dev` 运行期间不要执行 `npm run build`：两者都会写入 `.next`。开发时请使用 `npm run typecheck`。
- Service Worker（离线模式）只在生产构建中注册。

分步安装与常见问题：[docs/INSTALLATION.md](docs/INSTALLATION.md) 和 [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)。

<a name="environment-variables"></a>
## 环境变量

所有变量都是可选的。本地放在 `.env.local` 中，生产环境放在托管平台的设置中。切勿提交真实值。

| 变量 | 启用的功能 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | 规范网址、站点地图、订阅源和社交卡片。生产环境请设为线上域名 |
| `GROQ_API_KEY` | 聊天机器人回复 |
| `RESEND_API_KEY`、`CONTACT_EMAIL` | 联系表单邮件发送 |
| `FIREBASE_PROJECT_ID`、`FIREBASE_API_KEY` | 留言板与匿名访问计数（缺少时使用内存存储） |
| `WAKATIME_API_KEY` | 仪表盘中的编程时长 |
| `LISTENBRAINZ_USERNAME` | 页脚“正在播放” |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`、`NEXT_PUBLIC_UMAMI_SRC` | 无 Cookie 分析 |
| `SLACK_WEBHOOK_URL` | Slack 站长通知 |
| `DAILY_DEV_TOKEN` | `/developer` 上的 daily.dev 卡片 |

每个变量的作用以及缺少时的表现：[docs/ENVIRONMENT.md](docs/ENVIRONMENT.md)。

<a name="scripts"></a>
## 脚本

| 命令 | 作用 |
|---|---|
| `npm run dev` | 在 3000 端口启动 Turbopack 开发服务器 |
| `npm run build` / `npm run start` | 生产构建与生产服务器 |
| `npm run typecheck` | 类型检查（`tsc --noEmit`） |
| `npm run lint` | ESLint，包含无障碍规则 |
| `npm run test:e2e` | Playwright + axe 测试（设置 `BASE_URL` 可测试已部署的网站） |
| `npm run check:links` | 检查所有站内和站外链接 |
| `npm run analyze` | 分析生产打包结果 |
| `npm run uses:stickers` | 根据 `public/uses/` 重新生成 `/uses` 的贴纸和 `src/data/uses.json` |

<a name="editing-content"></a>
## 编辑内容

大部分内容都是纯数据，更新网站时很少需要修改组件。

| 要修改 | 编辑 |
|---|---|
| 姓名、简介、社交账号、技能、经历、**项目** | `src/data/site.ts`（截图放在 `public/projects/`） |
| 博客文章 | 新建带 front matter 的 `content/blog/<slug>.md` |
| 编程档案及其图片 | `src/data/developer.ts`，图片放在 `public/developer/` |
| `/uses` 中的装备 | 把 `Company - Item.webp` 放进 `public/uses/`，然后运行 `npm run uses:stickers` |
| 简历 | 替换 `public/resume.pdf`（文件存在时才会显示下载按钮） |
| 页面标题、描述和站点地图 | `src/config/seo.ts`（所有路由共用一个注册表） |

<a name="quality"></a>
## 质量、测试与 CI

- **类型安全：** 整个应用和 API 路由都使用严格模式的 TypeScript。
- **代码检查：** 使用 Next.js 和 `jsx-a11y` 规则的 ESLint。
- **端到端测试：** Playwright 对站点地图中的每个页面运行 axe-core，并检查跳转链接、焦点可见性、图片替代文本、键盘快捷键、离线模式、Slack 和 Codolio。
- **持续集成：** `.github/workflows/ci.yml` 在每次推送到 `main` 和每个拉取请求时执行安装、类型检查、代码检查和生产构建。
- **依赖：** Dependabot 会为 npm 包和 GitHub Actions 自动创建更新拉取请求。

见 [docs/TESTING.md](docs/TESTING.md)。

<a name="security"></a>
## 安全与隐私

- **密钥** 只存放在环境变量中，只在服务端读取。`.env` 文件已被 git 忽略。
- **输入校验** 覆盖每个 API 边界（类型、长度、允许的取值），通过邮件发送的内容都经过 HTML 转义。
- **按 IP 限流：** 聊天每分钟 12 次；联系和留言每 10 分钟 3 次，超出时返回带 `Retry-After` 的 `429`。
- **超时控制：** 每个外部调用都设置超时，慢服务会快速失败。
- **响应头：** 严格的 Content-Security-Policy 按用途列出每个外部主机，另有 `nosniff`、`Referrer-Policy`、防框架嵌入和收紧的 `Permissions-Policy`。
- **隐私：** 不用 Cookie，不存储 IP，访问计数匿名，分析无 Cookie，第三方 API 响应中的个人信息在离开服务器前就会被移除。
- **负责任披露：** [`/.well-known/security.txt`](public/.well-known/security.txt)。

详情见 [docs/SECURITY.md](docs/SECURITY.md)。面向访客的说明：网站的 `/privacy` 页面。

<a name="accessibility"></a>
## 无障碍、性能与 SEO

- **无障碍：** 跳转链接、清晰可见的焦点样式、每张图片都有替代文本、带标签的控件，以及每个动画的减少动态效果版本，并通过 axe 自动检查。见 [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md)。
- **性能：** 服务端渲染、缓存的实时数据、`next/image`（AVIF/WebP）、延迟挂载的 3D 与 WebGL，以及受限的 WebGL 上下文数量。见 [docs/PERFORMANCE.md](docs/PERFORMANCE.md)。
- **SEO：** 由统一注册表生成的各路由元数据、JSON-LD 结构化数据（Person、WebSite、集合、文章）、站点地图、RSS 订阅、`/og` 上的动态 Open Graph 图片，以及供 AI 工具使用的 `llms.txt`。见 [docs/SEO.md](docs/SEO.md)。

<a name="deployment"></a>
## 部署

网站从 GitHub 部署到 **Vercel**：每次推送到 `main` 都会发布到生产环境，每个拉取请求都会获得一个预览网址。无需额外的部署工作流。

1. 在 Vercel 中导入仓库（框架：Next.js，Node.js 22）。
2. 为 Production 和 Preview 添加上述环境变量。
3. 添加域名 `tanmoydas.runs-on.dev`，并按 Vercel 提示创建 DNS 记录。

完整指南、发布检查清单和回滚步骤见 [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)。

<a name="documentation"></a>
## 文档

[`docs/`](docs/README.md) 文件夹是网站工作方式的权威说明（英文）。

| 主题 | 文档 |
|---|---|
| 产品 | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| 工程 | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| 设计 | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| 运维 | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| 质量 | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| 项目 | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

AI 编程助手请先阅读 [`AGENTS.md`](AGENTS.md)。

<a name="contributing"></a>
## 参与贡献

这是一个个人作品集，但欢迎提交问题报告和小而专注的拉取请求。请先阅读 [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)：分支命名、检查清单（类型检查、两种主题、手机与桌面、减少动态效果）以及拉取请求模板。

<a name="connect"></a>
## 联系我

打个招呼、关注动态，或看看我正在练习什么。

**社交媒体**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**编程档案**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

想直接留言？请使用[联系表单](https://tanmoydas.runs-on.dev/contact)。

<a name="credits"></a>
## 致谢

- **组件：** [Aceternity UI](https://ui.aceternity.com)、[React Bits](https://reactbits.dev)（Sticker Peel 等）、Originkit（*Single Glass Keyboard*）、Kokonut UI
- **特效：** 液态金属导航栏来自 [Paper Shaders](https://shaders.paper.design)
- **手势追踪：** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **数据：** [Codolio](https://codolio.com)、[daily.dev](https://daily.dev)、[WakaTime](https://wakatime.com)、[ListenBrainz](https://listenbrainz.org)、[Open-Meteo](https://open-meteo.com)
- **地图：** © [OpenStreetMap](https://www.openstreetmap.org/copyright) 贡献者
- **碳排放估算：** The Green Web Foundation 的 [CO2.js](https://www.thegreenwebfoundation.org/co2-js/)

<a name="license"></a>
## 许可证

源代码以 [MIT 许可证](LICENSE) 发布。© 2026 Tanmoy Das。

个人内容（文字、照片、简历、插画和头像）不在代码许可证范围内；未经许可请勿转用。见 [docs/LICENSE.md](docs/LICENSE.md)。

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · 于贾姆谢德布尔打造

</div>
