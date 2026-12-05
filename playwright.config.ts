import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end and accessibility checks. `npm run test:e2e` reuses a running `npm run dev`,
 * or starts one. Locally it drives the installed Chrome (no browser download); CI uses
 * Playwright's own Chromium (`npx playwright install chromium`).
 */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 120_000, // dev compiles each page on first visit
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    ...devices["Desktop Chrome"],
    channel: process.env.CI ? undefined : "chrome",
    // Animations at rest, so axe sees the final colours and nothing mid-fade.
    reducedMotion: "reduce",
  },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "npm run dev:raw", url: "http://localhost:3000", reuseExistingServer: true, timeout: 180_000 },
});
