# Environment Variables

**Names only.** Values live in the local env file and in the host's settings, never in the repo or these docs. AI agents must not open `.env`.

| Variable | Used by | Needed for | If missing |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `data/site.ts`, sitemap, robots, metadata | Canonical links | Falls back to `http://localhost:3000` in dev and `https://tanmoydas.runs-on.dev` in production builds |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | `app/layout.tsx` | Optional Search Console ownership meta tag | Tag omitted |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | `app/layout.tsx` | Optional Bing Webmaster ownership meta tag | Tag omitted |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | `config/analytics.ts` → layout, CSP, privacy page | Umami page view stats (production builds only) | No analytics script; privacy page doesn't mention Umami |
| `NEXT_PUBLIC_UMAMI_SRC` | same | Script URL when self-hosting Umami | Umami Cloud (`https://cloud.umami.is/script.js`) |
| `GROQ_API_KEY` | `/api/chat` | Chatbot replies | Chat says it isn't configured |
| `RESEND_API_KEY` | `/api/contact` | Sending contact emails | Form shows "not configured" |
| `CONTACT_EMAIL` | `/api/contact` | Inbox that receives messages | Same as above |
| `SLACK_WEBHOOK_URL` | `lib/slack.ts` → `/api/contact`, `/api/guestbook`, `/api/resume`, `/api/chat`, `/api/welcome`, `instrumentation.ts` | Slack pings for contact messages, guestbook entries and resume downloads; alerts for chatbot failures / abuse and server errors | No Slack messages; privacy page doesn't mention Slack |
| `DAILY_DEV_TOKEN` | `lib/dailydev.ts` → `/developer` | daily.dev personal access token (daily.dev → Settings → API Access). Adds the daily.dev card (best streak, or reputation when streaks are off); cached 12 h to stay inside the free plan's 200 calls per 30 days | No daily.dev card |
| `WAKATIME_API_KEY` | `/api/wakatime` | Dashboard coding stats | Card shows a message |
| `FIREBASE_PROJECT_ID` | `/api/guestbook`, `/api/visits` | Firestore storage | In-memory fallback |
| `FIREBASE_API_KEY` | same | same | same |
| `LISTENBRAINZ_USERNAME` | `/api/now-playing` | Footer "now playing" (public ListenBrainz username, no key) | Card hidden |
| `DEV_WEBHOOK_URL` | `scripts/dev.mjs` (local only) | Slack or Discord ping when `npm run dev` starts | No ping |
| `NODE_ENV` | set by Next.js | dev vs production behaviour | – |

Unused leftovers: `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` may still be in the local env file from an earlier attempt; no code reads them, so they can be deleted.

## Files
- Local: the env file in the project root (git-ignored). `.env`, `.env*.local` are in `.gitignore`.
- Production: set the same names in the host's environment settings, then redeploy.
- Next.js reloads env files in development; restart the dev server if a change doesn't show.

## Where to get keys
| Key | Where |
|---|---|
| Groq | console.groq.com → API Keys |
| Resend | resend.com → API Keys |
| Slack webhook | api.slack.com/apps → Create New App (from scratch) → Incoming Webhooks → On → Add New Webhook to Workspace → pick a channel → copy the URL. Treat it as a secret |
| WakaTime | wakatime.com → Settings → API key |
| Firebase | console.firebase.google.com → Project settings → web app config (`apiKey`, project ID) |
| ListenBrainz | listenbrainz.org (MusicBrainz account, verified email). Feed it with a scrobbler: Pano Scrobbler (Android) or Web Scrobbler (browser), using the ListenBrainz user token from its Settings |
| Umami | cloud.umami.is → Websites → Add website (domain `tanmoydas.runs-on.dev`) → copy the Website ID. Self-hosted: your instance's script URL goes in `NEXT_PUBLIC_UMAMI_SRC` |
