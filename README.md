<div align="center">

# Tanmoy Das · Portfolio

**English** · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

**A fast, playful, privacy-respecting personal site for a full stack developer and creative coder in Jamshedpur, India.**

[**Live site**](https://tanmoydas.runs-on.dev) · [Documentation](docs/README.md) · [Changelog](docs/CHANGELOG.md) · [Report an issue](docs/CONTRIBUTING.md)

Say hi from your terminal: `npx tanmoy-das`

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

<img src="docs/assets/preview.webp" alt="Home page of the portfolio in dark mode: a liquid-metal navbar, the headline 'I build fast, focused web apps from first idea to production', a cartoon avatar, a Resume button and a terminal window rendering a spinning ASCII torus" width="100%" />

</div>

---

## Table of contents

- [Overview](#overview)
- [Highlights](#highlights)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Editing content](#editing-content)
- [Quality, testing and CI](#quality-testing-and-ci)
- [Security and privacy](#security-and-privacy)
- [Accessibility, performance and SEO](#accessibility-performance-and-seo)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [Connect](#connect)
- [Credits](#credits)
- [License](#license)

## Overview

This is the personal portfolio of **Tanmoy Das**. It's a full Next.js application, not a static page: about 20 routes, 10 server API routes, live data from six outside services, and a set of interactive experiments (WebGL, hand tracking, synthesised audio).

It's built around a few principles:

- **Every feature is optional.** The site runs with zero API keys. Each integration (chatbot, email, guestbook, stats, analytics, alerts) switches itself off cleanly when its key is missing.
- **Secrets never reach the browser.** Every key is used only in server routes; the browser talks to the site's own API, never to a third party with a key.
- **Heavy visuals load late.** 3D scenes, shaders and the webcam model are mounted only when visible, and every animation has a reduced-motion version.
- **Private by default.** No cookies and no IP logging. Visit counts are anonymous daily totals, and the analytics are cookieless.

## Highlights

**Pages**

| Page | What's there |
|---|---|
| **Home** `/` | Cursor-watching mascot, an ASCII torus you can drag to spin, a tech orbit and selected work |
| **About** `/about` | Profile, career timeline, a magnetic spotlight marquee and a 3D globe pinned on Jamshedpur |
| **Projects** `/projects` | Numbered "exhibit" cards: tilted 3D browser-window screenshots that straighten on hover, a cursor spotlight, a neon rim, role and challenge notes |
| **Coding profiles** `/developer` | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio, daily.dev and GitHub with **live** solved counts and streaks, plus badges and yearly recaps |
| **Dashboard** `/dashboard` | WakaTime coding time, Codolio problem-solving stats, GitHub activity and anonymous site traffic |
| **Uses** `/uses` | The desk setup and a sheet of **WebGL peelable stickers** of every item, labelled in handwriting |
| **Gesture Lab** `/gestures` | Move, rotate and resize 3D shapes with your hands through the webcam (MediaPipe, runs fully in the browser) |
| **Blog** `/blog` | Markdown posts with an RSS feed |
| **Guestbook** `/guestbook` | A poster-style sign form; messages arrive as airmail envelopes that crack their wax seal and open |
| **Terminal** `/terminal` | Explore the site by typing commands |
| **Contact** `/contact` | A maximalist form that emails the owner, a swinging 3D lanyard badge and a city map |
| **Explore** `/explore`, **Site Graph** `/graph` | Every page in one bento grid, and as a clickable force-directed constellation |
| Also | Gallery of generative art, games, quotes, privacy, terms and an offline page |

**Across the site**

- **Command palette** (<kbd>Ctrl</kbd> + <kbd>K</kbd>) to jump anywhere, plus `G` then a letter page shortcuts
- **AI chatbot** (Groq) that answers questions about Tanmoy, opened by a 3D chat pet
- **Works offline** after one visit, through a service worker with a saved-pages list
- **Synthesised sound and music** (Web Audio, no audio files), a squishy context-aware cursor, an animated favicon and view-transition page changes
- **Footer** with ListenBrainz now playing, Jamshedpur clock and weather, and a live carbon-footprint grade for the page
- **Owner alerts in Slack** for contact messages, guestbook entries, resume downloads, chatbot abuse and server or browser errors

## Tech stack

| Area | Tools |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, React Server Components), [React 19](https://react.dev) |
| Language | TypeScript (strict), type-checked with the native TypeScript 7 compiler |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) with design tokens in `globals.css`; fonts Syne, Geist, Geist Mono, Instrument Serif |
| Motion and graphics | GSAP, Motion, three.js with React Three Fiber and drei, OGL, Paper Shaders, Lenis, raw WebGL2 |
| Browser APIs | MediaPipe hand tracking, Web Audio, Service Worker, View Transitions, IntersectionObserver |
| Data and services | Firestore (REST), Resend, Groq, WakaTime, Codolio, daily.dev Public API, ListenBrainz, Open-Meteo, Umami, Slack |
| Quality | ESLint 9 with jsx-a11y, Playwright + axe-core, a link checker, GitHub Actions, Dependabot |
| Hosting | Vercel |

The full list, with why each package is there, is in [docs/PACKAGES.md](docs/PACKAGES.md).

## Architecture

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

- **Rendering.** Pages are Server Components where possible; interactive and heavy pieces are client components loaded lazily (`next/dynamic`, mount-when-visible). Pages with live numbers use incremental static regeneration (`revalidate`), so they're served from cache and refreshed in the background.
- **API layer.** Every outside call goes through a route in `src/app/api`, validates its input, runs under a timeout (`AbortSignal.timeout`) and a per-IP rate limit, and degrades to a sensible fallback when the service is down or unconfigured.
- **Side work after the response.** Slack notifications run in Next's `after()`, so they never slow a visitor down.
- **Storage.** Firestore holds only guestbook entries and anonymous daily visit counters; everything else is files in the repo (`src/data`, `content/blog`, `public`).

More detail, including each data flow, is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/API.md](docs/API.md).

## Project structure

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
│   │                      (Aceternity, React Bits, Originkit, Kokonut UI)
│   ├── config/            Route registry and SEO (seo.ts), person data
│   ├── data/              Editable content: site.ts, developer.ts, gallery.ts, uses.json
│   └── lib/               Server helpers (codolio, dailydev, slack, rate-limit, blog, seo)
├── tests/e2e/             Playwright specs (accessibility, offline, shortcuts, Slack, Codolio)
├── .github/               CI workflow, Dependabot, pull request template
├── next.config.ts         Security headers and Content-Security-Policy
└── AGENTS.md              Rules for AI coding agents working in this repo
```

The annotated tree is in [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md).

## Getting started

**Prerequisites:** Node.js **22** (see `.nvmrc`) and npm.

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- The first visit in a browser session plays an intro. Add `?boot=off` to any URL to skip it, or `?boot=on` to replay it.
- Don't run `npm run build` while `npm run dev` is running: both write to `.next`. Use `npm run typecheck` during development.
- The service worker (offline mode) is registered in production builds only.

Step-by-step setup and common problems: [docs/INSTALLATION.md](docs/INSTALLATION.md) and [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

## Environment variables

All variables are optional. Put them in `.env.local` locally and in the host's settings in production. Never commit real values.

| Variable | Enables |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, feed and social cards. Set to the live domain in production |
| `GROQ_API_KEY` | Chatbot replies |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | Contact form email delivery |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | Guestbook storage and the anonymous visit counter (in-memory fallback without them) |
| `WAKATIME_API_KEY` | Coding time on the dashboard |
| `LISTENBRAINZ_USERNAME` | "Now playing" in the footer |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | Cookieless analytics |
| `SLACK_WEBHOOK_URL` | Owner alerts in Slack |
| `DAILY_DEV_TOKEN` | daily.dev card on `/developer` |

What each one does, where it's read and what happens without it: [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server (port 3000) through `scripts/dev.mjs`: env check, LAN URL + QR code, opens the browser (`NO_OPEN=1` to skip), desktop notifications on ready and compile errors, optional `DEV_WEBHOOK_URL` ping |
| `npm run dev:raw` | Plain `next dev`, none of the above |
| `npm run build` / `npm run start` | Production build and server |
| `npm run typecheck` | Type check the project (`tsc --noEmit`) |
| `npm run lint` | ESLint, including accessibility rules |
| `npm run test:e2e` | Playwright + axe accessibility and behaviour tests (set `BASE_URL` to test a deployed site) |
| `npm run check:links` | Check every internal and outbound link |
| `npm run analyze` | Inspect the production bundle |
| `npm run uses:stickers` | Rebuild the `/uses` stickers and `src/data/uses.json` from `public/uses/` |

## Editing content

Most content is plain data, so updating the site rarely means touching components.

| To change | Edit |
|---|---|
| Name, bio, socials, skills, timeline, **projects** | `src/data/site.ts` (project screenshots go in `public/projects/`) |
| Blog posts | Add `content/blog/<slug>.md` with front matter |
| Coding profiles and their images | `src/data/developer.ts`, images in `public/developer/` |
| Desk items on `/uses` | Drop `Company - Item.webp` in `public/uses/`, then run `npm run uses:stickers` |
| Resume | Replace `public/resume.pdf` (the download buttons appear only when it exists) |
| Page titles, descriptions and the sitemap | `src/config/seo.ts` (one registry for every route) |

## Quality, testing and CI

- **Type safety:** strict TypeScript across the app and API routes.
- **Linting:** ESLint with Next.js and `jsx-a11y` rules.
- **End-to-end tests:** Playwright runs axe-core against every page in the sitemap, plus skip-link, focus-visibility, image-alt, keyboard-shortcut, offline, Slack and Codolio checks.
- **Continuous integration:** `.github/workflows/ci.yml` runs install, type check, lint and a production build on every push to `main` and every pull request.
- **Dependencies:** Dependabot opens update pull requests for npm packages and GitHub Actions.

See [docs/TESTING.md](docs/TESTING.md).

## Security and privacy

- **Secrets** live only in environment variables and are read only in server code. `.env` files are git-ignored.
- **Input validation** at every API boundary (types, lengths, allowed values), with HTML escaping for anything sent by email.
- **Rate limits** per IP: chat 12 per minute; contact and guestbook 3 per 10 minutes, answering `429` with `Retry-After`.
- **Timeouts** on every outbound call, so a slow service fails fast.
- **Headers:** a strict Content-Security-Policy that lists every outside host by purpose, plus `nosniff`, `Referrer-Policy`, frame protection and a locked-down `Permissions-Policy`.
- **Privacy:** no cookies, no IPs stored, anonymous visit counts, cookieless analytics, and personal data stripped from third-party API responses before they leave the server.
- **Responsible disclosure:** [`/.well-known/security.txt`](public/.well-known/security.txt).

Details: [docs/SECURITY.md](docs/SECURITY.md). What visitors are told: the site's `/privacy` page.

## Accessibility, performance and SEO

- **Accessibility:** skip link, visible focus styles, alt text on every image, labelled controls, and reduced-motion versions of every animation, checked automatically with axe. See [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md).
- **Performance:** server rendering, cached live data, `next/image` (AVIF/WebP), lazy-mounted 3D and WebGL, and capped WebGL contexts. See [docs/PERFORMANCE.md](docs/PERFORMANCE.md).
- **SEO:** per-route metadata from one registry, JSON-LD structured data (Person, WebSite, collections, articles), a sitemap, RSS feed, dynamic Open Graph images at `/og`, and `llms.txt` for AI tools. See [docs/SEO.md](docs/SEO.md).

## Deployment

The site is deployed on **Vercel** from GitHub: every push to `main` goes to production, and every pull request gets a preview URL. No deploy workflow is needed.

1. Import the repository in Vercel (framework preset: Next.js, Node.js 22).
2. Add the environment variables above for Production and Preview.
3. Add the domain `tanmoydas.runs-on.dev` and create the DNS record Vercel shows.

The full guide, release checklist and rollback steps are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Documentation

The [`docs/`](docs/README.md) folder is the source of truth for how the site works.

| Topic | Documents |
|---|---|
| Product | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| Engineering | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| Design | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| Operations | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| Quality | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| Project | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

AI coding agents should read [`AGENTS.md`](AGENTS.md) first.

## Contributing

This is a personal portfolio, but bug reports and small, focused pull requests are welcome. Please read [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) first: branch naming, the validation checklist (type check, both themes, phone and desktop, reduced motion) and the pull request template.

## Connect

Say hi, follow along, or see what I'm practising.

**Social**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**Coding profiles**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

Prefer a message? Use the [contact form](https://tanmoydas.runs-on.dev/contact).

## Credits

- **Components:** [Aceternity UI](https://ui.aceternity.com), [React Bits](https://reactbits.dev) (Sticker Peel and more), Originkit (*Single Glass Keyboard*), Kokonut UI
- **Effects:** [Paper Shaders](https://shaders.paper.design) for the liquid-metal navbar
- **Hand tracking:** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **Data:** [Codolio](https://codolio.com), [daily.dev](https://daily.dev), [WakaTime](https://wakatime.com), [ListenBrainz](https://listenbrainz.org), [Open-Meteo](https://open-meteo.com)
- **Maps:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- **Carbon estimate:** [CO2.js](https://www.thegreenwebfoundation.org/co2-js/) by The Green Web Foundation

## License

The source code is released under the [MIT License](LICENSE). © 2026 Tanmoy Das.

Personal content (text, photos, the resume, artwork and the avatar) is not covered by the code license; please don't reuse it without asking. See [docs/LICENSE.md](docs/LICENSE.md).

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · Built in Jamshedpur

</div>
