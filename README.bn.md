<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · [हिन्दी](README.hi.md) · **বাংলা** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

**জামশেদপুর, ভারতের এক ফুল স্ট্যাক ডেভেলপার ও ক্রিয়েটিভ কোডারের দ্রুত, মজাদার এবং গোপনীয়তার প্রতি শ্রদ্ধাশীল ব্যক্তিগত ওয়েবসাইট।**

[**লাইভ সাইট**](https://tanmoydas.runs-on.dev) · [ডকুমেন্টেশন](docs/README.md) · [চেঞ্জলগ](docs/CHANGELOG.md) · [সমস্যা জানান](docs/CONTRIBUTING.md)

টার্মিনাল থেকে হাই বলুন: `npx tanmoy-das`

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

<img src="docs/assets/preview.webp" alt="ডার্ক মোডে পোর্টফোলিওর হোম পেজ: লিকুইড-মেটাল নেভবার, 'I build fast, focused web apps from first idea to production' শিরোনাম, কার্টুন অবতার, Resume বোতাম এবং ঘূর্ণায়মান ASCII টোরাস দেখানো একটি টার্মিনাল উইন্ডো" width="100%" />

</div>

> এই অনুবাদ ইংরেজি [README](README.md)-এর চেয়ে পিছিয়ে থাকতে পারে। কোনো পার্থক্য দেখলে ইংরেজি সংস্করণটিকেই সঠিক ধরুন।

---

## সূচিপত্র

- [পরিচিতি](#overview)
- [মূল বৈশিষ্ট্য](#highlights)
- [টেক স্ট্যাক](#tech-stack)
- [আর্কিটেকচার](#architecture)
- [প্রজেক্টের গঠন](#project-structure)
- [শুরু করুন](#getting-started)
- [এনভায়রনমেন্ট ভেরিয়েবল](#environment-variables)
- [স্ক্রিপ্ট](#scripts)
- [কনটেন্ট বদলানো](#editing-content)
- [কোয়ালিটি, টেস্টিং ও CI](#quality)
- [নিরাপত্তা ও গোপনীয়তা](#security)
- [অ্যাক্সেসিবিলিটি, পারফরম্যান্স ও SEO](#accessibility)
- [ডিপ্লয়মেন্ট](#deployment)
- [ডকুমেন্টেশন](#documentation)
- [অবদান](#contributing)
- [যোগাযোগ রাখুন](#connect)
- [কৃতজ্ঞতা](#credits)
- [লাইসেন্স](#license)

<a name="overview"></a>
## পরিচিতি

এটি **তন্ময় দাস**-এর ব্যক্তিগত পোর্টফোলিও। এটি সাধারণ কোনো স্ট্যাটিক পেজ নয়, বরং একটি পূর্ণাঙ্গ Next.js অ্যাপ্লিকেশন: প্রায় ২০টি রুট, ১০টি সার্ভার API রুট, ছয়টি বাইরের পরিষেবা থেকে লাইভ ডেটা, আর বেশ কিছু ইন্টারঅ্যাক্টিভ পরীক্ষা (WebGL, হ্যান্ড ট্র্যাকিং, সিন্থেসাইজড অডিও)।

এটি কয়েকটি নীতির উপর তৈরি:

- **প্রতিটি ফিচার ঐচ্ছিক।** কোনো API key ছাড়াই সাইট চলে। প্রতিটি ইন্টিগ্রেশন (চ্যাটবট, ইমেল, গেস্টবুক, পরিসংখ্যান, অ্যানালিটিক্স, অ্যালার্ট) নিজের key না থাকলে নিজে থেকেই বন্ধ হয়ে যায়।
- **গোপন তথ্য কখনো ব্রাউজারে পৌঁছায় না।** প্রতিটি key শুধু সার্ভার রুটে ব্যবহৃত হয়।
- **ভারী ভিজ্যুয়াল দেরিতে লোড হয়।** 3D দৃশ্য, শেডার ও ওয়েবক্যাম মডেল তখনই মাউন্ট হয় যখন সেগুলো চোখে পড়ে, আর প্রতিটি অ্যানিমেশনের reduced-motion সংস্করণ আছে।
- **ডিফল্টভাবে ব্যক্তিগত।** কুকি নেই, IP লগিং নেই। ভিজিটের গণনা বেনামী দৈনিক মোট, আর অ্যানালিটিক্স কুকি-মুক্ত।

<a name="highlights"></a>
## মূল বৈশিষ্ট্য

**পেজ**

| পেজ | কী আছে |
|---|---|
| **হোম** `/` | কার্সরের দিকে তাকানো ম্যাসকট, টেনে ঘোরানো যায় এমন ASCII টোরাস, টেক অরবিট ও বাছাই করা কাজ |
| **পরিচয়** `/about` | প্রোফাইল, ক্যারিয়ার টাইমলাইন, ম্যাগনেটিক স্পটলাইট মার্কি এবং জামশেদপুরে পিন করা 3D গ্লোব |
| **প্রজেক্ট** `/projects` | ক্রমিক নম্বরযুক্ত "প্রদর্শনী" কার্ড: হেলানো 3D ব্রাউজার-উইন্ডো স্ক্রিনশট যা হোভারে সোজা হয়, কার্সর স্পটলাইট, নিয়ন কিনারা, ভূমিকা ও চ্যালেঞ্জ |
| **কোডিং প্রোফাইল** `/developer` | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio, daily.dev ও GitHub, **লাইভ** সমাধান-সংখ্যা ও স্ট্রিক সহ, ব্যাজ ও বার্ষিক রিক্যাপ |
| **ড্যাশবোর্ড** `/dashboard` | WakaTime কোডিং সময়, Codolio পরিসংখ্যান, GitHub কার্যকলাপ ও বেনামী সাইট ট্র্যাফিক |
| **Uses** `/uses` | ডেস্ক সেটআপ এবং প্রতিটি জিনিসের **WebGL খোসা-ছাড়ানো স্টিকার**, হাতে লেখা লেবেল সহ |
| **জেসচার ল্যাব** `/gestures` | ওয়েবক্যামে নিজের হাত দিয়ে 3D আকৃতি সরান, ঘোরান ও ছোট-বড় করুন (MediaPipe, পুরোপুরি ব্রাউজারে) |
| **ব্লগ** `/blog` | RSS ফিড সহ Markdown পোস্ট |
| **গেস্টবুক** `/guestbook` | পোস্টার-ধাঁচের ফর্ম; বার্তাগুলো এয়ারমেল খামে আসে, মোমের সিল ভেঙে খোলে |
| **টার্মিনাল** `/terminal` | কমান্ড লিখে সাইট ঘুরে দেখুন |
| **যোগাযোগ** `/contact` | মালিককে ইমেল পাঠানো ফর্ম, দুলতে থাকা 3D ল্যানইয়ার্ড ব্যাজ ও শহরের মানচিত্র |
| **Explore** `/explore`, **সাইট গ্রাফ** `/graph` | সব পেজ একটি বেন্টো গ্রিডে, এবং ক্লিকযোগ্য ফোর্স-ডিরেক্টেড নক্ষত্রমণ্ডল হিসেবে |
| আরও | জেনারেটিভ আর্ট গ্যালারি, গেম, উক্তি, গোপনীয়তা, শর্তাবলি ও অফলাইন পেজ |

**পুরো সাইট জুড়ে**

- **কমান্ড প্যালেট** (<kbd>Ctrl</kbd> + <kbd>K</kbd>) যেকোনো জায়গায় যেতে, আর `G` তারপর একটি অক্ষর দিয়ে পেজ শর্টকাট
- **AI চ্যাটবট** (Groq) যা তন্ময় সম্পর্কে প্রশ্নের উত্তর দেয়, একটি 3D চ্যাট পোষা প্রাণী দিয়ে খোলে
- **একবার দেখার পর অফলাইনে চলে**, সার্ভিস ওয়ার্কার ও সংরক্ষিত পেজের তালিকা সহ
- **সিন্থেসাইজড শব্দ ও সংগীত** (Web Audio, কোনো অডিও ফাইল নেই), প্রসঙ্গ অনুযায়ী বদলানো কার্সর, অ্যানিমেটেড ফেভিকন এবং ভিউ-ট্রানজিশন পেজ পরিবর্তন
- **ফুটারে** ListenBrainz-এ এখন যা বাজছে, জামশেদপুরের ঘড়ি ও আবহাওয়া, আর পেজের লাইভ কার্বন গ্রেড
- **Slack-এ মালিকের জন্য অ্যালার্ট**: যোগাযোগের বার্তা, গেস্টবুক এন্ট্রি, রিজিউম ডাউনলোড, চ্যাটবটের অপব্যবহার এবং সার্ভার বা ব্রাউজারের ত্রুটি

<a name="tech-stack"></a>
## টেক স্ট্যাক

| ক্ষেত্র | টুল |
|---|---|
| ফ্রেমওয়ার্ক | [Next.js 16](https://nextjs.org) (App Router, Turbopack, React Server Components), [React 19](https://react.dev) |
| ভাষা | TypeScript (strict), নেটিভ TypeScript 7 কম্পাইলারে টাইপ-চেক |
| স্টাইলিং | [Tailwind CSS 4](https://tailwindcss.com), ডিজাইন টোকেন `globals.css`-এ; ফন্ট Syne, Geist, Geist Mono, Instrument Serif |
| মোশন ও গ্রাফিক্স | GSAP, Motion, three.js (React Three Fiber ও drei), OGL, Paper Shaders, Lenis, WebGL2 |
| ব্রাউজার API | MediaPipe হ্যান্ড ট্র্যাকিং, Web Audio, Service Worker, View Transitions, IntersectionObserver |
| ডেটা ও পরিষেবা | Firestore (REST), Resend, Groq, WakaTime, Codolio, daily.dev Public API, ListenBrainz, Open-Meteo, Umami, Slack |
| কোয়ালিটি | ESLint 9 ও jsx-a11y, Playwright + axe-core, লিংক চেকার, GitHub Actions, Dependabot |
| হোস্টিং | Vercel |

প্রতিটি প্যাকেজ কেন আছে, তার পূর্ণ তালিকা [docs/PACKAGES.md](docs/PACKAGES.md)-এ।

<a name="architecture"></a>
## আর্কিটেকচার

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

- **রেন্ডারিং।** যেখানে সম্ভব পেজগুলো Server Components; ইন্টারঅ্যাক্টিভ ও ভারী অংশগুলো ক্লায়েন্ট কম্পোনেন্ট, যা দেরিতে লোড হয়। লাইভ সংখ্যার পেজগুলো ISR (`revalidate`) ব্যবহার করে, তাই ক্যাশ থেকে তৎক্ষণাৎ আসে আর পেছনে আপডেট হয়।
- **API স্তর।** প্রতিটি বাইরের কল `src/app/api`-এর একটি রুট দিয়ে যায়, ইনপুট যাচাই করে, টাইমআউট (`AbortSignal.timeout`) ও প্রতি-IP রেট লিমিটের মধ্যে চলে, আর পরিষেবা বন্ধ থাকলে যুক্তিসঙ্গত বিকল্প দেয়।
- **উত্তরের পরের কাজ।** Slack বিজ্ঞপ্তি Next-এর `after()`-এ চলে, তাই ভিজিটরকে কখনো ধীর করে না।
- **স্টোরেজ।** Firestore-এ শুধু গেস্টবুক এন্ট্রি ও বেনামী দৈনিক ভিজিট কাউন্টার; বাকি সব রিপোজিটরির ফাইল (`src/data`, `content/blog`, `public`)।

বিস্তারিত [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) ও [docs/API.md](docs/API.md)-এ।

<a name="project-structure"></a>
## প্রজেক্টের গঠন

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

বিস্তারিত ট্রি [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md)-এ।

<a name="getting-started"></a>
## শুরু করুন

**প্রয়োজন:** Node.js **22** (`.nvmrc` দেখুন) ও npm।

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

[http://localhost:3000](http://localhost:3000) খুলুন।

- প্রতিটি ব্রাউজার সেশনের প্রথম ভিজিটে একটি ইন্ট্রো চলে। এড়াতে যেকোনো URL-এ `?boot=off` যোগ করুন, আবার দেখতে `?boot=on`।
- `npm run dev` চলাকালীন `npm run build` চালাবেন না: দুটোই `.next`-এ লেখে। ডেভেলপমেন্টে `npm run typecheck` ব্যবহার করুন।
- সার্ভিস ওয়ার্কার (অফলাইন মোড) শুধু প্রোডাকশন বিল্ডে রেজিস্টার হয়।

ধাপে ধাপে সেটআপ ও সাধারণ সমস্যা: [docs/INSTALLATION.md](docs/INSTALLATION.md) ও [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)।

<a name="environment-variables"></a>
## এনভায়রনমেন্ট ভেরিয়েবল

সব ভেরিয়েবল ঐচ্ছিক। লোকালে `.env.local`-এ এবং প্রোডাকশনে হোস্টের সেটিংসে রাখুন। আসল মান কখনো কমিট করবেন না।

| ভেরিয়েবল | কী চালু করে |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | ক্যানোনিকাল URL, সাইটম্যাপ, ফিড ও সোশ্যাল কার্ড। প্রোডাকশনে লাইভ ডোমেন দিন |
| `GROQ_API_KEY` | চ্যাটবটের উত্তর |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | যোগাযোগ ফর্মের ইমেল |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | গেস্টবুক ও বেনামী ভিজিট কাউন্টার (এগুলো ছাড়া মেমোরিতে) |
| `WAKATIME_API_KEY` | ড্যাশবোর্ডে কোডিং সময় |
| `LISTENBRAINZ_USERNAME` | ফুটারে "এখন বাজছে" |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | কুকি-মুক্ত অ্যানালিটিক্স |
| `SLACK_WEBHOOK_URL` | Slack-এ মালিকের অ্যালার্ট |
| `DAILY_DEV_TOKEN` | `/developer`-এ daily.dev কার্ড |

প্রতিটি কী করে আর না থাকলে কী হয়: [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md)।

<a name="scripts"></a>
## স্ক্রিপ্ট

| কমান্ড | কী করে |
|---|---|
| `npm run dev` | পোর্ট 3000-এ Turbopack সহ ডেভ সার্ভার |
| `npm run build` / `npm run start` | প্রোডাকশন বিল্ড ও সার্ভার |
| `npm run typecheck` | টাইপ-চেক (`tsc --noEmit`) |
| `npm run lint` | অ্যাক্সেসিবিলিটি নিয়ম সহ ESLint |
| `npm run test:e2e` | Playwright + axe টেস্ট (ডিপ্লয় করা সাইটের জন্য `BASE_URL` দিন) |
| `npm run check:links` | প্রতিটি অভ্যন্তরীণ ও বাইরের লিংক যাচাই |
| `npm run analyze` | প্রোডাকশন বান্ডেল দেখুন |
| `npm run uses:stickers` | `public/uses/` থেকে `/uses`-এর স্টিকার ও `src/data/uses.json` আবার তৈরি করুন |

<a name="editing-content"></a>
## কনটেন্ট বদলানো

বেশিরভাগ কনটেন্ট সাধারণ ডেটা, তাই সাইট আপডেট করতে কম্পোনেন্ট খুব কমই ছুঁতে হয়।

| কী বদলাবেন | কোথায় |
|---|---|
| নাম, বায়ো, সোশ্যাল, দক্ষতা, টাইমলাইন, **প্রজেক্ট** | `src/data/site.ts` (স্ক্রিনশট `public/projects/`-এ) |
| ব্লগ পোস্ট | front matter সহ `content/blog/<slug>.md` যোগ করুন |
| কোডিং প্রোফাইল ও ছবি | `src/data/developer.ts`, ছবি `public/developer/`-এ |
| `/uses`-এর জিনিস | `public/uses/`-এ `Company - Item.webp` রাখুন, তারপর `npm run uses:stickers` চালান |
| রিজিউম | `public/resume.pdf` বদলান (ফাইলটি থাকলেই ডাউনলোড বোতাম দেখা যায়) |
| পেজের শিরোনাম, বিবরণ ও সাইটম্যাপ | `src/config/seo.ts` (সব রুটের জন্য একটি রেজিস্ট্রি) |

<a name="quality"></a>
## কোয়ালিটি, টেস্টিং ও CI

- **টাইপ সেফটি:** পুরো অ্যাপ ও API রুটে strict TypeScript।
- **লিন্টিং:** Next.js ও `jsx-a11y` নিয়ম সহ ESLint।
- **এন্ড-টু-এন্ড টেস্ট:** Playwright সাইটম্যাপের প্রতিটি পেজে axe-core চালায়, সাথে skip-link, ফোকাস, ছবির alt, কিবোর্ড শর্টকাট, অফলাইন, Slack ও Codolio যাচাই।
- **কন্টিনিউয়াস ইন্টিগ্রেশন:** `.github/workflows/ci.yml` প্রতিটি `main` পুশ ও পুল রিকোয়েস্টে ইনস্টল, টাইপ-চেক, লিন্ট ও প্রোডাকশন বিল্ড চালায়।
- **ডিপেন্ডেন্সি:** Dependabot npm প্যাকেজ ও GitHub Actions আপডেটের জন্য পুল রিকোয়েস্ট খোলে।

দেখুন [docs/TESTING.md](docs/TESTING.md)।

<a name="security"></a>
## নিরাপত্তা ও গোপনীয়তা

- **গোপন তথ্য** শুধু এনভায়রনমেন্ট ভেরিয়েবলে থাকে, শুধু সার্ভার কোড পড়ে। `.env` ফাইল git-ignored।
- **ইনপুট যাচাই** প্রতিটি API সীমানায় (টাইপ, দৈর্ঘ্য, অনুমোদিত মান), ইমেলে পাঠানো সবকিছু HTML-escaped।
- **রেট লিমিট** প্রতি IP: চ্যাট মিনিটে ১২টি; যোগাযোগ ও গেস্টবুক ১০ মিনিটে ৩টি, `Retry-After` সহ `429`।
- **টাইমআউট** প্রতিটি বাইরের কলে, যাতে ধীর পরিষেবা দ্রুত ব্যর্থ হয়।
- **হেডার:** প্রতিটি বাইরের হোস্টকে উদ্দেশ্য সহ তালিকাভুক্ত করা কড়া Content-Security-Policy, সাথে `nosniff`, `Referrer-Policy`, ফ্রেম সুরক্ষা ও সীমিত `Permissions-Policy`।
- **গোপনীয়তা:** কুকি নেই, IP সংরক্ষণ নেই, বেনামী ভিজিট গণনা, কুকি-মুক্ত অ্যানালিটিক্স, আর বাইরের API-র উত্তর থেকে ব্যক্তিগত তথ্য সার্ভারেই বাদ দেওয়া হয়।
- **দায়িত্বশীল প্রকাশ:** [`/.well-known/security.txt`](public/.well-known/security.txt)।

বিস্তারিত: [docs/SECURITY.md](docs/SECURITY.md)। ভিজিটরদের যা জানানো হয়: সাইটের `/privacy` পেজ।

<a name="accessibility"></a>
## অ্যাক্সেসিবিলিটি, পারফরম্যান্স ও SEO

- **অ্যাক্সেসিবিলিটি:** skip link, দৃশ্যমান ফোকাস, প্রতিটি ছবিতে alt টেক্সট, লেবেলযুক্ত কন্ট্রোল, আর প্রতিটি অ্যানিমেশনের reduced-motion সংস্করণ, axe দিয়ে স্বয়ংক্রিয়ভাবে যাচাই। দেখুন [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md)।
- **পারফরম্যান্স:** সার্ভার রেন্ডারিং, ক্যাশ করা লাইভ ডেটা, `next/image` (AVIF/WebP), দেরিতে মাউন্ট হওয়া 3D ও WebGL, এবং সীমিত WebGL কনটেক্সট। দেখুন [docs/PERFORMANCE.md](docs/PERFORMANCE.md)।
- **SEO:** একটি রেজিস্ট্রি থেকে প্রতিটি রুটের মেটাডেটা, JSON-LD স্ট্রাকচার্ড ডেটা (Person, WebSite, কালেকশন, প্রবন্ধ), সাইটম্যাপ, RSS ফিড, `/og`-এ ডায়নামিক Open Graph ছবি, এবং AI টুলের জন্য `llms.txt`। দেখুন [docs/SEO.md](docs/SEO.md)।

<a name="deployment"></a>
## ডিপ্লয়মেন্ট

সাইটটি GitHub থেকে **Vercel**-এ ডিপ্লয় হয়: `main`-এ প্রতিটি পুশ প্রোডাকশনে যায়, আর প্রতিটি পুল রিকোয়েস্ট একটি প্রিভিউ URL পায়। আলাদা ডিপ্লয় ওয়ার্কফ্লোর দরকার নেই।

1. Vercel-এ রিপোজিটরি ইমপোর্ট করুন (ফ্রেমওয়ার্ক: Next.js, Node.js 22)।
2. উপরের এনভায়রনমেন্ট ভেরিয়েবলগুলো Production ও Preview-এর জন্য যোগ করুন।
3. ডোমেন `tanmoydas.runs-on.dev` যোগ করুন এবং Vercel যে DNS রেকর্ড দেখায় তা তৈরি করুন।

পূর্ণ নির্দেশিকা, রিলিজ চেকলিস্ট ও রোলব্যাক: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)।

<a name="documentation"></a>
## ডকুমেন্টেশন

[`docs/`](docs/README.md) ফোল্ডারই সাইট কীভাবে কাজ করে তার মূল উৎস (ইংরেজিতে)।

| বিষয় | নথি |
|---|---|
| প্রোডাক্ট | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| ইঞ্জিনিয়ারিং | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| ডিজাইন | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| অপারেশন | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| কোয়ালিটি | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| প্রজেক্ট | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

AI কোডিং এজেন্টদের আগে [`AGENTS.md`](AGENTS.md) পড়া উচিত।

<a name="contributing"></a>
## অবদান

এটি একটি ব্যক্তিগত পোর্টফোলিও, তবুও বাগ রিপোর্ট ও ছোট, নির্দিষ্ট পুল রিকোয়েস্ট স্বাগত। আগে [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) পড়ুন: ব্রাঞ্চের নাম, যাচাই তালিকা (টাইপ-চেক, দুই থিম, ফোন ও ডেস্কটপ, reduced motion) এবং পুল রিকোয়েস্ট টেমপ্লেট।

<a name="connect"></a>
## যোগাযোগ রাখুন

হ্যালো বলুন, সাথে থাকুন, বা দেখুন আমি কী অনুশীলন করছি।

**সোশ্যাল**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**কোডিং প্রোফাইল**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

বার্তা পাঠাতে চান? [যোগাযোগ ফর্ম](https://tanmoydas.runs-on.dev/contact) ব্যবহার করুন।

<a name="credits"></a>
## কৃতজ্ঞতা

- **কম্পোনেন্ট:** [Aceternity UI](https://ui.aceternity.com), [React Bits](https://reactbits.dev) (Sticker Peel ও অন্যান্য), Originkit (*Single Glass Keyboard*), Kokonut UI
- **ইফেক্ট:** লিকুইড-মেটাল নেভবারের জন্য [Paper Shaders](https://shaders.paper.design)
- **হ্যান্ড ট্র্যাকিং:** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **ডেটা:** [Codolio](https://codolio.com), [daily.dev](https://daily.dev), [WakaTime](https://wakatime.com), [ListenBrainz](https://listenbrainz.org), [Open-Meteo](https://open-meteo.com)
- **মানচিত্র:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) অবদানকারীরা
- **কার্বন অনুমান:** The Green Web Foundation-এর [CO2.js](https://www.thegreenwebfoundation.org/co2-js/)

<a name="license"></a>
## লাইসেন্স

সোর্স কোড [MIT License](LICENSE)-এর অধীনে প্রকাশিত। © 2026 Tanmoy Das।

ব্যক্তিগত কনটেন্ট (লেখা, ছবি, রিজিউম, আর্টওয়ার্ক ও অবতার) কোড লাইসেন্সের আওতায় নেই; অনুমতি ছাড়া পুনরায় ব্যবহার করবেন না। দেখুন [docs/LICENSE.md](docs/LICENSE.md)।

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · জামশেদপুরে তৈরি

</div>
