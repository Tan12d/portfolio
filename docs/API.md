# API Routes

All routes live in `src/app/api/*/route.ts`. Each one works without its keys by returning a clear "not configured" answer (or an in-memory fallback), so the UI can hide the feature instead of breaking.

| Route | Method | Purpose | Needs (env names only) | Cache |
|---|---|---|---|---|
| `/api/contact` | POST `{name,email,message}` | Emails a contact message via Resend | `RESEND_API_KEY`, `CONTACT_EMAIL` | – |
| `/api/chat` | POST `{messages}` | Chatbot reply (Groq, `openai/gpt-oss-20b`, plain text) | `GROQ_API_KEY` | – |
| `/api/guestbook` | GET / POST `{name,message}` | List (newest first) / add an entry | `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | – |
| `/api/visits` | GET / POST `{source,fresh}` | 140 days of anonymous daily counts / record one visit | Firebase (as above) | – |
| `/api/wakatime` | GET | Coding stats: per-day time, languages, editors, AI vs manual | `WAKATIME_API_KEY` | 1 h |
| `/api/codolio` | GET | Problem-solving totals from Codolio's public profile API (`lib/codolio.ts`): solved, easy / medium / hard, active days, best streak, awards, per-platform counts. Only these numbers are returned; the raw profile (which includes the account email) never leaves the server | – (public) | 6 h |
| `/api/weather` | GET | Current Jamshedpur weather (Open-Meteo, no key) | – | 15 min |
| `/api/resume?from=home\|about\|footer` | GET | Pings Slack (once per visitor per 10 min), then 302 redirects to `/resume.pdf` | `SLACK_WEBHOOK_URL` (optional) | – |
| `/api/welcome` | POST | First-run hello from `scripts/welcome.mjs` (someone who cloned the repo and agreed to it): name (max 40), OS, Node version. Posts a Slack Block Kit card with those, the time (IST) and a country guess from the host's geo header (`x-vercel-ip-country` / `cf-ipcountry`; no outside lookup, nothing stored). 5 per IP per hour; the same name from the same IP posts once a day (per-instance memory). Cross-origin by design (called from a terminal). Always 204, or 429 | `SLACK_WEBHOOK_URL` (optional) | – |
| `/api/client-error` | POST | Crash report from the error pages (`lib/report-error.ts`): message, path, boundary, browser. Same-origin only, 5 per visitor per 10 min; throttled Slack alert; reports with a server digest are ignored (already sent by `instrumentation.ts`). Always 204 | `SLACK_WEBHOOK_URL` (optional) | – |
| `/api/now-playing` | GET | Current / last played track via ListenBrainz (art from the Cover Art Archive); falls back to `src/data/songs.ts` when ListenBrainz is down or unset | `LISTENBRAINZ_USERNAME` | 15 s |

Other generated routes: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/feed.xml`, `/llms.txt`, `/llms-full.txt` (all static, built from `src/config/`) and `/og?title=&kicker=` (dynamic social image). All absolute URLs use `NEXT_PUBLIC_SITE_URL`; see [SEO.md](SEO.md).

## Validation rules
- Contact: name ≥2 chars, valid email, message 10–2000; HTML-escaped in the email; subject strips line breaks.
- Guestbook: name and message required; trimmed to 40 / 280 chars.
- Chat: last 10 messages, each ≤1000 chars; role forced to `user`/`assistant`.
- Visits: `source` must be one of `direct | search | social | referral`.

## Response shapes (short)
- Errors: `{ error: string }` with 4xx/5xx; "not configured" uses 503 (contact, chat) or `{ configured: false }` (now-playing).
- `/api/wakatime`: `{ text, totalSeconds, dailyAverage, bestDay, days[], languages[], editors[], categories[] }`; project and machine names are intentionally excluded.
- `/api/now-playing`: `{ configured, playing, fallback?, playedAt?, track: { title, artist, album, art, url } | null }`. `fallback: true` = a static song from `src/data/songs.ts` (card says "On repeat"), sent when ListenBrainz fails with nothing cached or `LISTENBRAINZ_USERNAME` is unset.
