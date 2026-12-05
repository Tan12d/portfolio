import { after } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { notifySlack, slackEnabled, slackEscape } from "@/lib/slack";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max) : "");
const DAY = 24 * 60 * 60_000;
// shortcut: per-instance memory, so a cold start forgets; fine for keeping a channel tidy.
const seen = new Map<string, number>();

/** Country from the host's geo header (Vercel or Cloudflare); no outside lookup, nothing stored. */
function country(req: Request) {
  const code = (req.headers.get("x-vercel-ip-country") || req.headers.get("cf-ipcountry") || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || code === "XX") return "";
  const flag = String.fromCodePoint(...[...code].map((c) => 0x1f1a5 + c.charCodeAt(0)));
  const name = new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  return `${flag} ${name}`;
}

/**
 * POST /api/welcome: someone who cloned the portfolio ran `npm run dev` for the first time and agreed
 * to say hi (scripts/welcome.mjs). Posts a Slack card with their name, OS, Node version, time and a
 * country guess. 5 requests per IP per hour; the same name from the same IP posts once a day.
 * Always answers 204 (or 429), so it reveals nothing about Slack or duplicates.
 */
export async function POST(req: Request) {
  const limited = rateLimit(req, "welcome", 5, 60 * 60_000);
  if (limited) return limited;

  const b = await req.json().catch(() => ({}));
  const name = str(b.name, 40);
  const os = str(b.os, 60), node = str(b.node, 20);
  if (!name || !slackEnabled()) return new Response(null, { status: 204 });

  const key = `${name.toLowerCase()}|${clientIp(req)}`;
  const now = Date.now();
  if (now - (seen.get(key) ?? 0) < DAY) return new Response(null, { status: 204 });
  seen.set(key, now);
  if (seen.size > 2000) for (const [k, t] of seen) if (now - t > DAY) seen.delete(k);

  const where = country(req);
  const time = new Date(now).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const field = (label: string, value: string) => ({ type: "mrkdwn", text: `*${label}*\n${value}` });
  const blocks = [
    { type: "header", text: { type: "plain_text", text: "👋 Someone cloned your portfolio", emoji: true } },
    { type: "section", text: { type: "mrkdwn", text: `*${slackEscape(name)}* just ran it for the first time.` } },
    {
      type: "section",
      fields: [
        field("OS", slackEscape(os || "unknown")),
        field("Node", slackEscape(node || "unknown")),
        field("Time (IST)", time),
        field("Country (guess)", where || "unknown"),
      ],
    },
    { type: "context", elements: [{ type: "mrkdwn", text: "Sent with their consent by `scripts/welcome.mjs`" }] },
  ];
  after(() => notifySlack(`👋 ${slackEscape(name)} ran your portfolio for the first time`, blocks));
  return new Response(null, { status: 204 });
}
