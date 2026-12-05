# SEO, GEO, AEO and AI discoverability

How the site makes itself findable and accurately understood by search engines, answer engines
and LLM tools. The rule behind all of it: **only true, visible content, written once in config.**
Nothing here guarantees rankings, indexing or AI citations; it removes the obstacles.

## Where things live

| File | Role |
|---|---|
| `src/config/person.ts` | The entity: name, title, short and long bio, location, skills, interests, profile links (`sameAs`), FAQ copy |
| `src/config/seo.ts` | Route registry (title, description, priority, change frequency, `index`), locale, robots policy and the named crawler list |
| `src/data/site.ts` | Base values the config reads (name, role, socials, stack, projects). `url` uses `NEXT_PUBLIC_SITE_URL`, falling back to the live domain in production builds |
| `src/lib/seo/url.ts` | `baseUrl`, `absoluteUrl()`, `ogImagePath()` |
| `src/lib/seo/metadata.ts` | `pageMetadata(key)` / `buildMetadata()`: title, description, canonical, RSS alternate, Open Graph, X card, robots |
| `src/lib/seo/structured-data.ts` | JSON-LD builders linked by `@id`: Person, WebSite, WebPage, ProfilePage, CollectionPage, ContactPage, BreadcrumbList, Blog, BlogPosting, ItemList of CreativeWork / SoftwareSourceCode / VisualArtwork |
| `src/lib/content/public.ts` | Drops `{{placeholder}}` entries so machines never read template text |
| `src/lib/content/llms.ts` | Builds `/llms.txt` and `/llms-full.txt` from the same config |
| `src/components/seo/JsonLd.tsx` | Server-rendered `<script type="application/ld+json">` (escapes `<`) |
| `src/components/seo/Breadcrumbs.tsx` | Visible breadcrumb trail; pair with `breadcrumbNode()` using the same crumbs |
| `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts` | `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` |
| `app/feed.xml/route.ts` | RSS 2.0 feed with full post text |
| `app/llms.txt/route.ts`, `app/llms-full.txt/route.ts` | LLM-readable site map and full curated content |
| `app/og/route.tsx` | 1200×630 social image per page (`/og?title=…&kicker=…`) |
| `next.config.ts` | Permanent redirects (`/home`, `/work`, `/posts/*`, `/rss`, `/feed`) |

## What each page gets
- **Metadata:** unique title (`About · Tanmoy Das`) and 120–160 character description, self-referencing canonical on the live domain, Open Graph (url, site name, `en_IN`, image), X `summary_large_image` with `twitter:creator`, RSS alternate link. The root layout sets no canonical, so a page that forgets metadata can't claim to be `/`.
- **Client-component pages** (contact, dashboard, games, guestbook, terminal) get metadata and JSON-LD from a `layout.tsx` in their folder.
- **JSON-LD:** the root layout emits `WebSite` + `Person` once; each page adds its own node and points at them by `@id` (`https://…/#person`).
  - Home: `WebPage` (about / mainEntity = Person)
  - About: `ProfilePage`; the page also shows a visible facts list and five Q&As (from `faq` in person.ts)
  - Projects: `CollectionPage` + `ItemList` (`SoftwareSourceCode` when a repo URL is known, else `CreativeWork`)
  - Blog: `CollectionPage` + `Blog` with its posts
  - Blog post: `WebPage` + `BlogPosting` (dates, word count, reading time, keywords) + `BreadcrumbList` matching the visible breadcrumbs
  - Gallery: `CollectionPage` + `ItemList` of `VisualArtwork`
  - Contact: `ContactPage`; every other page: `WebPage`
- **404:** real 404 status, `noindex`, title "Page not found", no canonical.

## Deliberate choices
- **No FAQPage schema.** Google only shows FAQ rich results for well-known government and health sites; the Q&A is still visible, crawlable HTML.
- **No HowTo schema.** Google retired HowTo rich results, and no page is a step-by-step guide.
- **Breadcrumb markup only where breadcrumbs are visible** (blog posts). Top-level pages are one level deep.
- **No hreflang:** the site is English only (`<html lang="en">`). Add `alternates.languages` in `buildMetadata()` if translations arrive.
- **No blog pagination yet:** one post. When the list grows past ~12, add `/blog/page/[n]` with self-canonicals (not canonical to page 1).
- **No `keywords` meta:** search engines ignore it.
- **All crawlers allowed**, including AI search and training bots, because the site is public and meant to be found. To opt out of AI *training* only, set `allow: false` on GPTBot, ClaudeBot, Google-Extended, Applebot-Extended and CCBot in `src/config/seo.ts`.
- **Placeholders stay private:** `{{Project name}}` style entries in `site.ts` still show on the page for the owner to replace, but are skipped in JSON-LD, the llms files and the feed.

## Writing content
- **Blog front matter:** `title`, `date` (YYYY-MM-DD), `summary` (aim for 120–160 characters; it becomes the meta description), optional `updated`, `tags` (comma separated), `cover` (a local image path like `/blog/<slug>/cover.webp`, the card background on /blog; without it the card shows the tags as large type), `draft: true`.
- Use `##` / `###` headings that say what the section answers; they get ids (`#principles`) so answers can be linked and cited.
- **Projects:** fill the optional `repo`, `live`, `year`, `role` and `challenge` fields in `src/data/site.ts`; they flow into JSON-LD and `/llms-full.txt`.
- **New page:** add an entry to `routes` in `src/config/seo.ts`, then `export const metadata = pageMetadata("key")` (in a `layout.tsx` if the page is a client component) and render `<JsonLd data={graph(routePageNode("key"))} />`. The sitemap and llms files pick it up automatically.

## Optional env vars
`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` render the Search Console / Bing Webmaster ownership tags when set (or verify by DNS instead).

## Validation checklist
Run these against the deployed site after each release.

- [ ] **Type check:** `npx tsc --noEmit -p .`
- [ ] **Sitemap** opens and lists only `https://tanmoydas.runs-on.dev/...` URLs: `/sitemap.xml`
- [ ] **robots.txt** opens, disallows only `/api/`, links the sitemap
- [ ] **llms.txt / llms-full.txt** open as plain text and contain no `{{` placeholders
- [ ] **RSS** validates at https://validator.w3.org/feed/
- [ ] **Canonicals and uniqueness:** every page has a self-canonical and a unique title and description
- [ ] **Structured data:** test home, about, projects, blog, a post and gallery at https://search.google.com/test/rich-results and https://validator.schema.org/
- [ ] **Social previews:** check a few URLs in a link-preview tool; `/og?title=Test` renders an image
- [ ] **Lighthouse** (Chrome DevTools, mobile): SEO 100; judge Performance on the production build, not dev
- [ ] **Broken links and canonicals:** `node scripts/check-links.mjs https://tanmoydas.runs-on.dev` (no install needed)
- [ ] **Crawlable without JS:** disable JavaScript and confirm headings, About facts and post text are present
- [ ] **Redirects:** `/home`, `/work`, `/rss` answer 308
- [ ] **Search Console / Bing Webmaster:** submit `/sitemap.xml`; watch Page indexing and Enhancements

Last local run (21 Nov 2026, dev server): all 16 routes had unique titles and descriptions, self-canonicals and parseable JSON-LD; the 404 had noindex and no canonical; redirects returned 308. Lighthouse SEO scored 100 on `/about` and `/blog/hello-world`.
