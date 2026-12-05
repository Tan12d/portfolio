import { after } from "next/server";
import { clientIp } from "@/lib/rate-limit";
import { notifySlack } from "@/lib/slack";
import { RESUME_URL } from "@/lib/resume";

const FROM = new Set(["home", "about", "footer"]);
// Pings per visitor: the download itself is never limited, only the Slack message.
const pinged = new Map<string, number>();
const WINDOW = 10 * 60_000;

/**
 * GET /api/resume?from=home : sends a Slack ping, then redirects to the PDF.
 * A plain link (no JavaScript needed); robots.txt already keeps crawlers out of /api/.
 * shortcut: the ping limit is per server instance, in memory; fine for a portfolio.
 */
export function GET(req: Request) {
  const from = new URL(req.url).searchParams.get("from") ?? "";
  const key = clientIp(req);
  const now = Date.now();
  if (FROM.has(from) && (pinged.get(key) ?? 0) < now - WINDOW) {
    pinged.set(key, now);
    if (pinged.size > 5000) pinged.clear();
    after(() => notifySlack(`:page_facing_up: Someone downloaded your resume (from the ${from} ${from === "footer" ? "link" : "page"}).`));
  }
  // Relative Location: the browser resolves it against the address it used. req.url can carry the
  // bind host instead (http://0.0.0.0:3000 under `next dev --hostname 0.0.0.0`), which browsers can't open.
  return new Response(null, { status: 302, headers: { Location: RESUME_URL } });
}
