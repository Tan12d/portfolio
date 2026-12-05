# Packages

Installed versions (from `node_modules`) and where each is used. "Files" counts the source files that import it. Before adding a package, check whether one below already does the job.

## Dependencies
| Package | Version | Purpose | Used in (examples) | Files |
|---|---|---|---|---|
| next | 16.4.6 | Framework (App Router, API routes) | pages, layout | 38 |
| react / react-dom | 19.3.1 | UI library | everywhere | 91 / 1 |
| tailwind-merge, clsx | 3.7.0, 2.1.1 | `cn()` class merging | `lib/utils.ts` | 1 |
| class-variance-authority | 0.7.1 | Variant classes | `ui/dock.tsx` | 1 |
| motion | 14.14.0 | Animations (`motion/react`) | LetterPile, StackedBars, cards… | 23 |
| gsap, @gsap/react | 3.15.1, 2.1.2 | Timeline animations | BootLoader, MorphSlider, TextLoop, circular-gallery | 6 / 1 |
| three | 0.180.0 | 3D / WebGL | BloomQR, ChatPet, GestureLab, Lanyard | 6 |
| @react-three/fiber, @react-three/drei | 9.8.2, 10.7.9 | React for three.js | `ui/3d-globe`, `ui/scroll-dissolve-reveal` | 2 |
| ogl | 1.0.11 | Light WebGL | MorphSlider, RippleDistortion, WarpText | 3 |
| @paper-design/shaders-react | 0.0.82 | Liquid-metal shader | LiquidLogo, LiquidPill | 2 |
| @tsparticles/engine, react, slim | 3.9.1, 3.0.0, 3.9.1 | Sparkles | `ui/sparkles` | 1 |
| @mediapipe/tasks-vision | 1.2.2 | Hand tracking | GestureLab | 1 |
| leaflet | 1.9.4 | Map | LocationMap | 1 |
| lenis | 1.3.27 | Smooth scroll | SmoothScroll | 1 |
| next-themes | 0.4.6 | Dark/light theme | Providers, SiteDock, LiquidPill… | 5 |
| sileo | 0.1.6 | Toasts | Providers, contact page | 2 |
| @tgwf/co2 | 0.19.0 | Carbon estimate | CarbonMeter | 1 |
| page-mascot | 0.1.0 | Cursor-watching mascot | HeroMascot | 1 |
| qrcode-generator | 2.0.4 | QR matrix | `lib/qr.ts` | 1 |
| rough-notation | 0.5.1 | Hand-drawn highlights | `ui/highlighter` | 1 |
| @radix-ui/react-hover-card, qss | 1.2.1, 3.0.0 | Link previews | `ui/link-preview` | 1 |
| imagesloaded | 5.0.0 | Image load events | `ui/staggered-grid` | 1 |
| lucide-react | 1.72.0 | Icons | FooterCard, SiteDock, BentoTile… | 9 |
| @hugeicons/react, core-free-icons | 1.1.10, 4.4.0 | Icons (brand icons) | SocialClay, ProfileCard, FlowingMenu | 3 |
| @tabler/icons-react | 3.51.0 | Icons | `ui/animated-testimonials` | 1 |
| react-icons | 5.7.0 | Icons | `ui/staggered-grid` | 1 |

## Dev dependencies
| Package | Version | Purpose |
|---|---|---|
| @typescript/native (alias of `typescript@7`) | 7.0.2 | Type checking: provides `tsc` (`npm run typecheck`) |
| typescript (alias of `@typescript/typescript6`) | 6.0.2 | The TypeScript 6 API for tools that `require("typescript")`: typescript-eslint, the editor. TS 7 has no API yet; this is Microsoft's documented side-by-side setup. Drop the alias once typescript-eslint supports TS 7 |
| eslint, eslint-config-next | 9.39.5, 16.4.6 | `npm run lint`: Next's rules plus the full jsx-a11y recommended set (`eslint.config.mjs`) |
| @playwright/test, @axe-core/playwright | 1.65.1, 4.14.0 | `npm run test:e2e`: axe WCAG checks and keyboard tests in `tests/e2e/`; uses the installed Chrome locally |
| tailwindcss, @tailwindcss/postcss | 4.3.5 | Styling (v4, PostCSS plugin) |
| @tailwindcss/typography | 0.5.20 | `prose` styles for blog posts |
| @types/node, react, react-dom, three, leaflet, imagesloaded | 26.6.6, 19.3.0, 19.3.0, 0.186.0, 1.9.22, 4.1.7 | Type definitions |
| jsqr | 1.4.0 | QR decoding (used to check that the Bloom QR scans) |

## Notes
- Four icon libraries overlap. Prefer **lucide-react** or **Hugeicons** for new icons; the others come with registry components.
- Updating: `npm outdated`, then update one package at a time and re-check the pages that use it.
