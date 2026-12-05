# Media Assets

Everything in `public/` is served from the site root (e.g. `public/guestbook/poster.webp` → `/guestbook/poster.webp`). Prefer **WebP** for photos and sprites, **SVG** for logos and line art.

| Path | Format | Dimensions | Size | Purpose |
|---|---|---|---|---|
| `public/intro/tanmoy.webp` | WebP | 800×800 | 87 KB | Photo in the first-visit intro |
| `public/mascots/tanmoy-directions.webp` | WebP sprite | 1080×1080 | 195 KB | Mascot looking in 8 directions |
| `public/mascots/tanmoy-reactions.webp` | WebP sprite | 1080×1080 | 215 KB | Mascot reactions on click |
| `public/mascots/tanmoy-favicon-frames.webp` | WebP strip | 576×64 | 22 KB | Animated favicon frames |
| `public/guestbook/poster.webp` | WebP | 1064×1479 | 361 KB | Guestbook sign-form poster |
| `public/gallery/*.webp` (12) | WebP | 900×1125 each | 9–579 KB | Gallery art: aurora, bauhaus, circle-packing, flow-field, halftone, interference, moire-rings, mountains, phyllotaxis, ridges, truchet, voronoi |
| `public/marquee/*.svg` (8) | SVG | 360×360 | 1–6 KB | Tech logos (firebase, git, nextjs, node, postgres, react, tailwind, typescript) |
| `public/brand/td-monogram.svg` | SVG | 132×100 | 0.4 KB | TD monogram |
| `public/lanyard/front.svg`, `back.svg` | SVG | 600×900 | <1 KB | 3D contact badge faces (front says "Jamshedpur, India") |
| `public/404.svg` | SVG | 600×260 | 0.3 KB | Not-found illustration |
| `public/mask.svg` | SVG | 100×100 | 0.1 KB | Mask shape |
| `public/projects/gst-billing.webp` | WebP | 1888×907 | 146 KB | GST Invoicing & Billing App card (Paisapravaah sign-in screen) |
| `public/projects/janitorial-platform.webp` | WebP | 1672×941 | 191 KB | Janitorial Service Management Platform card (dashboard and mobile overview) |
| `public/developer/*.png` | PNG | various (up to 3204×3312) | ~11.6 MB total | Coding profiles page: profile cards, LeetCode badges and award letters, GitHub recaps. Served resized as WebP/AVIF by `next/image`; add new files to `src/data/developer.ts` with their pixel size |
| `public/uses/*.webp`, `public/uses/stickers/`, `public/uses/setup.jpg` | WebP, JPEG | stickers trimmed to ≤720px; setup 1600×1200 | ~0.7 MB stickers, 0.23 MB setup | Uses page. Drop a new `Company - Item.webp` in `public/uses/` and run `npm run uses:stickers`: it trims the transparent border into `stickers/` and rewrites `src/data/uses.json`. `Complete Setup.jpg` (3.7 MB original) is kept; the page serves `setup.jpg` |
| `public/uses-software/*.png`, `public/uses-software/stickers/` | PNG originals, WebP stickers | stickers trimmed to ≤400px | 1.9 MB originals, 0.16 MB stickers | Uses page "software I use" sheet. Drop a `Name.png` in `public/uses-software/` and run `npm run uses:stickers`; it writes `stickers/` and `src/data/uses-software.json`. Odd spellings (Vscode, Github, Intellij Idea) are fixed in the script's `SOFTWARE_NAMES` |
| `public/ar/model.glb` | glTF binary (Blender export) | textures ≤1024px, JPEG (PNG only with transparency) | 2.4 MB (the 4K-texture export was 138 MB) | AR View (`/ar`). Keep it under ~5 MB: phones download it before anything shows. 4K textures are the usual cause of huge files; shrink them before replacing the model |
| `content/photos/` → `public/photos/` | originals (git-ignored) → WebP | ≤1200px, quality 80, all metadata stripped | | Photos page. Drop photos in `content/photos/` (optional `name.txt` caption, file-name order), run `npm run photos`. Originals never ship: phone photos often hold GPS location; the script fails if a copy still has EXIF/XMP/IPTC |
| `public/developer/certificates/*.webp` | WebP | ≤1400px, quality 85, metadata stripped | ~0.3 MB total | /developer "Certificates & badges". Made once from screenshots in git-ignored `content/certificates/`; to add one, convert it the same way and add a line to `certificates` in `src/data/developer.ts` with its title as printed |
| `public/nav/{projects,dashboard,blog}.webp` | WebP | 640×400 | ~10–30 KB each | Navbar Work menu thumbnails: real screenshots of those pages (dashboard: its coding-activity card). Re-shoot with the dev server running: `npm run nav:shots` (`scripts/nav-shots.mjs`, Playwright + sharp) |
| `public/blog/<post>/*.webp` | WebP | as published (up to 1127×648) | ~77 KB for the MCP post | Images inside blog posts, written in the post as `![alt](/blog/<post>/file.webp "caption")`. Keep them local: the CSP blocks images from other hosts |
| `src/app/icon.png` | PNG | 192×192 | – | Favicon |
| `src/app/apple-icon.png` | PNG | 180×180 | – | Apple touch icon |
| `characters/tanmoy/*.png` | PNG | – | – | Source sprite sheets for the mascot (not served) |

## Remote media
- Avatar: `https://github.com/Tan12d.png`
- Album art from the Cover Art Archive, map tiles from OpenStreetMap.

## Fonts
Loaded with `next/font/google` in `app/layout.tsx` (self-hosted at build): Geist, Geist Mono, Syne (700, 800), Instrument Serif (400, normal + italic).

## Adding media
- Resize to at most 2× the displayed size; convert with FFmpeg (e.g. `ffmpeg -i in.gif -vf scale=264:-1 -loop 0 -c:v libwebp_anim -quality 82 out.webp`).
- Give decorative images `alt=""` and `aria-hidden`; meaningful ones a real `alt`.
