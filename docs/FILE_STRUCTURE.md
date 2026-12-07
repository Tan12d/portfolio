# File Structure

Generated from the project folder (skipping `node_modules/`, `.next/`, `.git/`, `.claude/`, lock files and env files). Regenerate it after adding or moving files.

## Where things go
| Folder | Holds |
|---|---|
| `src/app/` | Routes (one folder per page), `api/` server routes, `layout.tsx`, `globals.css`, `sitemap.ts`, `robots.ts`, `manifest.ts`, `feed.xml/`, `llms.txt/`, `llms-full.txt/`, `og/`, icons |
| `src/config/` | `person.ts` (identity, bio, FAQ) and `seo.ts` (route registry, crawler policy) |
| `src/lib/seo/`, `src/lib/content/` | Metadata, JSON-LD and URL helpers; placeholder filters and llms.txt builders |
| `src/components/seo/` | `JsonLd`, `Breadcrumbs` |
| `src/components/` | Site components; `ui/` registry components (Aceternity, Magic UI…), `kokonutui/`, `originkit/`, `smoothui/`, `glassyui/`, feature folders (`guestbook/`, `dashboard/`, `traffic/`, `gesture/`, `games/`, `footer/`, `skeleton/`, `cards/`, `pages/`) |
| `src/blocks/` | Larger ready-made page blocks |
| `src/data/` | Site content: owner info, socials, nav, projects, tech, gallery |
| `src/lib/` | Helpers: blog loader, `rate-limit`, sound engine, QR, theme colours, `cn` |
| `scripts/` | Node scripts run by hand, e.g. `check-links.mjs` (`npm run check:links`) |
| `.github/` | CI workflow (type check + build), Dependabot, PR template |
| `src/types/` | Type declarations for packages without types |
| `content/blog/` | Blog posts in Markdown |
| `public/` | Images, sprites, SVGs (see [MEDIA.md](MEDIA.md)) |
| `characters/` | Source art for the mascot (not served) |
| `docs/` | Project documentation |

