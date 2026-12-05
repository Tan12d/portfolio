# Design System

Source of truth: the top of `src/app/globals.css`. Use these tokens; don't hard-code new colours for site-wide UI.

## Colour tokens
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#ffffff` | `#000000` | Page background |
| `--surface` / `--surface-2` | `#f5f5f5` / `#ebebeb` | `#181818` / `#1f1f1f` | Cards, inner panels |
| `--line` | `#e2e2e2` | `#272727` | Borders, dividers |
| `--fg` / `--muted` | `#0a0a0a` / `#666666` | `#ffffff` / `#9b9b9b` | Text |
| `--accent` | lime `#CCFF00` (HSL triplet `72 100% 50%`) | same | Brand accent; use as `hsl(var(--accent))` |
| `--accent-ink` | olive `hsl(72 100% 27%)` | lime | Accent **as text** (lime is unreadable on white) |
| `--accent-fg` | `#0a0a0a` | `#0a0a0a` | Text on top of the accent |
| `--neon-pink` / `--neon-blue` | `#FF2E97` / `#2979FF` | same | Supporting neons |

- Tailwind names: `bg-background`, `bg-surface`, `bg-surface-2`, `border-line`, `text-foreground`, `text-muted`, `bg-accent`, `text-accent-fg`, `text-neon-pink`, `text-neon-blue`.
- Visitors can switch the accent (Providers `ACCENTS`), so never assume the accent is lime.
- Dark mode is the default (`next-themes`, class on `<html>`).

## Typography
| Role | Font | How |
|---|---|---|
| Headings | Syne 800 | `heading-1`…`heading-6` utilities |
| Accent / italics | Instrument Serif | `serif-accent`, `font-serif`; `*word*` in `PageHeader` titles |
| Body / UI | Geist | default `font-sans`; `body-3/5/6`, `title-1…4` |
| Labels / code | Geist Mono | `font-mono`; `caption-3/4/5` (uppercase, tracked) |

New fonts: the owner chooses them (Google Fonts / Fontshare); load Google fonts with `next/font/google` in `layout.tsx`.

## Charts (dashboard)
- Single-series charts use the accent.
- Multi-category charts use the validated set: dark `#2979ff #ff2e97 #7f9f00`, light `#1f5fd6 #d4127a #6b8500` (checked for contrast and colour-blind separation).
- Every chart also prints its values as text.

## Motion
- Easing: `--ease-out-soft` (`cubic-bezier(0.22, 1, 0.36, 1)`).
- Libraries: GSAP (+ `@gsap/react`), `motion/react`, CSS keyframes.
- Every animation needs a `prefers-reduced-motion` fallback.
- Pause loops off-screen (IntersectionObserver) and in hidden tabs.
- `.reveal` elements fade/rise in via `RevealObserver` (Web Animations). It animates `transform`, so use the `rotate`/`translate` properties for static tilts on those elements.

## Page-specific styles (deliberate exceptions)
Some sections use their own palettes on purpose; keep them scoped to their class prefix:
- `nb-*` terminal (Neo-Brutalism) · `mx-*` contact form (Desi Maximalism) · `gb-*` guestbook poster · `lp-*` guestbook envelopes · `kc-*` keycap socials · `ws-*` WakaTime · `cm-*` carbon meter · `np-*` now playing · `stb-*` traffic chart · `yp-*` year picker.

## Accessibility
- Visible focus rings (accent or section colour), never removed without a replacement.
- Icon-only controls have `aria-label`; decorative art is `aria-hidden`.
- Colour is never the only signal (grades show letters, charts show numbers).
