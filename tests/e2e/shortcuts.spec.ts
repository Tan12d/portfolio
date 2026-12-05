import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("td-booted", "1"));
  await page.goto("/about");
  await page.locator("main#main").waitFor();
  await page.waitForTimeout(1500); // hydration
});

test("G then P opens Projects, G then H goes home", async ({ page }) => {
  await page.keyboard.press("g");
  await page.keyboard.press("p");
  await expect(page).toHaveURL(/\/projects$/, { timeout: 30_000 }); // dev compiles on first visit
  await page.locator("main#main").waitFor();
  await page.keyboard.press("g");
  await page.keyboard.press("h");
  await expect(page).toHaveURL(/\/$/, { timeout: 30_000 });
});

test("shortcuts don't fire while typing", async ({ page }) => {
  await page.keyboard.press("Control+k");
  const input = page.getByRole("combobox");
  await input.pressSequentially("gp");
  await expect(input).toHaveValue("gp");
  await expect(page).toHaveURL(/\/about$/);
});

test("palette shows the key hints and can turn shortcuts off", async ({ page }) => {
  await page.keyboard.press("Control+k");
  await expect(page.getByLabel("Shortcut: G then P")).toBeVisible();
  await page.getByRole("combobox").fill("shortcuts");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  await page.keyboard.press("g");
  await page.keyboard.press("p");
  await page.waitForTimeout(800);
  await expect(page).toHaveURL(/\/about$/);
});
