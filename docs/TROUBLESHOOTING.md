# Troubleshooting

Real problems hit while building this site, and their fixes.

| Symptom | Cause | Fix |
|---|---|---|
| Page **keeps loading / reloads forever** in dev | `next build` was run while `next dev` was running; both write `.next` | Stop dev, delete `.next`, `npm run dev` again. Never build while dev runs |
| **Hydration error** about the footer (old vs new markup) | Dev server served stale server HTML after a footer edit | Restart the dev server |
| New `robots.ts` (or similar special file) returns **404** | Dev server didn't register the new file | Restart the dev server |
| "**Transition was aborted… Document hidden**" | A page transition started while the tab was hidden | Harmless; the page still changes. Silenced by a small script in the `<head>` of `app/layout.tsx`, because React only ignores the older wording; remove that part once React matches it |
| "**Transition was aborted because of timeout in DOM update**" | The new page took over 4 s to render (usually the dev server compiling a route), so the browser skipped the page animation | Harmless; silenced by the same `<head>` script |
| Chatbot says "**Chat service error**" | Groq retired the model | Update the model in `api/chat/route.ts` (now `openai/gpt-oss-20b`) |
| Chat replies show `**asterisks**` | Model replies in Markdown | System prompt asks for plain text; bubble uses `whitespace-pre-line` |
| Guestbook / visits "**Missing or insufficient permissions**" | Firestore rules don't cover `guestbook` / `visits` | Add the rules from [SECURITY.md](SECURITY.md) in Firestore → Rules, Publish |
| Old guestbook entries don't show | They lack the `at` field the list orders by | Expected (written by another app) |
| Now playing **hidden** | `LISTENBRAINZ_USERNAME` missing, or nothing scrobbled yet | Set it; check the scrobbler is logged in with your ListenBrainz token and play a song |
| Spotify API **403** "Active premium subscription required" | Spotify blocks dev apps for non-Premium owners | Use ListenBrainz + a scrobbler (current setup). Last.fm also stopped working: `user.getrecenttracks` returned "Pro Required" for a free key |
| Spotify "redirect_uri: Not matching" | `localhost` is not accepted by Spotify | Use `127.0.0.1` (historical; Spotify routes were removed) |
| Carbon meter stuck on "Measuring…" | Page never idle because of WebGL | `requestIdleCallback` has a 3 s timeout |
| **Contact form data appears in the URL** | Form submitted before JS loaded | Form has `method="post"` |
| `npm run lint` fails: "**typescript-eslint does not support TS 7.0**" | TS 7 has no compiler API yet | `typescript` is aliased to `@typescript/typescript6` and TS 7 lives in `@typescript/native` (see [PACKAGES.md](PACKAGES.md)). Don't run `npm i typescript@7` |
| axe reports **low contrast** on text that looks fine | Scroll-reveal fades or a CSS mask | The test freezes animations first; known false positives are listed in `ACCEPTED` in `tests/e2e/a11y.spec.ts` with a reason |
| Site shows **old content after a deploy** or behaves oddly offline | A service worker from an earlier build | Hard refresh twice; for a real change to caching, bump `VERSION` in `public/sw.js`. DevTools → Application → Service workers → Unregister clears it locally |
| Offline page shows "**The site failed to load**" | A component crashed on a failed request (e.g. the carbon meter on 0 bytes, the globe on a missing texture) | Make the component handle the failure; offline is the easiest way to reproduce |
| Sitemap lists `localhost` | `NEXT_PUBLIC_SITE_URL` not set on the host | Set it and redeploy |
| Element's tilt disappears after scroll-in | `.reveal` animates `transform` | Use the `rotate` property instead |
| Type check fails inside `.next/` | Dev server was regenerating route types | Re-run; ignore `.next/` lines |
| First page load takes ~1 min | Cold compile after restart / `.next` cleared | Wait; later loads take 1–2 s |
