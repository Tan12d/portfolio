# Features

Each feature: what it does, how it works, where it lives. Optional features switch off cleanly when their keys are missing.

## Site-wide
| Feature | What it does | Implementation |
|---|---|---|
| First-visit intro | Glass "start" key, then a photo loader that zooms into the site; once per session | `components/BootLoader.tsx`, `originkit/SingleGlassKeyboard.tsx`; head script sets `html.booting/booted`; `?boot=on/off` |
| Liquid-metal navbar | Metallic TD monogram and pill nav | `Navbar.tsx`, `LiquidLogo.tsx`, `LiquidPill.tsx` (Paper Shaders) |
| Dock | Bottom app dock with page icons, sound/music and theme toggles | `SiteDock.tsx`, `ui/dock.tsx` |
| Search (Ctrl K) | Jump to any page or blog post | `SiteSearch.tsx` |
| Languages | Home, About, Projects, Contact and Uses in 7 more languages (Hindi, Bengali, French, Chinese, German, Russian, Japanese) at `/hi`, `/bn` and so on, with a picker in the navbar | `src/i18n/`, `app/[lang]/`, `components/pages/*View.tsx`, `LanguagePicker.tsx`; see [ROUTES.md](ROUTES.md#languages) |
| Resume download | A "Resume" download button in the home hero, "Download my resume (PDF)" on About and "Resume (PDF)" in the footer; hidden until `public/resume.pdf` exists | `src/lib/resume.ts` |
| Coding profiles page | `/developer`: platform links with live solved counts (Codolio, 6 h cache), and galleries of profile cards, LeetCode badges and award letters, and GitHub recaps; each image opens full size | `app/developer`, `data/developer.ts` |
| Uses page | `/uses`: setup photo plus WebGL peelable stickers (React Bits Sticker Peel) of every laptop item with cursive labels; draggable, peel on hover. Each sticker mounts only near the screen (one WebGL2 context each; browsers keep ~16). Below it, "The software I use": the same smaller stickers of software logos on the dotted board | `app/uses`, `components/UsesBoard.tsx`, `components/ui/sticker-peel.tsx`, `data/uses.json`, `data/uses-software.json`, `scripts/uses-stickers.mjs` |
| Offline access | After one online visit the site works offline: pages you opened load from a cache, unvisited pages show `/offline` with a list of saved pages. Production builds only | `public/sw.js`, `ServiceWorker.tsx`, `app/offline` |
| Page shortcuts | Press G, then H home, A about, P projects, B blog, G gallery, D dashboard, T terminal, E explore, C contact. Shown as key caps in the palette; off switch in the palette ("Turn off page shortcuts") | `SiteSearch.tsx` |
| Page transitions | Old page blurs out, new one wipes up with a lime edge | React `<ViewTransition name="page">` in `layout.tsx`; CSS `page-in/out` |
| Squishy cursor | Jelly cursor with context labels (`data-cursor`) | `SiteCursor.tsx` |
| Voice commands | Dock mic button (off by default). Say a page name ("go to projects"), "search ...", "scroll down", "dark mode", "open chat", "help" or "stop listening". English only; hidden without browser speech recognition. First visit shows a one-time commands card; "help" or the palette's "Voice commands" reopens it | `VoiceCommands.tsx` (annyang, Web Speech API) |
| Best-on-desktop notice | Phones and tablets (width < 1024 px or a touch pointer) see a one-time card 1.2 s after the intro: "Made for a laptop or PC.", with "Got it" and "Copy link for later". Remembered in localStorage (`td-screen-notice`); the voice commands card waits for it | `ScreenNotice.tsx`, `ui.ts` (`screen`) |
| Sound and music | Synthesised UI sounds and music (on by default, toggle in dock) | `lib/sound.ts` (Web Audio) |
| Smooth scroll | Lenis smooth scrolling | `SmoothScroll.tsx` (`window.__lenis`) |
| Reveal on scroll | `.reveal` elements fade and rise in | `RevealObserver.tsx` (Web Animations) |
| Animated favicon | Mascot face reacts (sleepy when the tab is hidden) | `FaviconAnimator.tsx` |
| Chatbot + chat pet | AI answers about Tanmoy; a 3D pet opens the chat | `Chatbot.tsx`, `ChatPet.tsx`, `/api/chat` (Groq) |
| Toasts | Notifications | `sileo` in `Providers.tsx` |
| Visit counter | Anonymous daily visits by source | `VisitTracker.tsx`, `/api/visits` |
| Accent picker | Visitors switch the accent colour | `Providers.tsx` (`ACCENTS`) |

## Footer
| Feature | Implementation |
|---|---|
| Now playing (via ListenBrainz; static "On repeat" fallback) | `NowPlaying.tsx`, `/api/now-playing`, `src/data/songs.ts` |
| Keycap social links with RGB underglow | `SocialClay.tsx` (`kc-*` styles) |
| Live carbon footprint (A+ to F) | `CarbonMeter.tsx` (CO2.js, in-browser) |
| Jamshedpur clock and weather | `FooterCard.tsx`, `/api/weather` (Open-Meteo) |

## Pages
| Page | Highlights |
|---|---|
| Home | Hero mascot that watches the cursor; ASCII torus; crossed tech tapes; selected work; "Press play" cassette recorder that plays the owner's tape (`CassetteDeck.tsx`); testimonials |
| About | Profile card, magnetic spotlight marquee, timeline, 3D globe pinned on Jamshedpur |
| Projects | Numbered exhibit cards: tilted 3D browser-window screenshots, cursor spotlight, neon rim, role and challenge, live and source links |
| Gallery | Generative art images |
| Blog | Markdown posts from `content/blog` |
| Dashboard | Flip board; WakaTime card (stats, daily bars, languages); Codolio problem-solving card (solved, difficulty split, platforms, streak); website-visit stacked bars; GitHub activity terrain with year picker |
| Games | Small browser games |
| Gesture Lab | Hand tracking with the webcam (MediaPipe, in-browser) to move and rotate 3D objects |
| AR View | `/ar`: Google model-viewer shows `public/ar/model.glb` (orbit, zoom, auto-spin unless reduced motion). On phones a "View in your space" button opens AR: WebXR or Scene Viewer on Android, Quick Look on iOS (USDZ built on the fly). Desktop gets a QR code to the live page. AR needs https; the library loads only on this page | `app/ar`, `components/ArViewer.tsx`, `public/ar/model.glb` |
| Terminal | Neo-brutalist shell with commands (help, about, skills, projects, goto, date, clear) and quick-command chips |
| Guestbook | Poster-style sign form; messages as a pile of airmail envelopes that open with a seal crack, flip and confetti |
| Quotes | Quotes |
| Contact | Desi-maximalist form (Resend email), 3D lanyard badge, keycap socials, Jamshedpur map, Bloom QR code |
| Explore | All pages in a bento grid |
| Privacy | What the site collects |
