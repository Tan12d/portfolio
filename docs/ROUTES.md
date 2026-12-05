# Routes

All pages are public; there are no logins. Every page folder has a `loading.tsx` skeleton.

## Pages
| Path | Page | Purpose | Main components |
|---|---|---|---|
| `/` | Home | First impression, selected work | TaglineReveal, HeroModel, HeroMascot, TechOrbit, TextRibbon, ExploreMenu, CoverText, ui/animated-testimonials, ui/scroll-based-velocity |
| `/about` | About | Who Tanmoy is | AboutProfile, AboutExtras (3D globe), ui/timeline, ui/magnetic-spotlight-marquee, MountWhenVisible |
| `/projects` | Projects | Work samples | Spotlight (`pj-*` exhibit cards), ui/link-preview, cards/HoverRevealCard |
| `/gallery` | Gallery | Generative art | GalleryContent |
| `/blog` | Blog | Post list | FancyHeadings, cards/AuthorCard, ui/following-pointer |
| `/blog/[slug]` | Blog post | One post from `content/blog/<slug>.md` | (renders Markdown via `lib/blog.ts`) |
| `/dashboard` | Dashboard | Live stats | ui/text-flipping-board, dashboard/WakaStats, traffic/StackedBars, kokonutui/activity-terrain, YearPicker |
| `/developer` | Coding profiles | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio and GitHub links with live solved counts; profile cards, LeetCode badges and award letters, GitHub recaps (images in `public/developer/`, data in `src/data/developer.ts`) | PageHeader, next/image |
| `/uses` | Uses | The desk setup photo and a sheet of peelable stickers, one per item, each with a handwritten company + item label. Stickers come from `public/uses/*.webp` (named `Company - Item.webp`) via `npm run uses:stickers`. Then a "software I use" sheet on a dotted board from `public/uses-software/*.png` (named `Name.png`) | PageHeader, next/image, UsesBoard, React Bits Sticker Peel |
| `/games` | Games | Small games | FancyHeadings |
| `/gestures` | Gesture Lab | Webcam hand tracking | gesture/GestureLab |
| `/ar` | AR View | A 3D model to spin on any screen and place in your room on a phone (WebXR / Scene Viewer on Android, Quick Look on iPhone). Desktop shows a QR code to the live `/ar` page. Model: `public/ar/model.glb` | ArViewer (`@google/model-viewer`) |
| `/photos` | Photos | Personal photo album you flip like a book (react-pageflip): drag a corner, click, buttons or arrow keys. Photos from `src/data/photos.json`, built by `npm run photos` | PhotoBook |
| `/manifest` | Manifest | A public record of goals, dreams, values and wishlist: an overall progress card (done / total, %), then cards (Bucket List, Wishlist, Learning, Values) each with a count, a bar and a checklist; done items get a green tick and a strike-through. Edit `src/data/manifest.ts` | |
| `/terminal` | Terminal | Interactive shell | ui/terminal (boot animation) + the shell in the page |
| `/guestbook` | Guestbook | Sign and read messages | ui/animated-modal, guestbook/LetterPile |
| `/quotes` | Quotes | Programming quotes: quote of the day on a stage, plus a numbered index | PageHeader, QuoteWall |
| `/contact` | Contact | Get in touch | ContactBadge, LocationMap, SocialClay, BloomSection |
| `/explore` | Explore | Every page in a bento grid | BentoTile |
| `/privacy` | Privacy | Data and privacy notes | PageHeader |
| `/terms` | Terms | House rules for the guestbook, contact form, chatbot and content | PageHeader |
| `/offline` | Offline | Shown by the service worker for pages not saved yet; lists the saved ones. `noindex`, not in the sitemap | OfflinePages |
| `/graph` | Site Graph | Every page as a clickable force-directed constellation | PageHeader, SiteGraph |
| `/[lang]`, `/[lang]/about`, `/[lang]/projects`, `/[lang]/contact`, `/[lang]/uses` | Translated pages | The five pages above in Hindi (`hi`), Bengali (`bn`), French (`fr`), Chinese (`zh`), German (`de`), Russian (`ru`) and Japanese (`ja`). Any other first segment is a 404. See "Languages" below | `app/[lang]/layout.tsx` (sets the page language), the same views as English from `components/pages/*View.tsx` |
| any unknown path | 404 | Not-found page | `app/not-found.tsx` |

