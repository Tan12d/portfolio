<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · **Français** · [Deutsch](README.de.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

**Le site personnel, rapide, ludique et respectueux de la vie privée, d'un développeur full stack et codeur créatif basé à Jamshedpur, en Inde.**

[**Site en ligne**](https://tanmoydas.runs-on.dev) · [Documentation](docs/README.md) · [Journal des modifications](docs/CHANGELOG.md) · [Signaler un problème](docs/CONTRIBUTING.md)

Dites bonjour depuis votre terminal : `npx tanmoy-das`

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

<img src="docs/assets/preview.webp" alt="Page d'accueil du portfolio en mode sombre : une barre de navigation en métal liquide, le titre « I build fast, focused web apps from first idea to production », un avatar dessiné, un bouton Resume et une fenêtre de terminal affichant un tore ASCII en rotation" width="100%" />

</div>

> Cette traduction peut être en retard sur le [README](README.md) anglais. En cas de différence, la version anglaise fait foi.

---

## Sommaire

- [Présentation](#overview)
- [Points forts](#highlights)
- [Stack technique](#tech-stack)
- [Architecture](#architecture)
- [Structure du projet](#project-structure)
- [Démarrage](#getting-started)
- [Variables d'environnement](#environment-variables)
- [Scripts](#scripts)
- [Modifier le contenu](#editing-content)
- [Qualité, tests et CI](#quality)
- [Sécurité et vie privée](#security)
- [Accessibilité, performance et SEO](#accessibility)
- [Déploiement](#deployment)
- [Documentation](#documentation)
- [Contribuer](#contributing)
- [Me suivre](#connect)
- [Remerciements](#credits)
- [Licence](#license)

<a name="overview"></a>
## Présentation

Voici le portfolio personnel de **Tanmoy Das**. Ce n'est pas une simple page statique mais une véritable application Next.js : une vingtaine de routes, 10 routes d'API côté serveur, des données en direct provenant de six services externes et plusieurs expériences interactives (WebGL, suivi des mains, audio synthétisé).

Il repose sur quelques principes :

- **Chaque fonctionnalité est optionnelle.** Le site fonctionne sans aucune clé d'API. Chaque intégration (chatbot, e-mail, livre d'or, statistiques, analytics, alertes) se désactive proprement quand sa clé est absente.
- **Les secrets n'atteignent jamais le navigateur.** Chaque clé n'est utilisée que dans les routes serveur.
- **Les visuels lourds se chargent tard.** Scènes 3D, shaders et modèle de webcam ne sont montés que lorsqu'ils sont visibles, et chaque animation a une version à mouvement réduit.
- **Privé par défaut.** Pas de cookies, pas de journalisation d'IP. Les visites sont des totaux quotidiens anonymes et l'analytics est sans cookie.

<a name="highlights"></a>
## Points forts

**Pages**

| Page | Contenu |
|---|---|
| **Accueil** `/` | Une mascotte qui suit le curseur, un tore ASCII à faire tourner, une orbite de technologies et une sélection de projets |
| **À propos** `/about` | Profil, chronologie de carrière, bandeau à projecteur magnétique et globe 3D épinglé sur Jamshedpur |
| **Projets** `/projects` | Cartes « exposition » numérotées : captures dans une fenêtre de navigateur 3D inclinée qui se redresse au survol, projecteur suivant le curseur, bordure néon, rôle et défi |
| **Profils de code** `/developer` | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio, daily.dev et GitHub avec nombre de problèmes résolus et séries **en direct**, badges et bilans annuels |
| **Tableau de bord** `/dashboard` | Temps de code WakaTime, statistiques Codolio, activité GitHub et trafic anonyme du site |
| **Uses** `/uses` | Le bureau et une planche d'**autocollants WebGL qui se décollent** pour chaque objet, avec des étiquettes manuscrites |
| **Gesture Lab** `/gestures` | Déplacez, faites pivoter et redimensionnez des formes 3D avec vos mains via la webcam (MediaPipe, entièrement dans le navigateur) |
| **Blog** `/blog` | Articles en Markdown avec flux RSS |
| **Livre d'or** `/guestbook` | Un formulaire façon affiche ; les messages arrivent dans des enveloppes par avion qui brisent leur sceau de cire en s'ouvrant |
| **Terminal** `/terminal` | Explorez le site en tapant des commandes |
| **Contact** `/contact` | Un formulaire qui envoie un e-mail au propriétaire, un badge 3D qui se balance et une carte de la ville |
| **Explore** `/explore`, **Graphe du site** `/graph` | Toutes les pages dans une grille bento, et sous forme de constellation cliquable |
| Et aussi | Galerie d'art génératif, jeux, citations, confidentialité, conditions et page hors ligne |

**Sur tout le site**

- **Palette de commandes** (<kbd>Ctrl</kbd> + <kbd>K</kbd>) pour aller n'importe où, et raccourcis `G` puis une lettre
- **Chatbot IA** (Groq) qui répond aux questions sur Tanmoy, ouvert par un compagnon 3D
- **Fonctionne hors ligne** après une visite, grâce à un service worker et une liste des pages enregistrées
- **Sons et musique synthétisés** (Web Audio, aucun fichier audio), curseur contextuel, favicon animé et transitions de page
- **Pied de page** avec la musique en cours sur ListenBrainz, l'heure et la météo de Jamshedpur, et une note carbone en direct de la page
- **Alertes Slack pour le propriétaire** : messages de contact, entrées du livre d'or, téléchargements du CV, abus du chatbot et erreurs serveur ou navigateur

<a name="tech-stack"></a>
## Stack technique

| Domaine | Outils |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, React Server Components), [React 19](https://react.dev) |
| Langage | TypeScript (strict), vérifié avec le compilateur natif TypeScript 7 |
| Style | [Tailwind CSS 4](https://tailwindcss.com) avec des tokens dans `globals.css` ; polices Syne, Geist, Geist Mono, Instrument Serif |
| Animation et graphisme | GSAP, Motion, three.js (React Three Fiber et drei), OGL, Paper Shaders, Lenis, WebGL2 |
| API du navigateur | Suivi des mains MediaPipe, Web Audio, Service Worker, View Transitions, IntersectionObserver |
| Données et services | Firestore (REST), Resend, Groq, WakaTime, Codolio, daily.dev Public API, ListenBrainz, Open-Meteo, Umami, Slack |
| Qualité | ESLint 9 avec jsx-a11y, Playwright + axe-core, vérificateur de liens, GitHub Actions, Dependabot |
| Hébergement | Vercel |

La liste complète, avec la raison de chaque paquet : [docs/PACKAGES.md](docs/PACKAGES.md).

<a name="architecture"></a>
## Architecture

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

- **Rendu.** Les pages sont des Server Components dès que possible ; les parties interactives et lourdes sont des composants client chargés à la demande. Les pages aux chiffres en direct utilisent l'ISR (`revalidate`) : servies depuis le cache, rafraîchies en arrière-plan.
- **Couche API.** Chaque appel externe passe par une route de `src/app/api`, valide ses entrées, s'exécute avec un délai maximal (`AbortSignal.timeout`) et une limite de débit par IP, et propose une solution de repli si le service est indisponible.
- **Travail après la réponse.** Les notifications Slack s'exécutent dans `after()` de Next et ne ralentissent jamais le visiteur.
- **Stockage.** Firestore ne contient que le livre d'or et des compteurs de visites anonymes ; tout le reste est dans les fichiers du dépôt (`src/data`, `content/blog`, `public`).

Plus de détails dans [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) et [docs/API.md](docs/API.md).

<a name="project-structure"></a>
## Structure du projet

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

L'arborescence commentée est dans [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md).

<a name="getting-started"></a>
## Démarrage

**Prérequis :** Node.js **22** (voir `.nvmrc`) et npm.

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

- La première visite de chaque session joue une intro. Ajoutez `?boot=off` à n'importe quelle URL pour la passer, ou `?boot=on` pour la revoir.
- Ne lancez pas `npm run build` pendant que `npm run dev` tourne : les deux écrivent dans `.next`. Utilisez `npm run typecheck` pendant le développement.
- Le service worker (mode hors ligne) n'est enregistré qu'en production.

Installation pas à pas et problèmes courants : [docs/INSTALLATION.md](docs/INSTALLATION.md) et [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

<a name="environment-variables"></a>
## Variables d'environnement

Toutes les variables sont optionnelles. Placez-les dans `.env.local` en local et dans les réglages de l'hébergeur en production. Ne committez jamais de vraies valeurs.

| Variable | Active |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canoniques, plan du site, flux et cartes sociales. Mettez le domaine en ligne en production |
| `GROQ_API_KEY` | Réponses du chatbot |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | Envoi des e-mails du formulaire de contact |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | Livre d'or et compteur de visites anonyme (en mémoire sans elles) |
| `WAKATIME_API_KEY` | Temps de code sur le tableau de bord |
| `LISTENBRAINZ_USERNAME` | « En écoute » dans le pied de page |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | Analytics sans cookie |
| `SLACK_WEBHOOK_URL` | Alertes Slack pour le propriétaire |
| `DAILY_DEV_TOKEN` | Carte daily.dev sur `/developer` |

Le rôle de chacune et le comportement sans elle : [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md).

<a name="scripts"></a>
## Scripts

| Commande | Action |
|---|---|
| `npm run dev` | Serveur de développement avec Turbopack sur le port 3000 |
| `npm run build` / `npm run start` | Build et serveur de production |
| `npm run typecheck` | Vérification des types (`tsc --noEmit`) |
| `npm run lint` | ESLint, y compris les règles d'accessibilité |
| `npm run test:e2e` | Tests Playwright + axe (définissez `BASE_URL` pour tester un site déployé) |
| `npm run check:links` | Vérifie tous les liens internes et externes |
| `npm run analyze` | Inspecte le bundle de production |
| `npm run uses:stickers` | Régénère les autocollants de `/uses` et `src/data/uses.json` à partir de `public/uses/` |

<a name="editing-content"></a>
## Modifier le contenu

La plupart du contenu est de la donnée simple : mettre le site à jour demande rarement de toucher aux composants.

| Pour modifier | Éditez |
|---|---|
| Nom, bio, réseaux, compétences, parcours, **projets** | `src/data/site.ts` (captures dans `public/projects/`) |
| Articles de blog | Ajoutez `content/blog/<slug>.md` avec un front matter |
| Profils de code et leurs images | `src/data/developer.ts`, images dans `public/developer/` |
| Objets de `/uses` | Déposez `Company - Item.webp` dans `public/uses/`, puis lancez `npm run uses:stickers` |
| CV | Remplacez `public/resume.pdf` (les boutons n'apparaissent que s'il existe) |
| Titres, descriptions et plan du site | `src/config/seo.ts` (un registre unique pour toutes les routes) |

<a name="quality"></a>
## Qualité, tests et CI

- **Typage :** TypeScript strict dans toute l'application et les routes d'API.
- **Lint :** ESLint avec les règles Next.js et `jsx-a11y`.
- **Tests de bout en bout :** Playwright lance axe-core sur chaque page du plan du site, plus des vérifications du lien d'évitement, du focus, des textes alternatifs, des raccourcis clavier, du hors-ligne, de Slack et de Codolio.
- **Intégration continue :** `.github/workflows/ci.yml` lance installation, vérification des types, lint et build de production à chaque push sur `main` et chaque pull request.
- **Dépendances :** Dependabot ouvre des pull requests de mise à jour pour npm et GitHub Actions.

Voir [docs/TESTING.md](docs/TESTING.md).

<a name="security"></a>
## Sécurité et vie privée

- **Secrets** uniquement dans les variables d'environnement, lus seulement côté serveur. Les fichiers `.env` sont ignorés par git.
- **Validation des entrées** à chaque frontière d'API (types, longueurs, valeurs autorisées), avec échappement HTML de tout ce qui part par e-mail.
- **Limites de débit** par IP : chat 12 par minute ; contact et livre d'or 3 par 10 minutes, avec réponse `429` et `Retry-After`.
- **Délais maximaux** sur chaque appel sortant, pour qu'un service lent échoue vite.
- **En-têtes :** une Content-Security-Policy stricte listant chaque hôte externe par usage, plus `nosniff`, `Referrer-Policy`, protection contre l'intégration en frame et une `Permissions-Policy` restreinte.
- **Vie privée :** aucun cookie, aucune IP stockée, visites anonymes, analytics sans cookie, et données personnelles retirées des réponses d'API tierces avant de quitter le serveur.
- **Divulgation responsable :** [`/.well-known/security.txt`](public/.well-known/security.txt).

Détails : [docs/SECURITY.md](docs/SECURITY.md). Ce qui est dit aux visiteurs : la page `/privacy` du site.

<a name="accessibility"></a>
## Accessibilité, performance et SEO

- **Accessibilité :** lien d'évitement, focus visible, texte alternatif sur chaque image, contrôles étiquetés et version à mouvement réduit de chaque animation, vérifiés automatiquement avec axe. Voir [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md).
- **Performance :** rendu serveur, données en direct mises en cache, `next/image` (AVIF/WebP), 3D et WebGL montés à la demande, nombre de contextes WebGL limité. Voir [docs/PERFORMANCE.md](docs/PERFORMANCE.md).
- **SEO :** métadonnées par route depuis un registre unique, données structurées JSON-LD (Person, WebSite, collections, articles), plan du site, flux RSS, images Open Graph dynamiques sur `/og` et `llms.txt` pour les outils d'IA. Voir [docs/SEO.md](docs/SEO.md).

<a name="deployment"></a>
## Déploiement

Le site est déployé sur **Vercel** depuis GitHub : chaque push sur `main` part en production et chaque pull request obtient une URL de prévisualisation. Aucun workflow de déploiement n'est nécessaire.

1. Importez le dépôt dans Vercel (framework : Next.js, Node.js 22).
2. Ajoutez les variables d'environnement ci-dessus pour Production et Preview.
3. Ajoutez le domaine `tanmoydas.runs-on.dev` et créez l'enregistrement DNS indiqué par Vercel.

Guide complet, liste de contrôle et retour arrière : [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

<a name="documentation"></a>
## Documentation

Le dossier [`docs/`](docs/README.md) est la référence sur le fonctionnement du site (en anglais).

| Thème | Documents |
|---|---|
| Produit | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| Ingénierie | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| Design | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| Exploitation | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| Qualité | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| Projet | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

Les agents de code IA doivent d'abord lire [`AGENTS.md`](AGENTS.md).

<a name="contributing"></a>
## Contribuer

C'est un portfolio personnel, mais les rapports de bugs et les petites pull requests ciblées sont les bienvenus. Lisez d'abord [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) : nommage des branches, liste de vérification (types, deux thèmes, mobile et ordinateur, mouvement réduit) et modèle de pull request.

<a name="connect"></a>
## Me suivre

Dites bonjour, suivez mon travail ou voyez ce que je pratique.

**Réseaux**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**Profils de code**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

Vous préférez un message ? Utilisez le [formulaire de contact](https://tanmoydas.runs-on.dev/contact).

<a name="credits"></a>
## Remerciements

- **Composants :** [Aceternity UI](https://ui.aceternity.com), [React Bits](https://reactbits.dev) (Sticker Peel et d'autres), Originkit (*Single Glass Keyboard*), Kokonut UI
- **Effets :** [Paper Shaders](https://shaders.paper.design) pour la barre de navigation en métal liquide
- **Suivi des mains :** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **Données :** [Codolio](https://codolio.com), [daily.dev](https://daily.dev), [WakaTime](https://wakatime.com), [ListenBrainz](https://listenbrainz.org), [Open-Meteo](https://open-meteo.com)
- **Cartes :** © les contributeurs d'[OpenStreetMap](https://www.openstreetmap.org/copyright)
- **Estimation carbone :** [CO2.js](https://www.thegreenwebfoundation.org/co2-js/) de The Green Web Foundation

<a name="license"></a>
## Licence

Le code source est publié sous [licence MIT](LICENSE). © 2026 Tanmoy Das.

Le contenu personnel (textes, photos, CV, illustrations et avatar) n'est pas couvert par la licence du code ; merci de ne pas le réutiliser sans demander. Voir [docs/LICENSE.md](docs/LICENSE.md).

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · Conçu à Jamshedpur

</div>
