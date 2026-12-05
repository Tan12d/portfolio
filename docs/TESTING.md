# Testing and Validation

Automated: type check, ESLint (with jsx-a11y), a link checker and Playwright accessibility tests. Everything else is a manual browser check.

| Command | Checks |
|---|---|
| `npm run typecheck` | TypeScript 7 (`tsc`) |
| `npm run lint` | ESLint: Next rules + jsx-a11y; fails on errors, style rules only warn |
| `npm run check:i18n` | Every language matches English: no missing, stale, empty or untranslated text (also runs automatically before `npm run build`) |
| `npm run check:links` | Sitemap pages answer 200 with a matching canonical; internal links and assets resolve |
| `npm run test:e2e` | Playwright + axe on every sitemap page, skip link, visible focus, image alt. Reuses a running `npm run dev` (or starts one) and drives the installed Chrome; `BASE_URL=https://… npm run test:e2e` tests a deployed site |
| `npm run analyze` | Bundle sizes (stop dev first) |
| `BASE_URL=http://localhost:3100 npx playwright test tests/e2e/offline.spec.ts` | Offline mode. Needs a production build: stop dev, `npm run build`, `npx next start -p 3100`. Skipped in normal runs |

## Before calling a change done
1. **Type check:** `npm run typecheck` (same as `npx tsc --noEmit -p .`; ignore errors inside `.next/`, which the dev server regenerates).
   **Links:** `npm run check:links` (or `node scripts/check-links.mjs https://tanmoydas.runs-on.dev`) fetches every sitemap page, checks it answers 200 with a matching canonical, then checks every internal link and asset. External links are not checked.
2. **Browser check** on the dev server (`npm run dev`, http://localhost:3000; add `?boot=off` to skip the intro):
   - the changed page renders, no new console errors;
   - dark **and** light mode;
   - desktop and phone width;
   - reduced motion still works;
   - keyboard focus is visible and usable.
3. **API changes:** call the route with `curl` and check the JSON shape and the "not configured" path.
4. **Production build** only with the dev server stopped: `npm run build` (then restart dev with a clean `.next` if anything looks stale).

## Critical flows to re-check when touching shared code
- Contact form: validation errors, success toast, error toast.
- Guestbook: list loads; posting works (posts are public, so test with care).
- Navigation + page transitions; first-visit intro (`?boot=on`).
- Footer: now playing, weather, carbon meter, keycap links.
- Dashboard: WakaTime, visits chart, GitHub year picker.

## Known testing quirks
- The in-app browser pane, when hidden, throttles timers and animation and can skip hydration or screenshots; force a frame with a screenshot or check with page scripts.
- Never "test" by sending real email or posting real guestbook entries without the owner's OK; stub `fetch` in the page instead.

## Not covered yet
- Unit tests (no Vitest); e2e tests beyond accessibility (forms, guestbook) are not written, since they would send real email or post real entries without stubs.
- CI runs type check, lint and build, not the Playwright tests (they need a browser install and a running server).
