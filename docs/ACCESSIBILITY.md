# Accessibility

Target: **WCAG 2.2 AA** in practice.

## Automated checks
- `npm run lint`: the full **jsx-a11y** recommended rule set runs as errors. Where a pattern is intentional (a focusable carousel, a listbox option, click-to-focus in the terminal), the exception is written next to the code with its reason.
- `npm run test:e2e` (Playwright, `tests/e2e/a11y.spec.ts`): runs **axe** (WCAG 2.0/2.1 A and AA) on every sitemap page with reduced motion on, and fails on serious or critical issues. It also checks that the skip link is the first tab stop and works, that focus is visible, and that no image lacks `alt`.
- Neither replaces a screen-reader pass; axe finds roughly a third to half of real issues.

## What's in place
- **Skip link:** "Skip to content" is the first tab stop and jumps to `<main id="main">`.
- **Page shortcuts:** G then a letter (two keys, ignored in text fields), listed in the command palette, with a "Turn off page shortcuts" action there (WCAG 2.1.4).
- **Keyboard:** all controls are real buttons/links/inputs; Tab order follows the page; Esc closes dialogs (letter overlay, dropdowns, modals); arrow keys work in the year picker (ARIA listbox pattern) and the heatmap.
- **Focus:** visible focus rings everywhere; when a section removes the default outline it adds its own (e.g. keycaps, maximalist inputs, terminal chips).
- **Screen readers:**
  - Icon-only controls have `aria-label` (social keys, close buttons, dock).
  - Decorative art is `aria-hidden` (stickers, poster artwork, confetti); content inside images is repeated as hidden text (guestbook poster heading and labels).
  - Live values use `aria-live` (carbon figure, heatmap readout); charts have `role="img"` with a text summary, and the coding chart has a "View as table" option.
  - Forms: every input has a label; errors use `aria-invalid`, `aria-describedby` and `role="alert"`.
- **Motion:** `prefers-reduced-motion` is respected across the site (17 CSS blocks plus checks in JS components): loops stop, flips/confetti are skipped, intros shorten.
- **Colour:** text tokens meet contrast on both themes; lime is swapped for olive (`--accent-ink`) as text in light mode; chart colours were validated for colour-blind separation; status/grades always show a letter or number, never colour alone.
- **Sound:** off switch in the dock.

## Known gaps / to check
- Page-wide audit with a screen reader (NVDA / VoiceOver) not done yet.
- Some third-party registry components may lack full labels; check when touching them.
- The first-visit intro needs a key press or click; it can be skipped with `?boot=off`, and it only shows once per session.

## Checklist for new UI
- [ ] Reachable and usable with the keyboard alone
- [ ] Visible focus state
- [ ] Labels for icon buttons and inputs
- [ ] Reduced-motion version
- [ ] Contrast OK in light and dark mode
- [ ] Information not conveyed by colour alone
