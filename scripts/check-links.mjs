#!/usr/bin/env node
/**
 * Sitemap and broken-link check, no dependencies.
 *   node scripts/check-links.mjs [baseUrl]   (default http://localhost:3000)
 *
 * 1. Reads /sitemap.xml and fetches every page on baseUrl (sitemap hosts are swapped for baseUrl,
 *    so it also works against a dev server).
 * 2. Each page must answer 200 and carry a canonical whose path matches its own path.
 * 3. Every internal href/src found on those pages must answer below 400.
 * Exits 1 on any failure. External links are not checked (rate limits, flaky third parties).
 */
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const failures = [];
const fail = (msg) => { failures.push(msg); console.log(`  ✗ ${msg}`); };

async function get(path) {
  try {
    const r = await fetch(base + path, { redirect: "follow", signal: AbortSignal.timeout(60_000) });
    return { status: r.status, text: (r.headers.get("content-type") || "").includes("html") ? await r.text() : "" };
  } catch (e) {
    return { status: 0, text: "", error: e.message };
  }
}

/** Runs fn over items with a small worker pool (dev servers compile pages one at a time). */
async function pool(items, size, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
}

export const pathOf = (u) => { const x = new URL(u, "http://x"); return x.pathname.replace(/(.)\/$/, "$1"); };
export const internalRefs = (html) =>
  [...html.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)].map((m) => m[1]).filter((p) => !p.startsWith("//") && !p.startsWith("/_next/"));

async function main() {
  console.log(`Checking ${base}`);
  const sm = await fetch(`${base}/sitemap.xml`, { signal: AbortSignal.timeout(60_000) }).then((r) => r.text()).catch(() => "");
  const pages = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => pathOf(m[1]));
  if (!pages.length) { console.error("No URLs in /sitemap.xml. Is the server running?"); process.exit(1); }
  console.log(`Sitemap: ${pages.length} pages`);

  const links = new Set();
  await pool(pages, 3, async (p) => {
    const { status, text, error } = await get(p);
    if (status !== 200) return fail(`${p} → ${status || error}`);
    const canonical = text.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)?.[1];
    if (!canonical) fail(`${p} has no canonical`);
    else if (pathOf(canonical) !== p) fail(`${p} canonical points to ${canonical}`);
    internalRefs(text).forEach((l) => links.add(l));
    console.log(`  ✓ ${p}`);
  });

  // The Explore page links to a missing page on purpose, to show off the 404.
  const INTENDED_404 = ["/this-page-does-not-exist"];
  const toCheck = [...links].filter((l) => !pages.includes(pathOf(l)) && !INTENDED_404.includes(l) && !l.startsWith("/api/"));
  console.log(`Internal links and assets: ${toCheck.length} more`);
  await pool(toCheck, 4, async (l) => {
    const { status, error } = await get(l);
    if (!status || status >= 400) fail(`${l} → ${status || error}`);
  });

  console.log(failures.length ? `\n${failures.length} problem(s)` : "\nAll good");
  process.exit(failures.length ? 1 : 0);
}

// Self-check of the two parsers, then run.
console.assert(pathOf("https://a.dev/blog/") === "/blog" && pathOf("https://a.dev/") === "/", "pathOf");
console.assert(internalRefs(' href="/a#x" src="/b.png" href="//cdn" href="/_next/x" href="https://e"').join() === "/a,/b.png", "internalRefs");
main();
