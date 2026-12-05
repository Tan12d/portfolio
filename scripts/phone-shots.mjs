// Captures the home page for the foldable phone on the home page (PhonePreview / GlassPhoneDuo):
// public/phone/screen.jpg (inner display, 2670:1878) and public/phone/cover.jpg (outer display, 1398:2034).
// Needs the site running: `npm run dev` (or start), then `npm run phone-shots` (BASE_URL to override).
import { chromium } from "@playwright/test";
import fs from "node:fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const SHOTS = [
  { file: "public/phone/screen.jpg", width: 890, height: 626 }, // 2x = 1780 x 1252
  { file: "public/phone/cover.jpg", width: 466, height: 678 }, // 2x = 932 x 1356
];

fs.mkdirSync("public/phone", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
for (const { file, width, height } of SHOTS) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, colorScheme: "dark" });
  // No boot intro, no pop-ups; visits, welcome pings and analytics are not sent.
  await page.route(/\/api\/(visits|welcome|client-error)/, (r) => (r.request().method() === "POST" ? r.fulfill({ status: 204 }) : r.continue()));
  await page.goto(`${BASE}/?boot=off`, { waitUntil: "networkidle", timeout: 120000 });
  // hide the chat pet, the voice hint and Next's dev badge
  await page.addStyleTag({ content: '[data-chatbot], [aria-labelledby="voice-guide-title"], nextjs-portal { display: none !important; }' });
  await page.waitForTimeout(2500); // let the hero's entrance animations settle
  await page.screenshot({ path: file, type: "jpeg", quality: 88 });
  await page.close();
  console.log("wrote", file);
}
await browser.close();
