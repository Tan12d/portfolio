# Responsiveness

## Breakpoints
Tailwind v4 defaults, used throughout the markup:

| Prefix | Min width | Typical use |
|---|---|---|
| `sm:` | 640px | Two-column small layouts, larger type |
| `md:` | 768px | Main desktop layout (side-by-side columns, nav) |
| `lg:` | 1024px | Wider hero grids |
| `xl:` / `2xl:` | 1280px / 1536px | Rare |

Custom CSS media queries in `globals.css`: `max-width: 640px` (4 blocks: terminal, contact form, page transitions…), `639px`, `720px` (WakaTime card), `860px` (carbon strip), `min-width: 768px` (About marquee baseline alignment).

## Layout rules
- Content width: `max-w-5xl` main column with `px-4` (phones) / `md:px-6`.
- Columns stack below `md`; footer: CTA + now playing, then links + keycaps, then the carbon strip.
- Full-bleed sections (tech tapes, About marquee) use `w-screen` with `left-1/2 -translate-x-1/2`.
- Text sizes step up with breakpoints (`heading-3 sm:heading-2 lg:heading-1`) or `clamp()`.

## Device-specific behaviour
| Feature | Phones / touch |
|---|---|
| Squishy cursor | Disabled on touch; native cursor elsewhere |
| Contact form decorations | Side stickers and spinning glyphs hidden under 640px |
| Guestbook poster | Scales with width; scrolls inside the modal on short screens |
| Keycaps in footer | Share the column width (`kc-fill`) so all six stay on one row |
| Map | Dragging disabled on coarse pointers (page can scroll) |
| Gesture Lab | Needs a camera; works on phones with a front camera |

## Known issue
- The page is a few pixels wider than the window on desktop (horizontal overflow from a full-bleed element). Not yet traced.

## Testing
Check at 375px (phone), 768px (tablet) and 1280px+ (desktop), in both themes. Screenshots can go in `docs/screenshots/{mobile,tablet,desktop}/`.
