# Design Styles

Visual effects beyond the base tokens in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): gradients, shadows, borders, animation and hover behaviour. All styles are in `src/app/globals.css`.

## Base look
- Flat surfaces (`--surface`, `--surface-2`) with 1px `--line` borders and large radii (cards ~24px, pills 999px).
- Soft cursor spotlight on the footer card (CSS variables `--fx/--fy`, no animation loop).
- Glassy elements use `backdrop-filter: blur()` sparingly (navbar, overlays).

## Section styles
| Section | Style | Key traits |
|---|---|---|
| Navbar | Liquid metal | Paper Shaders liquid-metal fill, chrome highlights |
| Terminal (`nb-*`) | Neo-brutalism | Cream slab, 3px ink borders, hard offset shadows, lime title bar, stickers |
| Contact form (`mx-*`) | Desi maximalism | Paisley, toran + marigold garland, truck-art double frame, leheriya / jaali / block-print field patterns |
| Guestbook form (`gb-*`) | Neo-classical poster | Poster artwork with real inputs on its drawn boxes |
| Guestbook messages (`lp-*`) | Airmail pile | Striped airmail borders, wax seals, stamps, postmarks, 3D flip, confetti |
| Social links (`kc-*`) | Mechanical keycaps | 3D caps, aluminium plate, RGB underglow wave |
| Footer extras (`np-*`, `cm-*`) | Quiet panels | Surface-2 cards; green (#1DB954 / #22c55e) accents; A+–F grade colours |
| Dashboard (`ws-*`, `stb-*`, `yp-*`) | Data panels | Validated chart colours, glass dropdown |
| Quotes (`qt-*`) | Editorial stage | Large serif quote on a surface card, oversized accent quote mark, progress dots, numbered index rows with the active one outlined |
| Projects (`pj-*`) | Numbered exhibit cards | Zig-zag layout, one neon per card, tilted 3D browser-window mockup that straightens on hover, glare sweep, cursor spotlight (`Spotlight`), spinning conic border, giant outlined index number, titles sized to their column with container units |
| Coding profiles (`dv-*`) | Brand-tinted link cards | Real platform logos (react-icons `Si*`) in a tinted tile, per-card brand colour tuned for light and dark, big mono count, a thin share-of-total bar, corner glow and brand border on hover |

## Shadows
- Cards: soft `0 18px 40px rgb(0 0 0 / .4)` style drop shadows for overlays.
- Playful sections: hard, unblurred offset shadows (`6px 6px 0 ink`), stacked colours on the contact form.
- Keycaps: side walls drawn with `0 6px 0` hard shadows.

## Animation catalogue (CSS keyframes)
`page-in` / `page-out` (page transitions) · `rise` · `pulse` · `sk-sweep` (skeleton shimmer) · `grid-drift` (background grid) · `cmdk-fade` / `cmdk-pop` (search) · `boot-caret` (intro) · `bento-glitch` · `rim-spin` · `loc-pulse` (map pin) · `pet-pop` / `pet-z` (chat pet) · `kc-wave` (keycap glow) · `stb-pop` (chart digits) · `mx-spin` (contact stickers) · `yp-in` (dropdown) · `np-eq` / `np-breathe` (now playing).
Plus GSAP timelines (intro, sliders), `motion` springs (envelopes, charts) and canvas loops (ASCII torus).

## Hover effects
- Links: colour to `--fg`, sliding arrow icons (footer).
- Buttons: lift / press (`translate`), colour swaps (neo-brutalist chips, maximalist send button).
- Cards: tilt (wobble cards), reveal images, magnetic marquee.
- Cursor: the squishy cursor shows a label from `data-cursor`.

## Rules
- Every animation has a reduced-motion version (17 `prefers-reduced-motion` blocks today).
- Don't animate layout properties in loops; prefer `transform` and `opacity`.
- `.reveal` elements: use the `rotate`/`translate` properties for static tilts (the reveal animates `transform`).
