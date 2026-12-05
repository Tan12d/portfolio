# Architecture

## Stack
- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**, **Tailwind CSS v4** (`@tailwindcss/postcss`, tokens in `globals.css`).
- Motion/visual: GSAP, `motion`, three.js / React Three Fiber, OGL, Paper Shaders, tsparticles, Leaflet, MediaPipe (`@mediapipe/tasks-vision`).
- UI bits: Hugeicons, Lucide, Tabler icons, `sileo` toasts, `next-themes`, `lenis` smooth scroll.

## Folder structure
```
src/
  app/            routes (one folder per page), api/ routes, layout.tsx, globals.css, sitemap.ts, robots.ts
  components/     site components; ui/ (registry components), kokonutui/, originkit/, guestbook/, dashboard/, traffic/, footer/, gesture/, skeleton/
  blocks/         larger page blocks
  data/site.ts    owner info, socials, nav, projects, tech, journey  ← edit content here
  data/gallery.ts gallery items
  lib/            blog.ts (Markdown posts), sound.ts (Web Audio sfx/music), qr.ts, theme-colors.ts, utils.ts (cn)
  types/          ambient types (e.g. @tgwf/co2)
content/blog/     blog posts (*.md with front matter)
public/           images, sprites (guestbook/poster.webp, mascots/, lanyard/…)
docs/             these documents
```

## Rendering
- Pages are mostly client components with heavy visuals loaded lazily (`next/dynamic` with `ssr:false`, `MountWhenVisible`).
- `layout.tsx` mounts global systems: Providers (theme, accent, toaster), BootLoader intro, Navbar, dock, search, chatbot, cursor, favicon animator, RevealObserver, VisitTracker, SmoothScroll; `<main>` content is wrapped in React `<ViewTransition name="page">` for page transitions.
- Each route has a `loading.tsx` skeleton (grey shimmer kit in `src/components/skeleton/Skeleton.tsx`); the home page uses an ASCII `HomeSkeleton` (ascii-reveal).

## Data and storage
| Data | Where | Notes |
|---|---|---|
| Guestbook entries | Firestore `guestbook` collection (REST) | In-memory fallback without keys |
| Daily visit counts | Firestore `visits/YYYY-MM-DD` (atomic increments) | Anonymous; in-memory fallback |
| Blog posts | `content/blog/*.md` | Read at build/request time by `lib/blog.ts` |
| Site content | `src/data/*.ts` | Static |
| External (read-only) | WakaTime, GitHub contributions (jogruber API), Open-Meteo, ListenBrainz, Groq | Server routes, cached |

Firestore rules allow public read + constrained create on `guestbook`, and read + counter-only writes on `visits`.

## Key flows
- **Visit counting:** `VisitTracker` (once per session, `navigator.sendBeacon`) → `POST /api/visits` → Firestore.
- **Contact:** form → `POST /api/contact` → Resend email.
- **Dashboard:** client fetches `/api/wakatime`, `/api/visits`, and the GitHub contributions API directly.
- **Footer:** `/api/weather` (15-min cache), `/api/now-playing` (15-s cache), CarbonMeter (in-browser, CO2.js).

## Dev server notes
- Run with `npm run dev` (port 3000). It goes through `scripts/dev.mjs`: keys marked `# required` in `.env.example` must be set or it exits 1 (names only, never values; none are marked today), then it starts `next dev`, and on "Ready" prints the LAN URL with a QR code, opens the browser (skipped with `NO_OPEN=1` or in CI), shows a desktop notification (also for compile errors, max one per 10 s) and pings `DEV_WEBHOOK_URL` (Slack or Discord, 3 s timeout, skipped in CI). `npm run dev:raw` is plain `next dev`; Playwright uses it.
- Do **not** run `next build` while the dev server is running (both write `.next`; it caused an endless reload loop). Stop dev first, or use `npx tsc --noEmit` to check types.
- New special files (e.g. `robots.ts`) or footer markup changes sometimes need a dev-server restart to show.
