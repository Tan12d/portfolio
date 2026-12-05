# AI Coding Agent Instructions

## 1. Project
- **What:** the personal portfolio of Tanmoy Das (full stack developer, Jamshedpur, India). Live at https://tanmoydas.runs-on.dev
- **Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4.

## 2. Source of truth
Read the relevant file in `/docs` before significant changes, and don't contradict it without saying so. `docs/README.md` indexes all of them. Most used:
- `docs/PRD.md`, `docs/FEATURES.md`, `docs/ROUTES.md`: what the site is and does
- `docs/DESIGN_SYSTEM.md`, `docs/DESIGN_STYLES.md`: colours, fonts, motion, section styles
- `docs/ARCHITECTURE.md`, `docs/FILE_STRUCTURE.md`: structure, data, flows, dev-server notes
- `docs/API.md`, `docs/DATABASE.md`, `docs/ENVIRONMENT.md`: routes, Firestore, env variable **names**
- `docs/SECURITY.md`: secrets and privacy rules
- `docs/CODE_STYLE.md`, `docs/TESTING.md`: conventions and how to validate
- `docs/TROUBLESHOOTING.md`: known problems and fixes

## 3. Hard rules
- **Never read, open, print, grep or cat `.env`**, not even with values masked. If env values are truly needed, read `.env.local` instead, and only then. Prefer checking a key by calling the app's own route, and ask the owner which keys exist.
- Never expose secrets in code, logs, chat or URLs; keys stay in server routes.
- **Never run `next build` while `next dev` is running.** Use `npx tsc --noEmit`, or stop dev first.
- Don't send real emails, post real guestbook entries or make other outward actions while testing without the owner's OK.
- Commit only when asked.

## 4. General rules
- Understand the existing code before changing it; reuse components, tokens and utilities.
- Follow the design system; respect reduced motion and accessibility.
- Don't invent business details (projects, testimonials, dates, claims). Ask, or leave a clear placeholder.
- Fonts: point the owner to Google Fonts / Fontshare and let them choose; don't pick a shortlist.
- Avoid new dependencies and unrelated changes.

## 5. Workflow
1. Read the relevant docs and code.
2. Plan the smallest complete change (files, API changes, risks).
3. Implement focused changes.
4. Validate (see `docs/TESTING.md`): type check, browser check, API check.
5. Update the docs in `/docs` when behaviour, API, data or rules change.

## 6. Conflicts
If the docs, the code and the request disagree: don't guess. Name the conflict and ask.

## 7. Done means
- The request is fully done, validated in the browser where visible.
- The type check passes; no unintended files changed.
- Security rules respected; docs updated if needed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
