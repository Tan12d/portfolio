import http from "node:http";
import type { AddressInfo } from "node:net";
import { expect, test } from "@playwright/test";
import { notifySlackThrottled, slackEscape } from "@/lib/slack";

test("alerts are throttled per kind and report what was skipped (fake webhook, no real Slack)", async () => {
  const got: string[] = [];
  const server = http.createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c)).on("end", () => { got.push(JSON.parse(body).text); res.end("ok"); });
  });
  await new Promise<void>((r) => server.listen(0, r));
  const saved = process.env.SLACK_WEBHOOK_URL;
  process.env.SLACK_WEBHOOK_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}/hook`;
  try {
    await notifySlackThrottled("t:a", "first", 300);
    await notifySlackThrottled("t:a", "dropped", 300);
    await notifySlackThrottled("t:a", "dropped", 300);
    await notifySlackThrottled("t:b", "other kind", 300);
    await new Promise((r) => setTimeout(r, 350));
    await notifySlackThrottled("t:a", "after window", 300);
    expect(got).toEqual(["first", "other kind", "after window\n_+2 more like this since the last alert_"]);
  } finally {
    process.env.SLACK_WEBHOOK_URL = saved;
    server.close();
  }
});

test("visitor text can't inject Slack mentions or links", () => {
  expect(slackEscape("<!channel> hi <https://evil.example|click> & bye")).toBe("&lt;!channel&gt; hi &lt;https://evil.example|click&gt; &amp; bye");
});

test("resume link redirects to the PDF", async ({ request }) => {
  const r = await request.get("/api/resume?from=home", { maxRedirects: 0 });
  expect(r.status()).toBe(302);
  expect(new URL(r.headers()["location"]).pathname).toBe("/resume.pdf");
  const pdf = await request.get("/api/resume?from=nowhere");
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
});