Shared shell (every page, from `app/layout.tsx`): BootLoader, Navbar, SiteDock, SiteSearch, Chatbot, SiteCursor, FaviconAnimator, FooterCard, SiteFooter.

## Generated files
| Path | Source |
|---|---|
| `/sitemap.xml` | `app/sitemap.ts` |
| `/robots.txt` | `app/robots.ts` |
| `/manifest.webmanifest` | `app/manifest.ts` |
| `/feed.xml` | `app/feed.xml/route.ts` (RSS 2.0, full post text) |
| `/llms.txt` | `app/llms.txt/route.ts` (short site map for LLM tools) |
| `/llms-full.txt` | `app/llms-full.txt/route.ts` (full curated content) |
| `/og` | `app/og/route.tsx` (1200×630 social image, `?title=&kicker=`) |

Titles, descriptions and sitemap priorities for every page live in `src/config/seo.ts` (see [SEO.md](SEO.md)). Permanent redirects: `/home`, `/index` → `/`; `/work` → `/projects`; `/posts/:slug` → `/blog/:slug`; `/rss`, `/rss.xml`, `/feed` → `/feed.xml`.
| `/icon.png`, `/apple-icon.png` | `app/icon.png` (192×192), `app/apple-icon.png` (180×180) |

## Languages
English is at the normal URLs. Home, About, Projects, Contact and Uses also exist in 7 languages under a prefix (`/hi/about`, `/ja/projects`); every other page is English only.
- **Config:** `src/i18n/config.ts` (locales, names, `TRANSLATED` paths, `localize()` for links).
- **Text:** `src/i18n/ui.ts` holds interface text for client components (navbar, dock, footer, search, small widgets), all languages in one file. `src/i18n/pages/<lang>.ts` holds page text, server side; `en.ts` defines the shape and reads its English from `config/person.ts`, `data/site.ts` and `config/seo.ts`, so those stay the single source. The other languages are hand-maintained: when English copy, a project or the FAQ changes, update all 7.
- **Completeness check:** `npm run build` first runs `npm run check:i18n` (`scripts/check-translations.mjs`, the `prebuild` script), which compares every language with English and fails the build on a missing or stale key, an empty string, a list of a different length, 4+ words left in English, or a TODO marker, listing each one in the terminal. It covers what TypeScript can't: the project texts (keyed by project title, so a new project in `data/site.ts` needs text in all 7) and optional fields. Intentional exceptions live in `ALLOW_ENGLISH` and `MAY_BE_EMPTY` at the top of the script.
- **Views:** each translated page's markup lives in `components/pages/*View.tsx`, used by both `app/<page>/page.tsx` (English) and `app/[lang]/<page>/page.tsx`.
- **Links:** client components use `useUi()` (`src/i18n/useUi.ts`), which reads the language from the URL; links to translated pages keep the language, links to other pages go to English.
- **Picker:** the navbar language picker switches to the same page in the new language, or to that language's home page when the current page has no translation.
- **SEO:** every translated page has its own canonical, and all versions list each other with hreflang (English is `x-default`). Translated pages reuse the English social image (the image route's font has no Indic or CJK glyphs) and carry no JSON-LD. The sitemap lists them.
- **Limit:** the server HTML always says `<html lang="en">`; translated content is wrapped in an element with the right `lang`, and the `<html>` tag is corrected in the browser.

## API routes
See [API.md](API.md): `/api/chat`, `/api/contact`, `/api/guestbook`, `/api/visits`, `/api/wakatime`, `/api/weather`, `/api/now-playing`.

## URL options
- `?boot=on` replays the first-visit intro; `?boot=off` skips it.
