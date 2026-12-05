<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · **Русский** · [日本語](README.ja.md)

**Быстрый, живой и уважающий приватность личный сайт full-stack-разработчика и креативного программиста из Джамшедпура, Индия.**

[**Сайт**](https://tanmoydas.runs-on.dev) · [Документация](docs/README.md) · [Журнал изменений](docs/CHANGELOG.md) · [Сообщить о проблеме](docs/CONTRIBUTING.md)

Поздоровайтесь из терминала: `npx tanmoy-das`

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

<img src="docs/assets/preview.webp" alt="Главная страница портфолио в тёмной теме: навигационная панель из жидкого металла, заголовок «I build fast, focused web apps from first idea to production», нарисованный аватар, кнопка Resume и окно терминала с вращающимся ASCII-тором" width="100%" />

</div>

> Перевод может отставать от английского [README](README.md). При расхождениях верна английская версия.

---

## Содержание

- [Обзор](#overview)
- [Главное](#highlights)
- [Технологии](#tech-stack)
- [Архитектура](#architecture)
- [Структура проекта](#project-structure)
- [Быстрый старт](#getting-started)
- [Переменные окружения](#environment-variables)
- [Скрипты](#scripts)
- [Редактирование контента](#editing-content)
- [Качество, тесты и CI](#quality)
- [Безопасность и приватность](#security)
- [Доступность, производительность и SEO](#accessibility)
- [Развёртывание](#deployment)
- [Документация](#documentation)
- [Участие в разработке](#contributing)
- [Связаться](#connect)
- [Благодарности](#credits)
- [Лицензия](#license)

<a name="overview"></a>
## Обзор

Это личное портфолио **Танмоя Даса**. Это не простая статическая страница, а полноценное приложение на Next.js: около 20 маршрутов, 10 серверных API-маршрутов, живые данные из шести внешних сервисов и набор интерактивных экспериментов (WebGL, отслеживание рук, синтезированный звук).

В его основе несколько принципов:

- **Каждая функция необязательна.** Сайт работает вообще без API-ключей. Каждая интеграция (чат-бот, почта, гостевая книга, статистика, аналитика, оповещения) аккуратно отключается, если её ключа нет.
- **Секреты никогда не попадают в браузер.** Каждый ключ используется только в серверных маршрутах.
- **Тяжёлая графика загружается позже.** 3D-сцены, шейдеры и модель для веб-камеры подключаются только когда видны, и у каждой анимации есть версия с уменьшенным движением.
- **Приватность по умолчанию.** Никаких cookie и журналов IP. Посещения считаются анонимными суммами за день, аналитика работает без cookie.

<a name="highlights"></a>
## Главное

**Страницы**

| Страница | Что там |
|---|---|
| **Главная** `/` | Маскот, следящий за курсором, ASCII-тор, который можно вращать, орбита технологий и избранные работы |
| **Обо мне** `/about` | Профиль, карьерная хронология, магнитная бегущая строка с подсветкой и 3D-глобус с меткой на Джамшедпуре |
| **Проекты** `/projects` | Пронумерованные карточки-«экспонаты»: скриншоты в наклонённом 3D-окне браузера, которое выпрямляется при наведении, подсветка за курсором, неоновая рамка, роль и задача |
| **Профили программиста** `/developer` | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio, daily.dev и GitHub с решёнными задачами и сериями **в реальном времени**, значками и годовыми итогами |
| **Дашборд** `/dashboard` | Время программирования из WakaTime, статистика Codolio, активность на GitHub и анонимный трафик сайта |
| **Uses** `/uses` | Рабочее место и лист **отклеивающихся WebGL-стикеров** для каждого устройства с рукописными подписями |
| **Gesture Lab** `/gestures` | Двигайте, вращайте и масштабируйте 3D-фигуры руками через веб-камеру (MediaPipe, полностью в браузере) |
| **Блог** `/blog` | Статьи в Markdown с RSS-лентой |
| **Гостевая книга** `/guestbook` | Форма в стиле плаката; сообщения приходят в конвертах авиапочты, у которых при открытии ломается сургучная печать |
| **Терминал** `/terminal` | Исследуйте сайт, вводя команды |
| **Контакты** `/contact` | Форма, отправляющая письмо владельцу, качающийся 3D-бейдж на ленте и карта города |
| **Explore** `/explore`, **Граф сайта** `/graph` | Все страницы в сетке бенто и в виде кликабельного созвездия |
| А также | Галерея генеративного искусства, игры, цитаты, приватность, условия и офлайн-страница |

**По всему сайту**

- **Палитра команд** (<kbd>Ctrl</kbd> + <kbd>K</kbd>) для перехода куда угодно и горячие клавиши `G` плюс буква
- **ИИ-чат-бот** (Groq), отвечающий на вопросы о Танмое; открывается 3D-питомцем
- **Работает офлайн** после первого визита благодаря service worker и списку сохранённых страниц
- **Синтезированные звуки и музыка** (Web Audio, без аудиофайлов), контекстный курсор, анимированный фавикон и переходы между страницами
- **Подвал** с текущим треком из ListenBrainz, временем и погодой в Джамшедпуре и живой углеродной оценкой страницы
- **Оповещения владельцу в Slack**: сообщения из формы, записи гостевой книги, скачивания резюме, злоупотребления чат-ботом и ошибки сервера или браузера

<a name="tech-stack"></a>
## Технологии

| Область | Инструменты |
|---|---|
| Фреймворк | [Next.js 16](https://nextjs.org) (App Router, Turbopack, React Server Components), [React 19](https://react.dev) |
| Язык | TypeScript (strict), проверка типов нативным компилятором TypeScript 7 |
| Стили | [Tailwind CSS 4](https://tailwindcss.com), дизайн-токены в `globals.css`; шрифты Syne, Geist, Geist Mono, Instrument Serif |
| Анимация и графика | GSAP, Motion, three.js (React Three Fiber и drei), OGL, Paper Shaders, Lenis, WebGL2 |
| API браузера | Отслеживание рук MediaPipe, Web Audio, Service Worker, View Transitions, IntersectionObserver |
| Данные и сервисы | Firestore (REST), Resend, Groq, WakaTime, Codolio, daily.dev Public API, ListenBrainz, Open-Meteo, Umami, Slack |
| Качество | ESLint 9 с jsx-a11y, Playwright + axe-core, проверка ссылок, GitHub Actions, Dependabot |
| Хостинг | Vercel |

Полный список с назначением каждого пакета: [docs/PACKAGES.md](docs/PACKAGES.md).

<a name="architecture"></a>
## Архитектура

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

- **Рендеринг.** Страницы по возможности являются Server Components; интерактивные и тяжёлые части — клиентские компоненты с отложенной загрузкой. Страницы с живыми цифрами используют ISR (`revalidate`): отдаются из кэша и обновляются в фоне.
- **Слой API.** Каждый внешний вызов проходит через маршрут в `src/app/api`, проверяет входные данные, выполняется с таймаутом (`AbortSignal.timeout`) и ограничением частоты запросов по IP, а при недоступности сервиса возвращает разумную замену.
- **Работа после ответа.** Уведомления в Slack выполняются в `after()` из Next и никогда не замедляют посетителя.
- **Хранение.** В Firestore лежат только записи гостевой книги и анонимные дневные счётчики посещений; всё остальное — файлы в репозитории (`src/data`, `content/blog`, `public`).

Подробнее в [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) и [docs/API.md](docs/API.md).

<a name="project-structure"></a>
## Структура проекта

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

Дерево с комментариями — в [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md).

<a name="getting-started"></a>
## Быстрый старт

**Требования:** Node.js **22** (см. `.nvmrc`) и npm.

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

- При первом визите в сессии браузера проигрывается интро. Добавьте `?boot=off` к любому адресу, чтобы пропустить его, или `?boot=on`, чтобы посмотреть снова.
- Не запускайте `npm run build`, пока работает `npm run dev`: оба пишут в `.next`. Во время разработки используйте `npm run typecheck`.
- Service worker (офлайн-режим) регистрируется только в продакшен-сборках.

Пошаговая установка и частые проблемы: [docs/INSTALLATION.md](docs/INSTALLATION.md) и [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md).

<a name="environment-variables"></a>
## Переменные окружения

Все переменные необязательны. Локально храните их в `.env.local`, в продакшене — в настройках хостинга. Никогда не коммитьте реальные значения.

| Переменная | Включает |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Канонические URL, карту сайта, ленту и карточки для соцсетей. В продакшене — боевой домен |
| `GROQ_API_KEY` | Ответы чат-бота |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | Отправку писем из формы обратной связи |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | Гостевую книгу и анонимный счётчик посещений (без них — в памяти) |
| `WAKATIME_API_KEY` | Время программирования на дашборде |
| `LISTENBRAINZ_USERNAME` | «Сейчас играет» в подвале |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | Аналитику без cookie |
| `SLACK_WEBHOOK_URL` | Оповещения владельцу в Slack |
| `DAILY_DEV_TOKEN` | Карточку daily.dev на `/developer` |

Что делает каждая переменная и что будет без неё: [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md).

<a name="scripts"></a>
## Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | Сервер разработки с Turbopack на порту 3000 |
| `npm run build` / `npm run start` | Продакшен-сборка и сервер |
| `npm run typecheck` | Проверка типов (`tsc --noEmit`) |
| `npm run lint` | ESLint, включая правила доступности |
| `npm run test:e2e` | Тесты Playwright + axe (задайте `BASE_URL`, чтобы проверить развёрнутый сайт) |
| `npm run check:links` | Проверяет все внутренние и внешние ссылки |
| `npm run analyze` | Анализ продакшен-бандла |
| `npm run uses:stickers` | Пересобирает стикеры `/uses` и `src/data/uses.json` из `public/uses/` |

<a name="editing-content"></a>
## Редактирование контента

Большая часть контента — обычные данные, поэтому для обновления сайта редко нужно трогать компоненты.

| Что изменить | Где |
|---|---|
| Имя, био, соцсети, навыки, опыт, **проекты** | `src/data/site.ts` (скриншоты в `public/projects/`) |
| Статьи блога | Добавьте `content/blog/<slug>.md` с front matter |
| Профили программиста и их изображения | `src/data/developer.ts`, изображения в `public/developer/` |
| Вещи на `/uses` | Положите `Company - Item.webp` в `public/uses/` и запустите `npm run uses:stickers` |
| Резюме | Замените `public/resume.pdf` (кнопки скачивания появляются, только если файл есть) |
| Заголовки, описания и карта сайта | `src/config/seo.ts` (единый реестр для всех маршрутов) |

<a name="quality"></a>
## Качество, тесты и CI

- **Типобезопасность:** строгий TypeScript во всём приложении и API-маршрутах.
- **Линтинг:** ESLint с правилами Next.js и `jsx-a11y`.
- **End-to-end-тесты:** Playwright прогоняет axe-core на каждой странице карты сайта, а также проверяет ссылку пропуска, видимость фокуса, альтернативный текст, горячие клавиши, офлайн-режим, Slack и Codolio.
- **Непрерывная интеграция:** `.github/workflows/ci.yml` при каждом пуше в `main` и каждом pull request выполняет установку, проверку типов, линтинг и продакшен-сборку.
- **Зависимости:** Dependabot открывает pull request'ы с обновлениями npm-пакетов и GitHub Actions.

См. [docs/TESTING.md](docs/TESTING.md).

<a name="security"></a>
## Безопасность и приватность

- **Секреты** хранятся только в переменных окружения и читаются только на сервере. Файлы `.env` исключены из git.
- **Проверка входных данных** на каждой границе API (типы, длины, допустимые значения), всё отправляемое по почте экранируется как HTML.
- **Ограничение частоты** по IP: чат — 12 запросов в минуту; форма и гостевая книга — 3 за 10 минут, ответ `429` с `Retry-After`.
- **Таймауты** на каждом исходящем вызове, чтобы медленный сервис быстро завершался ошибкой.
- **Заголовки:** строгая Content-Security-Policy, где каждый внешний хост указан с назначением, а также `nosniff`, `Referrer-Policy`, защита от встраивания во фреймы и ограниченная `Permissions-Policy`.
- **Приватность:** без cookie, без хранения IP, анонимные посещения, аналитика без cookie, а персональные данные удаляются из ответов сторонних API ещё на сервере.
- **Ответственное раскрытие:** [`/.well-known/security.txt`](public/.well-known/security.txt).

Подробности: [docs/SECURITY.md](docs/SECURITY.md). Что сообщается посетителям: страница `/privacy` на сайте.

<a name="accessibility"></a>
## Доступность, производительность и SEO

- **Доступность:** ссылка пропуска, видимый фокус, альтернативный текст у каждого изображения, подписанные элементы управления и версия с уменьшенным движением для каждой анимации; всё автоматически проверяется axe. См. [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md).
- **Производительность:** серверный рендеринг, кэшированные живые данные, `next/image` (AVIF/WebP), отложенное подключение 3D и WebGL и ограниченное число WebGL-контекстов. См. [docs/PERFORMANCE.md](docs/PERFORMANCE.md).
- **SEO:** метаданные для каждого маршрута из единого реестра, структурированные данные JSON-LD (Person, WebSite, коллекции, статьи), карта сайта, RSS-лента, динамические Open Graph-изображения на `/og` и `llms.txt` для ИИ-инструментов. См. [docs/SEO.md](docs/SEO.md).

<a name="deployment"></a>
## Развёртывание

Сайт разворачивается на **Vercel** из GitHub: каждый пуш в `main` уходит в продакшен, каждый pull request получает адрес предпросмотра. Отдельный workflow для деплоя не нужен.

1. Импортируйте репозиторий в Vercel (фреймворк: Next.js, Node.js 22).
2. Добавьте переменные окружения из таблицы выше для Production и Preview.
3. Добавьте домен `tanmoydas.runs-on.dev` и создайте DNS-запись, которую покажет Vercel.

Полное руководство, чек-лист релиза и откат: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

<a name="documentation"></a>
## Документация

Папка [`docs/`](docs/README.md) — основной источник сведений о работе сайта (на английском).

| Тема | Документы |
|---|---|
| Продукт | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| Разработка | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| Дизайн | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| Эксплуатация | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| Качество | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| Проект | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

ИИ-агентам для программирования сначала нужно прочитать [`AGENTS.md`](AGENTS.md).

<a name="contributing"></a>
## Участие в разработке

Это личное портфолио, но сообщения об ошибках и небольшие точечные pull request'ы приветствуются. Сначала прочитайте [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md): именование веток, чек-лист проверки (типы, обе темы, телефон и компьютер, уменьшенное движение) и шаблон pull request.

<a name="connect"></a>
## Связаться

Напишите, подпишитесь или посмотрите, что я сейчас практикую.

**Соцсети**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**Профили программиста**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

Хотите написать? Воспользуйтесь [формой обратной связи](https://tanmoydas.runs-on.dev/contact).

<a name="credits"></a>
## Благодарности

- **Компоненты:** [Aceternity UI](https://ui.aceternity.com), [React Bits](https://reactbits.dev) (Sticker Peel и другие), Originkit (*Single Glass Keyboard*), Kokonut UI
- **Эффекты:** [Paper Shaders](https://shaders.paper.design) для навигационной панели из жидкого металла
- **Отслеживание рук:** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **Данные:** [Codolio](https://codolio.com), [daily.dev](https://daily.dev), [WakaTime](https://wakatime.com), [ListenBrainz](https://listenbrainz.org), [Open-Meteo](https://open-meteo.com)
- **Карты:** © участники [OpenStreetMap](https://www.openstreetmap.org/copyright)
- **Оценка углеродного следа:** [CO2.js](https://www.thegreenwebfoundation.org/co2-js/) от The Green Web Foundation

<a name="license"></a>
## Лицензия

Исходный код распространяется по [лицензии MIT](LICENSE). © 2026 Tanmoy Das.

Личный контент (тексты, фотографии, резюме, иллюстрации и аватар) не входит в лицензию кода; пожалуйста, не используйте его без разрешения. См. [docs/LICENSE.md](docs/LICENSE.md).

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · Сделано в Джамшедпуре

</div>
