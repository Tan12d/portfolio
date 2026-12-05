# Security and Privacy

## Secrets
- Secrets live only in environment variables (local `.env`, the host's settings in production).
- **AI agents must never read, print, grep or open `.env`**, not even masked. If env values are truly needed, they may read `.env.local` instead. To check whether a key works, prefer calling the app's own API route and judging from its response.
- `.env` and `.env*.local` are git-ignored. Never commit secrets or paste them into chat, issues or logs.
- Keys are only used in server code (`src/app/api/**`). Only `NEXT_PUBLIC_*` values may reach the browser, and only non-secret ones (the site URL).

## Data we collect (keep `/privacy` in sync)
- **Visits:** day + rough source + "seen before" flag (localStorage). No cookies, no IPs, no IDs.
- **Umami (only when `NEXT_PUBLIC_UMAMI_WEBSITE_ID` is set):** page, referrer, browser, device type, country, and `resume-download` events. Cookieless, honours Do Not Track, live domain only. The privacy page adds a card for it automatically and its CSP hosts come from `config/analytics.ts`.
- **Guestbook:** the name and message a visitor chooses to post; public.
- **Contact:** name, email, message, sent to the owner's inbox; not stored on the site.
- **Slack (only when `SLACK_WEBHOOK_URL` is set):** a copy of each contact message and guestbook entry goes to the owner's private Slack; resume downloads ping it with only the button used (home / about / footer), at most once per visitor per 10 minutes. Visitor text is escaped so it can't trigger mentions or links.
- **Alerts (same webhook):** chatbot problems (Groq errors or timeouts, rate-limit hits, malformed or oversized requests, empty replies) and uncaught server errors in production (`src/instrumentation.ts`). Each kind posts at most once per 10 minutes with a count of repeats. Chat alerts carry sizes and Groq's error text, never what the visitor typed.
- **Browser crash reports:** `error.tsx` / `global-error.tsx` send the error message, page path and browser string to `/api/client-error` (production, online only), which alerts Slack. No form contents or IDs. The privacy page lists "Crash reports" when Slack is on.
- **Carbon meter, gesture lab, sound:** run entirely in the browser; nothing is sent.
- Third parties the browser talks to: OpenStreetMap tiles, MediaPipe model (jsDelivr / Google), GitHub contributions API, album art. Server-side only: Groq, Resend, WakaTime, Firestore, Open-Meteo, ListenBrainz.

## Rules for new code
- Validate all input at the API boundary (types, lengths, allowed values).
- Escape anything echoed into HTML (see `esc` in `api/contact`).
- Don't reveal private data: no project/machine names from WakaTime, no addresses (the map is city-level).
- Forms must never put personal data in URLs (`method="post"` on forms with JS handlers).
- Outbound links: `target="_blank"` with `rel="noopener noreferrer"`.
- Dev-only helper routes must return 404 when `NODE_ENV === "production"`.

## Abuse limits and headers
- **Rate limits** (`src/lib/rate-limit.ts`, per client IP, fixed window, answers 429 with `Retry-After`): chat 12 per minute; contact and guestbook posts 3 per 10 minutes each. The counter lives in server memory, so it resets on a cold start and isn't shared between instances; move it to Firestore or Redis if abuse appears.
- **Timeouts:** every outside call (Groq, Resend, Firestore, WakaTime, ListenBrainz, Open-Meteo) uses `AbortSignal.timeout`, so a slow service fails fast instead of hanging the route.
- **Security headers** (`next.config.ts`, all paths): `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy` (camera and microphone only for this site, for the Gesture Lab and voice commands), HSTS.
- **Content-Security-Policy** (`csp` in `next.config.ts`) lists every outside host by purpose: jsDelivr + Google Storage (Gesture Lab runtime and model), Unsplash / unpkg / Microlink / OpenStreetMap / Cover Art Archive / GitHub (images), the GitHub contributions API (dashboard), YouTube (embeds). It also sets `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and `frame-ancestors 'none'` (no site, this one included, may frame it). Scripts allow `'unsafe-inline'` because Next.js injects inline scripts and nonces would make every page dynamic.
  - **Currently report-only** (`Content-Security-Policy-Report-Only`): browsers log violations to the console but block nothing. On 22 Nov 2026 every page loaded on dev with zero violations; the Gesture Lab camera, the chatbot, link previews and YouTube embeds were not exercised.
  - **To enforce:** use the site for a while, check the console for "violates the following Content Security Policy", add any missing host, then rename the header key to `Content-Security-Policy`.
  - A new outside service needs its host added to `csp`, or it will be blocked once enforced.
- **Errors:** `app/error.tsx` and `app/global-error.tsx` show a friendly fallback with a retry, never the stack trace.
- `public/.well-known/security.txt` points researchers to `/contact`. Renew its `Expires` date before **22 Nov 2027**.
- `/terms` states the guestbook and contact rules; the guestbook links to it.

## Firestore
- Intended rules: `guestbook` read + create (string `name`/`message`, message ≤500); `visits` read + create/update with only the counter fields. The live rules are set in the Firebase console (project `tanmoy-portfolio`, which other apps may also use), so confirm there before relying on this.
- No deletes from the site. Moderation happens in the Firebase console.
