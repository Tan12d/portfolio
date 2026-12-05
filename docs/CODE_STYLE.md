# Code Style

## General
- TypeScript everywhere; keep types close to their use (small `type X = {…}` at the top of the file).
- Reuse before adding: check `src/components`, `src/lib`, `src/data` and existing utilities first. Don't add a dependency for a few lines.
- Make the smallest complete change; don't refactor unrelated code.
- Comments explain **why**, in one line, not what.

## Components
- Client components start with `"use client"`; keep server-only code (keys, fetches to paid APIs) in `src/app/api`.
- Heavy visuals: `next/dynamic` with `ssr: false` or `MountWhenVisible`; pause loops when off-screen or the tab is hidden; clean up listeners, observers, rAF and WebGL on unmount.
- Anything that differs between server and browser (time, `localStorage`, random) renders after mount, to avoid hydration mismatches.
- Third-party registry components (Aceternity, Magic UI, Kokonut UI, Originkit, Bencho…) are kept close to their original source; note any edits in a comment at the top and credit the source.

## Styling
- Tailwind utilities with the design tokens for most UI.
- Bigger bespoke components get a prefixed CSS block in `globals.css` (`.kc-*`, `.lp-*`…), with a header comment naming the component file.
- Never hard-code light/dark colours without the `.dark` / `:root:not(.dark)` pair.

## Naming
- Components: `PascalCase.tsx`; hooks `use-*.ts` or `useX`; data in `src/data/*.ts`.
- API routes: `src/app/api/<name>/route.ts`, named after what they return (`now-playing`, `weather`).
- CSS classes: short prefix per component, kebab-case.

## Content
- Page copy is plain, specific and short. Location is **Jamshedpur, India**; site URL `https://tanmoydas.runs-on.dev`.
- Owner info, socials, nav, projects and tech lists come from `src/data/site.ts` only.