## Tree
```
portfolio/
├── .github/
│   ├── workflows/
│   │   └── ci.yml
│   ├── dependabot.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── characters/
│   ├── old-icon/
│   │   └── icon.svg
│   └── tanmoy/
│       ├── directions.png
│       ├── PROMPTS.md
│       └── reactions.png
├── content/
│   └── blog/
│       └── building-my-portfolio.md
├── docs/
│   ├── ACCESSIBILITY.md
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── BACKUP_RECOVERY.md
│   ├── CHANGELOG.md
│   ├── CODE_STYLE.md
│   ├── CONTRIBUTING.md
│   ├── DATABASE.md
│   ├── DEPLOYMENT.md
│   ├── DESIGN_STYLES.md
│   ├── DESIGN_SYSTEM.md
│   ├── ENVIRONMENT.md
│   ├── FEATURES.md
│   ├── FILE_STRUCTURE.md
│   ├── INSTALLATION.md
│   ├── LICENSE.md
│   ├── MEDIA.md
│   ├── PACKAGES.md
│   ├── PERFORMANCE.md
│   ├── PRD.md
│   ├── README.md
│   ├── RESPONSIVENESS.md
│   ├── ROUTES.md
│   ├── SECURITY.md
│   ├── SEO.md
│   ├── SOFTWARES.md
│   ├── TESTING.md
│   ├── TROUBLESHOOTING.md
│   └── USER_GUIDE.md
├── public/
│   ├── .well-known/
│   │   └── security.txt
│   ├── brand/
│   │   └── td-monogram.svg
│   ├── developer/
│   │   ├── 100_days_2025.png
│   │   ├── 100_days.png
│   │   ├── 200_days.png
│   │   ├── 2024-lg.png
│   │   ├── 365_days.png
│   │   ├── 50_days.png
│   │   ├── dev_card_2.png
│   │   ├── devCard.png
│   │   ├── git-wrapped-Tan12d.png
│   │   ├── Github_contributions.png
│   │   ├── github-wrapped.png
│   │   ├── github-wrapped1.png
│   │   ├── Introduction_to_Pandas_Badge.png
│   │   ├── Leetcode_2024.png
│   │   ├── Leetcode_365_days.png
│   │   ├── Leetcode_50_days.png
│   │   ├── Leetcode_500_days.png
│   │   ├── profileCard.png
│   │   └── Top_SQL_50.png
│   ├── gallery/
│   │   ├── aurora.webp
│   │   ├── bauhaus.webp
│   │   ├── circle-packing.webp
│   │   ├── flow-field.webp
│   │   ├── halftone.webp
│   │   ├── interference.webp
│   │   ├── moire-rings.webp
│   │   ├── mountains.webp
│   │   ├── phyllotaxis.webp
│   │   ├── ridges.webp
│   │   ├── truchet.webp
│   │   └── voronoi.webp
│   ├── guestbook/
│   │   └── poster.webp
│   ├── intro/
│   │   └── tanmoy.webp
│   ├── lanyard/
│   │   ├── back.svg
│   │   └── front.svg
│   ├── marquee/
│   │   ├── firebase.svg
│   │   ├── git.svg
│   │   ├── nextjs.svg
│   │   ├── node.svg
│   │   ├── postgres.svg
│   │   ├── react.svg
│   │   ├── tailwind.svg
│   │   └── typescript.svg
│   ├── mascots/
│   │   ├── tanmoy-directions.webp
│   │   ├── tanmoy-favicon-frames.webp
│   │   └── tanmoy-reactions.webp
│   ├── projects/
│   │   ├── gst-invoicing.webp
│   │   ├── heart-disease-dashboard.webp
│   │   ├── portfolio.webp
│   │   ├── repo-heart-disease.webp
│   │   └── repo-portfolio.webp
│   ├── 404.svg
│   ├── humans.txt
│   ├── mask.svg
│   ├── resume.pdf
│   └── sw.js
├── scripts/
│   ├── dev.mjs                  # `npm run dev` launcher: env check, QR, open, notify, webhook
│   └── check-links.mjs
├── src/
│   ├── app/
│   │   ├── (home)/              # route group (URL stays /): the home page and its ASCII skeleton
│   │   │   ├── loading.tsx       # re-exports components/skeleton/HomeSkeleton (ascii-reveal)
│   │   │   └── page.tsx
│   │   ├── about/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   ├── chat/
│   │   │   │   └── route.ts
│   │   │   ├── client-error/
│   │   │   │   └── route.ts
│   │   │   ├── codolio/
│   │   │   │   └── route.ts
│   │   │   ├── contact/
│   │   │   │   └── route.ts
│   │   │   ├── guestbook/
│   │   │   │   └── route.ts
│   │   │   ├── now-playing/
│   │   │   │   └── route.ts
│   │   │   ├── resume/
│   │   │   │   └── route.ts
│   │   │   ├── visits/
│   │   │   │   └── route.ts
│   │   │   ├── wakatime/
│   │   │   │   └── route.ts
│   │   │   └── weather/
│   │   │       └── route.ts
│   │   ├── blog/
│   │   │   ├── [slug]/
│   │   │   │   ├── loading.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── developer/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── explore/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── feed.xml/
│   │   │   └── route.ts
│   │   ├── gallery/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── games/
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── gestures/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── graph/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── guestbook/
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── llms-full.txt/
│   │   │   └── route.ts
│   │   ├── llms.txt/
│   │   │   └── route.ts
│   │   ├── offline/
│   │   │   └── page.tsx
│   │   ├── og/
│   │   │   └── route.tsx
│   │   ├── privacy/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── quotes/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── terminal/
│   │   │   ├── layout.tsx
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── terms/
│   │   │   ├── loading.tsx
│   │   │   └── page.tsx
│   │   ├── apple-icon.png
│   │   ├── error.tsx
│   │   ├── global-error.tsx
│   │   ├── globals.css
│   │   ├── icon.png
│   │   ├── layout.tsx
│   │   ├── loading.tsx
│   │   ├── manifest.ts
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── blocks/
│   │   └── interface-crafts-cards.tsx
│   ├── components/
│   │   ├── cards/
│   │   │   ├── AuthorCard.tsx
│   │   │   ├── HoverRevealCard.tsx
│   │   │   └── ToolsCard.tsx
│   │   ├── dashboard/
│   │   │   ├── CodolioStats.tsx
│   │   │   └── WakaStats.tsx
│   │   ├── footer/
│   │   │   ├── Doodles.tsx
│   │   │   └── WordmarkFooter.tsx
│   │   ├── games/
│   │   │   ├── RpsDuel.tsx
│   │   │   └── TypeRacer.tsx
│   │   ├── gesture/
│   │   │   └── GestureLab.tsx
│   │   ├── glassyui/
│   │   │   ├── glass-phone-duo.tsx
│   │   │   ├── lib/phone-duo-renderer.ts
│   │   │   └── styles/phone-duo.css
│   │   ├── guestbook/
│   │   │   └── LetterPile.tsx
│   │   ├── kokonutui/
│   │   │   └── activity-terrain.tsx
│   │   ├── originkit/
│   │   │   └── SingleGlassKeyboard.tsx
│   │   ├── pages/
│   │   │   ├── AboutView.tsx
│   │   │   ├── ContactView.tsx
│   │   │   ├── HomeView.tsx
│   │   │   ├── ProjectsView.tsx
│   │   │   └── UsesView.tsx
│   │   ├── seo/
│   │   │   ├── Breadcrumbs.tsx
│   │   │   └── JsonLd.tsx
│   │   ├── skeleton/
│   │   │   ├── HomeSkeleton.tsx
│   │   │   └── Skeleton.tsx
│   │   ├── smoothui/
│   │   │   ├── arcade-pixel/index.tsx
│   │   │   └── ransom-note/index.tsx
│   │   ├── traffic/
│   │   │   └── StackedBars.tsx
│   │   ├── ui/
│   │   │   ├── 3d-globe.tsx
│   │   │   ├── animated-modal.tsx
│   │   │   ├── animated-testimonials.tsx
│   │   │   ├── pour-toggle.tsx
│   │   │   ├── ascii-art.tsx
│   │   │   ├── circular-gallery.tsx
│   │   │   ├── cover.tsx
│   │   │   ├── cylinder-carousel.tsx
│   │   │   ├── direction-aware-hover.tsx
│   │   │   ├── dock.tsx
│   │   │   ├── following-pointer.tsx
│   │   │   ├── hero-parallax.tsx
│   │   │   ├── highlighter.tsx
│   │   │   ├── image-reveal-list.tsx
│   │   │   ├── interactive-hover-button.tsx
│   │   │   ├── link-preview.tsx
│   │   │   ├── magnetic-spotlight-marquee.tsx
│   │   │   ├── navbar-menu.tsx
│   │   │   ├── perspective-grid.tsx
│   │   │   ├── pixel-image.tsx
│   │   │   ├── pixelated-image-trail.tsx
│   │   │   ├── scroll-based-velocity.tsx
│   │   │   ├── scroll-dissolve-reveal.tsx
│   │   │   ├── smooth-cursor.tsx
│   │   │   ├── solar-system.tsx
│   │   │   ├── sparkles.tsx
│   │   │   ├── staggered-grid.tsx
│   │   │   ├── svg-mask-effect.tsx
│   │   │   ├── terminal.tsx
│   │   │   ├── text-flipping-board.tsx
│   │   │   ├── wobble-card.tsx
│   │   │   └── youtube-embed.tsx
│   │   ├── AboutExtras.tsx
│   │   ├── AboutProfile.tsx
│   │   ├── AccentHighlighter.tsx
│   │   ├── AsciiTorus.tsx
│   │   ├── BentoTile.tsx
│   │   ├── BloomQR.tsx
│   │   ├── BloomSection.tsx
│   │   ├── BootLoader.tsx
│   │   ├── CarbonMeter.tsx
│   │   ├── Chatbot.tsx
│   │   ├── CassetteDeck.tsx          # Home "Press play": cassette recorder photo that plays the owner's tape
│   │   ├── ChatPet.tsx
│   │   ├── ContactBadge.tsx
│   │   ├── CoverText.tsx
│   │   ├── DepthText.tsx
│   │   ├── EchoText.tsx
│   │   ├── ExploreMenu.tsx
│   │   ├── FancyHeadings.tsx
│   │   ├── FaviconAnimator.tsx
│   │   ├── FlowingMenu.tsx
│   │   ├── FluidGlass.tsx
│   │   ├── FooterCard.tsx
│   │   ├── GalleryContent.tsx
│   │   ├── GradualBlur.tsx
│   │   ├── HeroMascot.tsx
│   │   ├── HeroModel.tsx
│   │   ├── Icons.tsx
│   │   ├── Lanyard.tsx
│   │   ├── LiquidLogo.tsx
│   │   ├── LiquidPill.tsx
│   │   ├── LocationMap.tsx
│   │   ├── MorphSlider.tsx
│   │   ├── MountWhenVisible.tsx
│   │   ├── Navbar.tsx
│   │   ├── NotFoundArt.tsx
│   │   ├── NowPlaying.tsx
│   │   ├── OfflinePages.tsx
│   │   ├── PageHeader.tsx
│   │   ├── PixelTrail.tsx
│   │   ├── ProfileCard.tsx
│   │   ├── Providers.tsx
│   │   ├── QuoteWall.tsx
│   │   ├── RevealObserver.tsx
│   │   ├── RippleDistortion.tsx
│   │   ├── ScrollExpand.tsx
│   │   ├── ScreenNotice.tsx        # one-time "best on a laptop or PC" card for phones and tablets
│   │   ├── ServiceWorker.tsx
│   │   ├── SiteBackground.tsx
│   │   ├── SiteCursor.tsx
│   │   ├── SiteDock.tsx
│   │   ├── SiteFooter.tsx
│   │   ├── SiteGraph.tsx
│   │   ├── SiteSearch.tsx
│   │   ├── SmoothScroll.tsx
│   │   ├── SocialClay.tsx
│   │   ├── SoundToggles.tsx
│   │   ├── SquishyCursor.tsx
│   │   ├── TaglineReveal.tsx
│   │   ├── TechOrbit.tsx
│   │   ├── TextLoop.tsx
│   │   ├── TextRibbon.tsx
│   │   ├── VisitTracker.tsx
│   │   ├── WarpText.tsx
│   │   └── YearPicker.tsx
│   ├── config/
│   │   ├── analytics.ts
│   │   ├── person.ts
│   │   └── seo.ts
│   ├── data/
│   │   ├── developer.ts
│   │   ├── gallery.ts
│   │   └── site.ts
│   ├── lib/
│   │   ├── content/
│   │   │   ├── llms.ts
│   │   │   └── public.ts
│   │   ├── seo/
│   │   │   ├── metadata.ts
│   │   │   ├── structured-data.ts
│   │   │   └── url.ts
│   │   ├── blog.ts
│   │   ├── codolio.ts
│   │   ├── qr.ts
│   │   ├── rate-limit.ts
│   │   ├── report-error.ts
│   │   ├── resume.ts
│   │   ├── slack.ts
│   │   ├── sound.ts
│   │   ├── theme-colors.ts
│   │   ├── use-metal-still.ts
│   │   └── utils.ts
│   ├── types/
│   │   └── tgwf-co2.d.ts
│   └── instrumentation.ts
├── tests/
│   └── e2e/
│       ├── a11y.spec.ts
│       ├── codolio.spec.ts
│       ├── offline.spec.ts
│       ├── shortcuts.spec.ts
│       └── slack.spec.ts
├── .editorconfig
├── .dockerignore          # keeps .env files and node_modules out of the Docker build
├── .gitattributes
├── .gitignore
├── .nvmrc
├── AGENTS.md
├── CLAUDE.md
├── components.json
├── compose.yaml           # docker compose up --build (runs the Dockerfile image)
├── Dockerfile             # self-hosting image (Next.js standalone); Vercel ignores it
├── eslint.config.mjs
├── LICENSE
├── lint-staged.config.mjs # pre-commit checks run by Husky (.husky/pre-commit)
├── next.config.ts
├── package.json
├── playwright.config.ts
├── Portfolio-Documentation.pdf
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```
