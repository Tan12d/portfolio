<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Français](README.fr.md) · **Deutsch** · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

**Die schnelle, verspielte und datenschutzfreundliche persönliche Website eines Full-Stack-Entwicklers und Creative Coders aus Jamshedpur, Indien.**

[**Live-Website**](https://tanmoydas.runs-on.dev) · [Dokumentation](docs/README.md) · [Changelog](docs/CHANGELOG.md) · [Problem melden](docs/CONTRIBUTING.md)

Sag Hallo aus deinem Terminal: `npx tanmoy-das`

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-R3F-000000?logo=threedotjs&logoColor=white)
![Hosted on Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?logo=vercel&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-ccff00)
<!-- Lighthouse scores for the live home page (Nov 2026). Refresh: run the PageSpeed link, update the numbers. Performance isn't shown until measured on PageSpeed (local runs vary too much). -->
[![Lighthouse Accessibility 100](https://img.shields.io/badge/Lighthouse_Accessibility-100-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)
[![Lighthouse Best Practices 96](https://img.shields.io/badge/Lighthouse_Best_Practices-96-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)
[![Lighthouse SEO 100](https://img.shields.io/badge/Lighthouse_SEO-100-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)

<img src="docs/assets/preview.webp" alt="Startseite des Portfolios im Dark Mode: eine Navigationsleiste aus flüssigem Metall, die Überschrift „I build fast, focused web apps from first idea to production“, ein gezeichneter Avatar, ein Resume-Button und ein Terminalfenster mit einem rotierenden ASCII-Torus" width="100%" />

</div>

> Diese Übersetzung kann hinter dem englischen [README](README.md) zurückliegen. Bei Abweichungen gilt die englische Fassung.

---

## Inhalt

- [Überblick](#overview)
- [Highlights](#highlights)
- [Tech-Stack](#tech-stack)
- [Architektur](#architecture)
- [Projektstruktur](#project-structure)
- [Erste Schritte](#getting-started)
- [Umgebungsvariablen](#environment-variables)
- [Skripte](#scripts)
- [Inhalte bearbeiten](#editing-content)
- [Qualität, Tests und CI](#quality)
- [Sicherheit und Datenschutz](#security)
- [Barrierefreiheit, Performance und SEO](#accessibility)
- [Deployment](#deployment)
- [Dokumentation](#documentation)
- [Mitwirken](#contributing)
- [Kontakt](#connect)
- [Danksagungen](#credits)
- [Lizenz](#license)

<a name="overview"></a>
## Überblick

Dies ist das persönliche Portfolio von **Tanmoy Das**. Es ist keine einfache statische Seite, sondern eine vollständige Next.js-Anwendung: rund 20 Routen, 10 serverseitige API-Routen, Live-Daten aus sechs externen Diensten und eine Reihe interaktiver Experimente (WebGL, Hand-Tracking, synthetisiertes Audio).

Es folgt ein paar Grundsätzen:

- **Jede Funktion ist optional.** Die Website läuft ganz ohne API-Schlüssel. Jede Integration (Chatbot, E-Mail, Gästebuch, Statistiken, Analytics, Benachrichtigungen) schaltet sich sauber ab, wenn ihr Schlüssel fehlt.
- **Geheimnisse erreichen nie den Browser.** Jeder Schlüssel wird nur in Server-Routen verwendet.
- **Aufwendige Grafik lädt spät.** 3D-Szenen, Shader und das Webcam-Modell werden erst eingebunden, wenn sie sichtbar sind, und jede Animation hat eine Variante mit reduzierter Bewegung.
- **Standardmäßig privat.** Keine Cookies, keine IP-Protokollierung. Besuche werden als anonyme Tageswerte gezählt, die Analytics sind cookiefrei.

<a name="highlights"></a>
## Highlights

**Seiten**

| Seite | Inhalt |
|---|---|
| **Start** `/` | Ein Maskottchen, das dem Cursor folgt, ein ASCII-Torus zum Drehen, ein Technologie-Orbit und ausgewählte Arbeiten |
| **Über mich** `/about` | Profil, Karriere-Zeitleiste, magnetischer Spotlight-Laufband und ein 3D-Globus mit Pin auf Jamshedpur |
| **Projekte** `/projects` | Nummerierte „Ausstellungs“-Karten: Screenshots in einem geneigten 3D-Browserfenster, das sich beim Hovern aufrichtet, Cursor-Spotlight, Neon-Rand, Rolle und Herausforderung |
| **Coding-Profile** `/developer` | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio, daily.dev und GitHub mit **live** gelösten Aufgaben und Serien, Abzeichen und Jahresrückblicken |
| **Dashboard** `/dashboard` | WakaTime-Programmierzeit, Codolio-Statistiken, GitHub-Aktivität und anonymer Website-Traffic |
| **Uses** `/uses` | Der Schreibtisch und ein Bogen **abziehbarer WebGL-Sticker** für jedes Gerät, mit handschriftlichen Beschriftungen |
| **Gesture Lab** `/gestures` | 3D-Formen per Webcam mit den Händen verschieben, drehen und skalieren (MediaPipe, komplett im Browser) |
| **Blog** `/blog` | Markdown-Artikel mit RSS-Feed |
| **Gästebuch** `/guestbook` | Ein Formular im Poster-Stil; Nachrichten kommen als Luftpostbriefe, deren Wachssiegel beim Öffnen bricht |
| **Terminal** `/terminal` | Die Website per Befehlseingabe erkunden |
| **Kontakt** `/contact` | Ein Formular, das dem Inhaber eine E-Mail schickt, ein schwingender 3D-Ausweis und eine Stadtkarte |
| **Explore** `/explore`, **Site-Graph** `/graph` | Alle Seiten in einem Bento-Raster und als anklickbare Konstellation |
| Außerdem | Galerie generativer Kunst, Spiele, Zitate, Datenschutz, Nutzungsbedingungen und eine Offline-Seite |

**Auf der ganzen Website**

- **Befehlspalette** (<kbd>Ctrl</kbd> + <kbd>K</kbd>), um überall hinzuspringen, plus Tastenkürzel `G` und ein Buchstabe
- **KI-Chatbot** (Groq), der Fragen zu Tanmoy beantwortet und von einem 3D-Begleiter geöffnet wird
- **Funktioniert offline** nach einem Besuch, per Service Worker mit Liste gespeicherter Seiten
- **Synthetisierte Klänge und Musik** (Web Audio, keine Audiodateien), kontextabhängiger Cursor, animiertes Favicon und Seitenübergänge
- **Footer** mit der gerade laufenden Musik von ListenBrainz, Uhrzeit und Wetter in Jamshedpur und einer Live-CO₂-Note der Seite
- **Slack-Benachrichtigungen für den Inhaber**: Kontaktnachrichten, Gästebucheinträge, Lebenslauf-Downloads, Chatbot-Missbrauch sowie Server- und Browserfehler

<a name="tech-stack"></a>
## Tech-Stack

| Bereich | Werkzeuge |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, React Server Components), [React 19](https://react.dev) |
| Sprache | TypeScript (strict), geprüft mit dem nativen TypeScript-7-Compiler |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) mit Design-Tokens in `globals.css`; Schriften Syne, Geist, Geist Mono, Instrument Serif |
| Animation und Grafik | GSAP, Motion, three.js (React Three Fiber und drei), OGL, Paper Shaders, Lenis, WebGL2 |
| Browser-APIs | MediaPipe Hand-Tracking, Web Audio, Service Worker, View Transitions, IntersectionObserver |
| Daten und Dienste | Firestore (REST), Resend, Groq, WakaTime, Codolio, daily.dev Public API, ListenBrainz, Open-Meteo, Umami, Slack |
| Qualität | ESLint 9 mit jsx-a11y, Playwright + axe-core, Link-Checker, GitHub Actions, Dependabot |
| Hosting | Vercel |

Die vollständige Liste mit dem Zweck jedes Pakets: [docs/PACKAGES.md](docs/PACKAGES.md).

<a name="architecture"></a>
## Architektur

```mermaid
flowchart LR
  B["Browser<br/>React 19 client components<br/>service worker"]
  subgraph Next["Next.js 16 on Vercel"]
    P["Pages<br/>Server Components + ISR"]
    A["API routes<br/>/api/*"]
  end
  B -->|HTML, RSC| P
  B -->|fetch, sendBeacon| A
  P -->|cached fetch, 6–12 h| C["Codolio · daily.dev"]
  A --> G["Groq<br/>chatbot"]
  A --> R["Resend<br/>contact email"]
  A --> F["Firestore<br/>guestbook, visits"]
  A --> W["WakaTime · ListenBrainz · Open-Meteo"]
  A -.->|after response| S["Slack<br/>alerts"]
  B -.-> U["Umami<br/>cookieless analytics"]
```

- **Rendering.** Seiten sind, wo möglich, Server Components; interaktive und schwere Teile sind Client-Komponenten, die verzögert geladen werden. Seiten mit Live-Zahlen nutzen ISR (`revalidate`): Sie kommen aus dem Cache und werden im Hintergrund aktualisiert.
- **API-Schicht.** Jeder externe Aufruf läuft über eine Route in `src/app/api`, prüft seine Eingaben, hat ein Zeitlimit (`AbortSignal.timeout`) und ein Rate-Limit pro IP und liefert einen sinnvollen Ersatz, wenn der Dienst nicht erreichbar ist.
- **Arbeit nach der Antwort.** Slack-Benachrichtigungen laufen in Nexts `after()` und bremsen Besucher nie aus.
- **Speicher.** Firestore enthält nur Gästebucheinträge und anonyme Tageszähler; alles andere sind Dateien im Repository (`src/data`, `content/blog`, `public`).

Mehr dazu in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) und [docs/API.md](docs/API.md).

<a name="project-structure"></a>
## Projektstruktur

```text
.
├── content/blog/          Markdown blog posts (front matter + body)
├── docs/                  Project documentation (start at docs/README.md)
├── public/                Static files: images, stickers, models, sw.js, security.txt
├── scripts/               check-links.mjs, uses-stickers.mjs
├── src/
│   ├── app/               One folder per route, plus api/, layout.tsx, globals.css,
│   │                      sitemap.ts, robots.ts, manifest.ts, feed.xml, llms.txt, og
│   ├── components/        Site components; ui/ holds registry components
│   ├── config/            Route registry and SEO (seo.ts), person data
│   ├── data/              Editable content: site.ts, developer.ts, gallery.ts, uses.json
│   └── lib/               Server helpers (codolio, dailydev, slack, rate-limit, blog, seo)
├── tests/e2e/             Playwright specs
├── .github/               CI workflow, Dependabot, pull request template
├── next.config.ts         Security headers and Content-Security-Policy
└── AGENTS.md              Rules for AI coding agents
```

Der kommentierte Verzeichnisbaum steht in [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md).

<a name="getting-started"></a>
## Erste Schritte

**Voraussetzungen:** Node.js **22** (siehe `.nvmrc`) und npm.

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

Öffne [http://localhost:3000](http://localhost:3000).

- Der erste Besuch pro Browser-Sitzung spielt ein Intro ab. Hänge `?boot=off` an eine URL, um es zu überspringen, oder `?boot=on`, um es erneut zu sehen.
- Führe `npm run build` nicht aus, während `npm run dev` läuft: Beide schreiben nach `.next`. Nutze während der Entwicklung `npm run typecheck`.
- Der Service Worker (Offline-Modus) wird nur in Produktions-Builds registriert.

Schritt-für-Schritt-Einrichtung und häufige Probleme: [docs/INSTALLATION.md](docs/INSTALLATION.md) und [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

<a name="environment-variables"></a>
## Umgebungsvariablen

Alle Variablen sind optional. Lokal gehören sie in `.env.local`, in Produktion in die Einstellungen des Hosters. Echte Werte nie committen.

| Variable | Aktiviert |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Kanonische URLs, Sitemap, Feed und Social Cards. In Produktion auf die Live-Domain setzen |
| `GROQ_API_KEY` | Antworten des Chatbots |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | E-Mail-Versand des Kontaktformulars |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | Gästebuch und anonymer Besuchszähler (ohne sie im Arbeitsspeicher) |
| `WAKATIME_API_KEY` | Programmierzeit im Dashboard |
| `LISTENBRAINZ_USERNAME` | „Läuft gerade“ im Footer |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | Cookiefreie Analytics |
| `SLACK_WEBHOOK_URL` | Slack-Benachrichtigungen für den Inhaber |
| `DAILY_DEV_TOKEN` | daily.dev-Karte auf `/developer` |

Was jede Variable tut und was ohne sie passiert: [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md).

<a name="scripts"></a>
## Skripte

| Befehl | Funktion |
|---|---|
| `npm run dev` | Entwicklungsserver mit Turbopack auf Port 3000 |
| `npm run build` / `npm run start` | Produktions-Build und -Server |
| `npm run typecheck` | Typprüfung (`tsc --noEmit`) |
| `npm run lint` | ESLint inklusive Barrierefreiheitsregeln |
| `npm run test:e2e` | Playwright- + axe-Tests (`BASE_URL` setzen, um eine deployte Website zu testen) |
| `npm run check:links` | Prüft alle internen und externen Links |
| `npm run analyze` | Untersucht das Produktions-Bundle |
| `npm run uses:stickers` | Erzeugt die `/uses`-Sticker und `src/data/uses.json` aus `public/uses/` neu |

<a name="editing-content"></a>
## Inhalte bearbeiten

Die meisten Inhalte sind einfache Daten, daher muss man für Aktualisierungen selten Komponenten anfassen.

| Ändern | Datei |
|---|---|
| Name, Bio, Profile, Fähigkeiten, Werdegang, **Projekte** | `src/data/site.ts` (Screenshots in `public/projects/`) |
| Blogartikel | `content/blog/<slug>.md` mit Front Matter anlegen |
| Coding-Profile und Bilder | `src/data/developer.ts`, Bilder in `public/developer/` |
| Geräte auf `/uses` | `Company - Item.webp` in `public/uses/` ablegen, dann `npm run uses:stickers` ausführen |
| Lebenslauf | `public/resume.pdf` ersetzen (die Download-Buttons erscheinen nur, wenn die Datei existiert) |
| Seitentitel, Beschreibungen und Sitemap | `src/config/seo.ts` (ein Register für alle Routen) |

<a name="quality"></a>
## Qualität, Tests und CI

- **Typsicherheit:** striktes TypeScript in der gesamten App und den API-Routen.
- **Linting:** ESLint mit Next.js- und `jsx-a11y`-Regeln.
- **End-to-End-Tests:** Playwright führt axe-core auf jeder Seite der Sitemap aus, dazu Prüfungen für Skip-Link, Fokus, Alternativtexte, Tastenkürzel, Offline-Modus, Slack und Codolio.
- **Continuous Integration:** `.github/workflows/ci.yml` führt bei jedem Push auf `main` und jedem Pull Request Installation, Typprüfung, Linting und Produktions-Build aus.
- **Abhängigkeiten:** Dependabot öffnet Update-Pull-Requests für npm-Pakete und GitHub Actions.

Siehe [docs/TESTING.md](docs/TESTING.md).

<a name="security"></a>
## Sicherheit und Datenschutz

- **Geheimnisse** liegen nur in Umgebungsvariablen und werden nur serverseitig gelesen. `.env`-Dateien sind in git ignoriert.
- **Eingabevalidierung** an jeder API-Grenze (Typen, Längen, erlaubte Werte), mit HTML-Escaping für alles, was per E-Mail verschickt wird.
- **Rate-Limits** pro IP: Chat 12 pro Minute; Kontakt und Gästebuch 3 pro 10 Minuten, Antwort `429` mit `Retry-After`.
- **Zeitlimits** für jeden ausgehenden Aufruf, damit ein langsamer Dienst schnell scheitert.
- **Header:** eine strikte Content-Security-Policy, die jeden externen Host nach Zweck auflistet, dazu `nosniff`, `Referrer-Policy`, Frame-Schutz und eine eingeschränkte `Permissions-Policy`.
- **Datenschutz:** keine Cookies, keine gespeicherten IPs, anonyme Besuchszählung, cookiefreie Analytics, und personenbezogene Daten werden aus API-Antworten Dritter entfernt, bevor sie den Server verlassen.
- **Verantwortungsvolle Offenlegung:** [`/.well-known/security.txt`](public/.well-known/security.txt).

Details: [docs/SECURITY.md](docs/SECURITY.md). Was Besucher erfahren: die Seite `/privacy` der Website.

<a name="accessibility"></a>
## Barrierefreiheit, Performance und SEO

- **Barrierefreiheit:** Skip-Link, sichtbarer Fokus, Alternativtext für jedes Bild, beschriftete Bedienelemente und eine Variante mit reduzierter Bewegung für jede Animation, automatisch mit axe geprüft. Siehe [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md).
- **Performance:** Server-Rendering, gecachte Live-Daten, `next/image` (AVIF/WebP), verzögert eingebundenes 3D und WebGL sowie begrenzte WebGL-Kontexte. Siehe [docs/PERFORMANCE.md](docs/PERFORMANCE.md).
- **SEO:** Metadaten pro Route aus einem Register, strukturierte JSON-LD-Daten (Person, WebSite, Sammlungen, Artikel), Sitemap, RSS-Feed, dynamische Open-Graph-Bilder unter `/og` und `llms.txt` für KI-Werkzeuge. Siehe [docs/SEO.md](docs/SEO.md).

<a name="deployment"></a>
## Deployment

Die Website wird von GitHub aus auf **Vercel** deployt: Jeder Push auf `main` geht in Produktion, jeder Pull Request erhält eine Vorschau-URL. Ein eigener Deploy-Workflow ist nicht nötig.

1. Repository in Vercel importieren (Framework: Next.js, Node.js 22).
2. Die obigen Umgebungsvariablen für Production und Preview anlegen.
3. Die Domain `tanmoydas.runs-on.dev` hinzufügen und den von Vercel angezeigten DNS-Eintrag erstellen.

Vollständige Anleitung, Checkliste und Rollback: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

<a name="documentation"></a>
## Dokumentation

Der Ordner [`docs/`](docs/README.md) ist die maßgebliche Beschreibung der Website (auf Englisch).

| Thema | Dokumente |
|---|---|
| Produkt | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| Technik | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| Design | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| Betrieb | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| Qualität | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| Projekt | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

KI-Coding-Agenten sollten zuerst [`AGENTS.md`](AGENTS.md) lesen.

<a name="contributing"></a>
## Mitwirken

Dies ist ein persönliches Portfolio, aber Fehlermeldungen und kleine, fokussierte Pull Requests sind willkommen. Bitte zuerst [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) lesen: Branch-Namen, Prüfliste (Typen, beide Themes, Smartphone und Desktop, reduzierte Bewegung) und Pull-Request-Vorlage.

<a name="connect"></a>
## Kontakt

Sag Hallo, folge mir oder sieh dir an, woran ich übe.

**Social Media**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**Coding-Profile**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

Lieber eine Nachricht? Nutze das [Kontaktformular](https://tanmoydas.runs-on.dev/contact).

<a name="credits"></a>
## Danksagungen

- **Komponenten:** [Aceternity UI](https://ui.aceternity.com), [React Bits](https://reactbits.dev) (Sticker Peel und mehr), Originkit (*Single Glass Keyboard*), Kokonut UI
- **Effekte:** [Paper Shaders](https://shaders.paper.design) für die Navigationsleiste aus flüssigem Metall
- **Hand-Tracking:** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **Daten:** [Codolio](https://codolio.com), [daily.dev](https://daily.dev), [WakaTime](https://wakatime.com), [ListenBrainz](https://listenbrainz.org), [Open-Meteo](https://open-meteo.com)
- **Karten:** © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende
- **CO₂-Schätzung:** [CO2.js](https://www.thegreenwebfoundation.org/co2-js/) von The Green Web Foundation

<a name="license"></a>
## Lizenz

Der Quellcode steht unter der [MIT-Lizenz](LICENSE). © 2026 Tanmoy Das.

Persönliche Inhalte (Texte, Fotos, Lebenslauf, Grafiken und Avatar) fallen nicht unter die Code-Lizenz; bitte nicht ohne Rückfrage weiterverwenden. Siehe [docs/LICENSE.md](docs/LICENSE.md).

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · Gebaut in Jamshedpur

</div>
