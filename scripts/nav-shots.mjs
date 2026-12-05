/**
 * Screenshots of real pages for the navbar Work menu: opens each page on the running dev server
 * (dark theme, intro skipped), captures the top of the page and writes public/nav/<name>.webp.
 * Run with `npm run dev` going, after a page's look changes:
 *   npm run nav:shots
 */
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const BASE = process.env.SHOTS_BASE ?? "http://localhost:3000";
// `el`: capture that element instead of the top of the page (the dashboard's flip board says little).
const PAGES = { projects: { path: "/projects" }, dashboard: { path: "/dashboard", el: "main section.card" }, blog: { path: "/blog" } };

mkdirSync("public/nav", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, colorScheme: "dark", reducedMotion: "reduce" });
await page.addInitScript(() => {
  sessionStorage.setItem("td-booted", "1");
  localStorage.setItem("portfolio-theme", "dark");
});
for (const [name, { path, el }] of Object.entries(PAGES)) {
  await page.goto(`${BASE}${path}?boot=off`, { waitUntil: "networkidle", timeout: 300_000 });
  // A route compiling for the first time shows its loading skeleton; wait for the real content.
  await page.waitForFunction(() => !document.querySelector("main .skeleton"), null, { timeout: 180_000 }).catch(() => {});
  await page.waitForTimeout(12_000); // let live data, fonts, reveal animations and the dashboard flip board settle
  // Hide the floating chrome (navbar, dock, chat pet, scroll blur, dev overlay); keep the fixed background (negative z-index).
  await page.evaluate(() => {
    document.querySelector("nextjs-portal")?.remove();
    for (const el of document.querySelectorAll("body *")) {
      const s = getComputedStyle(el);
      if (s.position === "fixed" && !(parseInt(s.zIndex) < 0)) el.style.visibility = "hidden";
    }
  });
  const png = el ? await page.locator(el).first().screenshot() : await page.screenshot();
  await sharp(png).resize(640, 400, { fit: "cover", position: "top" }).webp({ quality: 78 }).toFile(`public/nav/${name}.webp`);
  console.log(`public/nav/${name}.webp`);
}
await browser.close();
