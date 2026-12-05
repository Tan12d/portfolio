<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Español** · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

**El sitio personal, rápido, divertido y respetuoso con la privacidad de un desarrollador full stack y programador creativo de Jamshedpur, India.**

[**Sitio en vivo**](https://tanmoydas.runs-on.dev) · [Documentación](docs/README.md) · [Registro de cambios](docs/CHANGELOG.md) · [Informar de un problema](docs/CONTRIBUTING.md)

Saluda desde tu terminal: `npx tanmoy-das`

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

<img src="docs/assets/preview.webp" alt="Página de inicio del portfolio en modo oscuro: una barra de navegación de metal líquido, el titular «I build fast, focused web apps from first idea to production», un avatar dibujado, un botón Resume y una ventana de terminal que muestra un toro ASCII girando" width="100%" />

</div>

> Esta traducción puede ir por detrás del [README](README.md) en inglés. Si hay diferencias, prevalece la versión en inglés.

---

## Índice

- [Descripción general](#overview)
- [Lo más destacado](#highlights)
- [Stack tecnológico](#tech-stack)
- [Arquitectura](#architecture)
- [Estructura del proyecto](#project-structure)
- [Primeros pasos](#getting-started)
- [Variables de entorno](#environment-variables)
- [Scripts](#scripts)
- [Editar el contenido](#editing-content)
- [Calidad, pruebas y CI](#quality)
- [Seguridad y privacidad](#security)
- [Accesibilidad, rendimiento y SEO](#accessibility)
- [Despliegue](#deployment)
- [Documentación](#documentation)
- [Contribuir](#contributing)
- [Conecta](#connect)
- [Créditos](#credits)
- [Licencia](#license)

<a name="overview"></a>
## Descripción general

Este es el portfolio personal de **Tanmoy Das**. No es una simple página estática, sino una aplicación Next.js completa: unas 20 rutas, 10 rutas de API en el servidor, datos en vivo de seis servicios externos y varios experimentos interactivos (WebGL, seguimiento de manos, audio sintetizado).

Se basa en unos pocos principios:

- **Cada función es opcional.** El sitio funciona sin ninguna clave de API. Cada integración (chatbot, correo, libro de visitas, estadísticas, analítica, alertas) se desactiva limpiamente si falta su clave.
- **Los secretos nunca llegan al navegador.** Cada clave se usa solo en rutas del servidor.
- **Los elementos visuales pesados cargan tarde.** Las escenas 3D, los shaders y el modelo de la webcam se montan solo cuando son visibles, y cada animación tiene una versión de movimiento reducido.
- **Privado por defecto.** Sin cookies ni registro de IP. Las visitas son totales diarios anónimos y la analítica no usa cookies.

<a name="highlights"></a>
## Lo más destacado

**Páginas**

| Página | Qué hay |
|---|---|
| **Inicio** `/` | Una mascota que sigue al cursor, un toro ASCII que se puede girar, una órbita de tecnologías y trabajos seleccionados |
| **Sobre mí** `/about` | Perfil, línea de tiempo profesional, marquesina con foco magnético y un globo 3D con un pin en Jamshedpur |
| **Proyectos** `/projects` | Tarjetas de "exposición" numeradas: capturas en una ventana de navegador 3D inclinada que se endereza al pasar el ratón, foco que sigue al cursor, borde de neón, rol y reto |
| **Perfiles de programación** `/developer` | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio, daily.dev y GitHub con problemas resueltos y rachas **en vivo**, insignias y resúmenes anuales |
| **Panel** `/dashboard` | Tiempo de programación de WakaTime, estadísticas de Codolio, actividad en GitHub y tráfico anónimo del sitio |
| **Uses** `/uses` | El escritorio y una hoja de **pegatinas WebGL que se despegan** de cada objeto, con etiquetas manuscritas |
| **Gesture Lab** `/gestures` | Mueve, gira y cambia el tamaño de formas 3D con las manos a través de la webcam (MediaPipe, todo en el navegador) |
| **Blog** `/blog` | Artículos en Markdown con feed RSS |
| **Libro de visitas** `/guestbook` | Un formulario estilo cartel; los mensajes llegan como sobres de correo aéreo que rompen su sello de cera al abrirse |
| **Terminal** `/terminal` | Explora el sitio escribiendo comandos |
| **Contacto** `/contact` | Un formulario que envía un correo al propietario, una credencial 3D que se balancea y un mapa de la ciudad |
| **Explore** `/explore`, **Grafo del sitio** `/graph` | Todas las páginas en una cuadrícula bento y como una constelación clicable |
| Además | Galería de arte generativo, juegos, citas, privacidad, términos y una página sin conexión |

**En todo el sitio**

- **Paleta de comandos** (<kbd>Ctrl</kbd> + <kbd>K</kbd>) para ir a cualquier parte, y atajos `G` más una letra
- **Chatbot con IA** (Groq) que responde preguntas sobre Tanmoy, abierto por una mascota 3D
- **Funciona sin conexión** tras una visita, gracias a un service worker y una lista de páginas guardadas
- **Sonido y música sintetizados** (Web Audio, sin archivos de audio), cursor contextual, favicon animado y transiciones entre páginas
- **Pie de página** con lo que suena en ListenBrainz, la hora y el tiempo en Jamshedpur y una nota de carbono en vivo de la página
- **Alertas en Slack para el propietario**: mensajes de contacto, entradas del libro de visitas, descargas del currículum, abusos del chatbot y errores del servidor o del navegador

<a name="tech-stack"></a>
## Stack tecnológico

| Área | Herramientas |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, React Server Components), [React 19](https://react.dev) |
| Lenguaje | TypeScript (strict), verificado con el compilador nativo de TypeScript 7 |
| Estilos | [Tailwind CSS 4](https://tailwindcss.com) con tokens de diseño en `globals.css`; fuentes Syne, Geist, Geist Mono, Instrument Serif |
| Animación y gráficos | GSAP, Motion, three.js (React Three Fiber y drei), OGL, Paper Shaders, Lenis, WebGL2 |
| APIs del navegador | Seguimiento de manos con MediaPipe, Web Audio, Service Worker, View Transitions, IntersectionObserver |
| Datos y servicios | Firestore (REST), Resend, Groq, WakaTime, Codolio, daily.dev Public API, ListenBrainz, Open-Meteo, Umami, Slack |
| Calidad | ESLint 9 con jsx-a11y, Playwright + axe-core, comprobador de enlaces, GitHub Actions, Dependabot |
| Alojamiento | Vercel |

La lista completa, con el motivo de cada paquete: [docs/PACKAGES.md](docs/PACKAGES.md).

<a name="architecture"></a>
## Arquitectura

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

- **Renderizado.** Las páginas son Server Components siempre que es posible; las partes interactivas y pesadas son componentes de cliente que se cargan bajo demanda. Las páginas con cifras en vivo usan ISR (`revalidate`): se sirven desde la caché y se actualizan en segundo plano.
- **Capa de API.** Cada llamada externa pasa por una ruta de `src/app/api`, valida su entrada, se ejecuta con un tiempo límite (`AbortSignal.timeout`) y un límite de peticiones por IP, y ofrece una alternativa razonable si el servicio no responde.
- **Trabajo tras la respuesta.** Las notificaciones de Slack se ejecutan en `after()` de Next y nunca ralentizan al visitante.
- **Almacenamiento.** Firestore solo guarda el libro de visitas y contadores diarios anónimos; todo lo demás son archivos del repositorio (`src/data`, `content/blog`, `public`).

Más detalles en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) y [docs/API.md](docs/API.md).

<a name="project-structure"></a>
## Estructura del proyecto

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

El árbol comentado está en [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md).

<a name="getting-started"></a>
## Primeros pasos

**Requisitos:** Node.js **22** (ver `.nvmrc`) y npm.

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

- La primera visita de cada sesión del navegador reproduce una intro. Añade `?boot=off` a cualquier URL para saltarla, o `?boot=on` para volver a verla.
- No ejecutes `npm run build` mientras `npm run dev` esté en marcha: ambos escriben en `.next`. Durante el desarrollo usa `npm run typecheck`.
- El service worker (modo sin conexión) solo se registra en las builds de producción.

Instalación paso a paso y problemas habituales: [docs/INSTALLATION.md](docs/INSTALLATION.md) y [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

<a name="environment-variables"></a>
## Variables de entorno

Todas las variables son opcionales. En local van en `.env.local` y en producción en la configuración del proveedor. Nunca subas valores reales al repositorio.

| Variable | Activa |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónicas, mapa del sitio, feed y tarjetas sociales. En producción, el dominio en vivo |
| `GROQ_API_KEY` | Respuestas del chatbot |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | Envío de correos del formulario de contacto |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | Libro de visitas y contador anónimo de visitas (en memoria sin ellas) |
| `WAKATIME_API_KEY` | Tiempo de programación en el panel |
| `LISTENBRAINZ_USERNAME` | "Sonando ahora" en el pie de página |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | Analítica sin cookies |
| `SLACK_WEBHOOK_URL` | Alertas en Slack para el propietario |
| `DAILY_DEV_TOKEN` | Tarjeta de daily.dev en `/developer` |

Qué hace cada una y qué ocurre sin ella: [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md).

<a name="scripts"></a>
## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con Turbopack en el puerto 3000 |
| `npm run build` / `npm run start` | Build y servidor de producción |
| `npm run typecheck` | Comprobación de tipos (`tsc --noEmit`) |
| `npm run lint` | ESLint, incluidas las reglas de accesibilidad |
| `npm run test:e2e` | Pruebas con Playwright + axe (define `BASE_URL` para probar un sitio desplegado) |
| `npm run check:links` | Comprueba todos los enlaces internos y externos |
| `npm run analyze` | Inspecciona el bundle de producción |
| `npm run uses:stickers` | Regenera las pegatinas de `/uses` y `src/data/uses.json` a partir de `public/uses/` |

<a name="editing-content"></a>
## Editar el contenido

Casi todo el contenido son datos simples, así que actualizar el sitio rara vez obliga a tocar componentes.

| Para cambiar | Edita |
|---|---|
| Nombre, biografía, redes, habilidades, trayectoria, **proyectos** | `src/data/site.ts` (capturas en `public/projects/`) |
| Artículos del blog | Añade `content/blog/<slug>.md` con front matter |
| Perfiles de programación y sus imágenes | `src/data/developer.ts`, imágenes en `public/developer/` |
| Objetos de `/uses` | Coloca `Company - Item.webp` en `public/uses/` y ejecuta `npm run uses:stickers` |
| Currículum | Sustituye `public/resume.pdf` (los botones de descarga solo aparecen si existe) |
| Títulos, descripciones y mapa del sitio | `src/config/seo.ts` (un único registro para todas las rutas) |

<a name="quality"></a>
## Calidad, pruebas y CI

- **Tipado:** TypeScript estricto en toda la aplicación y las rutas de API.
- **Lint:** ESLint con las reglas de Next.js y `jsx-a11y`.
- **Pruebas de extremo a extremo:** Playwright ejecuta axe-core en cada página del mapa del sitio, además de comprobar el enlace de salto, el foco, los textos alternativos, los atajos de teclado, el modo sin conexión, Slack y Codolio.
- **Integración continua:** `.github/workflows/ci.yml` instala, comprueba tipos, ejecuta el lint y una build de producción en cada push a `main` y cada pull request.
- **Dependencias:** Dependabot abre pull requests de actualización para los paquetes npm y GitHub Actions.

Ver [docs/TESTING.md](docs/TESTING.md).

<a name="security"></a>
## Seguridad y privacidad

- **Secretos** solo en variables de entorno y leídos solo en el servidor. Los archivos `.env` están ignorados por git.
- **Validación de entradas** en cada frontera de la API (tipos, longitudes, valores permitidos), con escape de HTML en todo lo que se envía por correo.
- **Límites de peticiones** por IP: chat 12 por minuto; contacto y libro de visitas 3 cada 10 minutos, con respuesta `429` y `Retry-After`.
- **Tiempos límite** en cada llamada saliente, para que un servicio lento falle rápido.
- **Cabeceras:** una Content-Security-Policy estricta que enumera cada host externo según su uso, además de `nosniff`, `Referrer-Policy`, protección contra el embebido en frames y una `Permissions-Policy` restringida.
- **Privacidad:** sin cookies, sin IP almacenadas, visitas anónimas, analítica sin cookies, y los datos personales se eliminan de las respuestas de APIs de terceros antes de salir del servidor.
- **Divulgación responsable:** [`/.well-known/security.txt`](public/.well-known/security.txt).

Detalles: [docs/SECURITY.md](docs/SECURITY.md). Lo que se cuenta a los visitantes: la página `/privacy` del sitio.

<a name="accessibility"></a>
## Accesibilidad, rendimiento y SEO

- **Accesibilidad:** enlace de salto, foco visible, texto alternativo en cada imagen, controles etiquetados y una versión de movimiento reducido de cada animación, comprobados automáticamente con axe. Ver [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md).
- **Rendimiento:** renderizado en servidor, datos en vivo en caché, `next/image` (AVIF/WebP), 3D y WebGL montados bajo demanda y un número limitado de contextos WebGL. Ver [docs/PERFORMANCE.md](docs/PERFORMANCE.md).
- **SEO:** metadatos por ruta desde un único registro, datos estructurados JSON-LD (Person, WebSite, colecciones, artículos), mapa del sitio, feed RSS, imágenes Open Graph dinámicas en `/og` y `llms.txt` para herramientas de IA. Ver [docs/SEO.md](docs/SEO.md).

<a name="deployment"></a>
## Despliegue

El sitio se despliega en **Vercel** desde GitHub: cada push a `main` va a producción y cada pull request obtiene una URL de vista previa. No hace falta un workflow de despliegue.

1. Importa el repositorio en Vercel (framework: Next.js, Node.js 22).
2. Añade las variables de entorno anteriores para Production y Preview.
3. Añade el dominio `tanmoydas.runs-on.dev` y crea el registro DNS que indique Vercel.

Guía completa, lista de comprobación y vuelta atrás: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

<a name="documentation"></a>
## Documentación

La carpeta [`docs/`](docs/README.md) es la referencia sobre cómo funciona el sitio (en inglés).

| Tema | Documentos |
|---|---|
| Producto | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| Ingeniería | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| Diseño | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| Operaciones | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| Calidad | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| Proyecto | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

Los agentes de programación con IA deben leer primero [`AGENTS.md`](AGENTS.md).

<a name="contributing"></a>
## Contribuir

Es un portfolio personal, pero los informes de errores y las pull requests pequeñas y concretas son bienvenidos. Lee primero [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md): nombres de ramas, lista de comprobación (tipos, ambos temas, móvil y escritorio, movimiento reducido) y plantilla de pull request.

<a name="connect"></a>
## Conecta

Saluda, sigue mi trabajo o mira lo que estoy practicando.

**Redes**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**Perfiles de programación**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

¿Prefieres escribir? Usa el [formulario de contacto](https://tanmoydas.runs-on.dev/contact).

<a name="credits"></a>
## Créditos

- **Componentes:** [Aceternity UI](https://ui.aceternity.com), [React Bits](https://reactbits.dev) (Sticker Peel y más), Originkit (*Single Glass Keyboard*), Kokonut UI
- **Efectos:** [Paper Shaders](https://shaders.paper.design) para la barra de navegación de metal líquido
- **Seguimiento de manos:** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **Datos:** [Codolio](https://codolio.com), [daily.dev](https://daily.dev), [WakaTime](https://wakatime.com), [ListenBrainz](https://listenbrainz.org), [Open-Meteo](https://open-meteo.com)
- **Mapas:** © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright)
- **Estimación de carbono:** [CO2.js](https://www.thegreenwebfoundation.org/co2-js/) de The Green Web Foundation

<a name="license"></a>
## Licencia

El código fuente se publica bajo la [licencia MIT](LICENSE). © 2026 Tanmoy Das.

El contenido personal (textos, fotos, currículum, ilustraciones y avatar) no está cubierto por la licencia del código; por favor, no lo reutilices sin pedir permiso. Ver [docs/LICENSE.md](docs/LICENSE.md).

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · Hecho en Jamshedpur

</div>
