/*
 * Offline support. Registered by components/ServiceWorker.tsx in production builds only.
 *
 * - Pages: network first, saved as you browse; offline you get the saved copy, or /offline.
 * - Build assets (/_next/static): cache first; their file names change on every deploy.
 * - Images, fonts, the resume and other public files: served from cache, refreshed in the background.
 * - Never cached: /api/*, other sites (analytics, maps, embeds), non-GET requests, RSC data requests.
 *
 * Bump VERSION to drop every old cache on the next visit.
 */
const VERSION = "v1";
const PAGES = `td-pages-${VERSION}`;
const ASSETS = `td-assets-${VERSION}`;
const PRECACHE_ASSETS = ["/manifest.webmanifest", "/icon.png"];
const MAX_PAGES = 40;
const MAX_ASSETS = 250;

/** Saves a page and every build file (/_next/static scripts and styles) its HTML references, so it can hydrate offline. */
async function precachePage(path, pages, assets) {
  const res = await fetch(path, { cache: "reload" });
  if (!cacheable(res)) return;
  const html = await res.clone().text();
  await pages.put(path, res);
  const files = [...new Set([...html.matchAll(/(?:src|href)="(\/_next\/static\/[^"?#]+)"/g)].map((m) => m[1]))];
  await assets.addAll(files);
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const [pages, assets] = await Promise.all([caches.open(PAGES), caches.open(ASSETS)]);
    await assets.addAll(PRECACHE_ASSETS);
    await Promise.all(["/", "/offline"].map((p) => precachePage(p, pages, assets)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("td-") && ![PAGES, ASSETS].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

/** Keeps a cache under `max` entries by dropping the oldest. */
async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - max)).map((k) => cache.delete(k)));
}

const cacheable = (res) => res && res.ok && res.type === "basic" && !res.redirected;

async function page(req) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(req);
    if (cacheable(res)) { cache.put(req, res.clone()); trim(PAGES, MAX_PAGES); }
    return res;
  } catch {
    const saved = await cache.match(req, { ignoreSearch: true });
    if (saved) return saved;
    // Redirect rather than serve /offline here: Next.js needs the URL to match the page it hydrates.
    const path = new URL(req.url).pathname;
    return path === "/offline" ? Response.error() : Response.redirect(`/offline?from=${encodeURIComponent(path)}`, 302);
  }
}

async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (cacheable(res)) { (await caches.open(ASSETS)).put(req, res.clone()); trim(ASSETS, MAX_ASSETS); }
  return res;
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(req);
  const fresh = fetch(req)
    .then((res) => { if (cacheable(res)) { cache.put(req, res.clone()); trim(ASSETS, MAX_ASSETS); } return res; })
    .catch(() => hit || Response.error());
  return hit || fresh;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // analytics, maps, embeds: straight to the network
  if (url.pathname.startsWith("/api/") || req.headers.get("RSC")) return; // live data; Next falls back to a full page load offline

  if (req.mode === "navigate") return event.respondWith(page(req));
  if (url.pathname.startsWith("/_next/static/")) return event.respondWith(cacheFirst(req));
  if (url.pathname.startsWith("/_next/image") || /\.(png|jpe?g|webp|avif|gif|svg|ico|woff2?|pdf|glb|mp3|json|webmanifest)$/.test(url.pathname))
    return event.respondWith(staleWhileRevalidate(req));
});
