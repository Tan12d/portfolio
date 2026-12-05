# Performance

The site is visually heavy (WebGL, canvas, GSAP), so performance comes from loading and running things only when needed.

## Techniques in use
- **Lazy loading:** 3D and WebGL parts load with `next/dynamic` (`ssr: false`) or `MountWhenVisible`, so they don't block the first paint.
- **Pause when not visible:** animation loops stop off-screen (IntersectionObserver) and in hidden tabs (`document.hidden`): chat pet, gesture lab, glass keyboard, WebGL text, sliders, activity terrain.
- **Images:** WebP for photos and sprites, sized to about 2× display size; SVG for logos.
- **Fonts:** `next/font` self-hosts Google fonts with `display: swap`.
- **Server caching:** WakaTime 1 h, weather 15 min, now-playing 15 s; visits use cheap atomic increments.
- **Small client work:** the carbon meter loads CO2.js only after the page is idle (or after 3 s).
- **Skeletons:** every route has a `loading.tsx`, so navigation feels instant.

## Measuring
- **Bundle size:** `npm run analyze` opens Next.js's built-in Turbopack bundle analyzer (an interactive page per route; no extra package, no build output). Stop `npm run dev` first. Use it before adding a heavy library (command palette, PDF, charts) and load such libraries with `next/dynamic` on the page that needs them.
- **Carbon meter** in the footer shows bytes downloaded and an A+–F rating per visit (dev builds are heavier than production).
- **Lighthouse / PageSpeed Insights** on the live site for Core Web Vitals (LCP, INP, CLS). _No baseline recorded yet: add scores here after the next deploy._

## Watch-outs
- Don't add always-running `requestAnimationFrame` loops; gate them on visibility.
- Pages with constant WebGL never go "idle"; give `requestIdleCallback` a `timeout`.
- Big new dependencies: check if an existing package covers the need ([PACKAGES.md](PACKAGES.md)).
- The home page is the heaviest page (3D model, mascot sprites).
