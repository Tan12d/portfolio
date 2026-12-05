import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { indexableRoutes } from "@/config/seo";
import { getPosts } from "@/lib/blog";

/** Every page in the sitemap: the route registry plus each blog post. */
const pages = [...indexableRoutes.map(([, r]) => r.path), ...getPosts().map((p) => `/blog/${p.slug}`)];

// Skip the once-per-session intro so every test starts on the page itself.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("td-booted", "1"));
});

/** Findings reviewed and kept on purpose. Each needs a reason. */
const ACCEPTED: { rule: string; target: string; path?: string; why: string }[] = [
  {
    rule: "label-content-name-mismatch",
    target: ".lp-env",
    why: "Guestbook envelopes show a decorative stamp, price and postmark; 'Open the message from <name>' is the useful name.",
  },
  {
    rule: "color-contrast",
    target: ".mx-sticker-a",
    path: "/contact",
    why: "Decorative 'namaste' sticker, aria-hidden; WCAG 1.4.3 exempts pure decoration.",
  },
  {
    rule: "color-contrast",
    target: ".text-accent",
    path: "/about",
    why: "False positive: lime on black under the cursor lens; axe ignores the CSS mask and measures against the white lens layer.",
  },
];
const accepted = (rule: string, target: string, path: string) =>
  ACCEPTED.some((a) => a.rule === rule && target.includes(a.target) && (!a.path || a.path === path));

for (const path of pages) {
  test(`axe: ${path} has no serious or critical WCAG A/AA issues`, async ({ page }) => {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await page.locator("main#main").waitFor();
    await page.waitForTimeout(1500); // let client widgets mount
    // Show scroll-reveal content in its final state: axe would otherwise measure contrast on half-faded text.
    await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}.reveal{opacity:1!important;transform:none!important}" });
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const blocking = violations
      .filter((v) => v.impact === "serious" || v.impact === "critical")
      .map((v) => ({ ...v, nodes: v.nodes.filter((n) => !accepted(v.id, n.target.join(" "), path)) }))
      .filter((v) => v.nodes.length);
    const report = blocking.map((v) => `${v.impact} ${v.id}: ${v.help}\n    ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join("\n    ")}`);
    expect(report, report.join("\n")).toEqual([]);
  });
}

test("skip link is the first tab stop and jumps to the main content", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("keyboard focus is visible", async ({ page }) => {
  await page.goto("/about");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  expect(outline).not.toBe("none");
});

test("images have alt text (empty only when decorative)", async ({ page }) => {
  for (const path of ["/projects", "/gallery"]) {
    await page.goto(path);
    await page.locator("main#main").waitFor();
    expect(await page.locator("img:not([alt])").count(), `${path} has <img> without alt`).toBe(0);
  }
});
