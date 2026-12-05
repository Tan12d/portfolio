import { expect, test } from "@playwright/test";

// The service worker only registers in production: run with BASE_URL pointing at `next start` (see docs/TESTING.md).
test.skip(!process.env.BASE_URL, "needs a production build (set BASE_URL)");

test("site works offline after one visit", async ({ page, context }) => {
  await page.addInitScript(() => sessionStorage.setItem("td-booted", "1"));
  await page.goto("/");
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  // Visit a couple of pages online so they get saved.
  await page.goto("/about"); await page.locator("main#main").waitFor();
  await page.goto("/quotes"); await page.locator("main#main").waitFor();
  await page.waitForTimeout(1500);
  console.log("caches:", JSON.stringify(await page.evaluate(async () => {
    const out: Record<string, number> = {};
    for (const k of await caches.keys()) out[k] = (await (await caches.open(k)).keys()).length;
    return out;
  })));

  await context.setOffline(true);

  await page.goto("/about");
  await expect(page.locator("h1")).toBeVisible();
  console.log("offline /about h1:", (await page.locator("h1").first().innerText()).replace(/\s+/g, " "));

  await page.goto("/gallery"); // never visited
  await expect(page.getByRole("heading", { name: "You're offline." })).toBeVisible();
  await expect(page).toHaveURL(/\/offline\?from=%2Fgallery$/);
  await expect(page.getByText("You tried to open /gallery.")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Saved pages" }).getByRole("link", { name: "Quotes" })).toBeVisible({ timeout: 15_000 });
  const saved = await page.getByRole("navigation", { name: "Saved pages" }).getByRole("link").allInnerTexts();
  console.log("offline page lists:", saved.join(", "));
  await page.screenshot({ path: "C:/Users/User/AppData/Local/Temp/claude/7e0b5eb5ec0ce0f0/fc3f9ecc-9d8b-4e31-bcc6-b8d49a0f6569/scratchpad/offline.png" });

  await page.getByRole("navigation", { name: "Saved pages" }).getByRole("link", { name: "Quotes" }).click();
  await expect(page.locator(".qt-stage")).toBeVisible();
  console.log("offline link to /quotes works");
  await context.setOffline(false);
});
