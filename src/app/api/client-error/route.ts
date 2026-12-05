import { after } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { notifySlackThrottled, slackEscape } from "@/lib/slack";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

/**
 * POST /api/client-error: a page crashed in a visitor's browser (sent by lib/report-error.ts).
 * Same-origin only, 5 reports per visitor per 10 minutes, and each distinct error alerts Slack at
 * most once per 10 minutes. Answers 204 whatever happens, so it reveals nothing.
 */
export async function POST(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return new Response(null, { status: 403 });
  const limited = rateLimit(req, "client-error", 5, 10 * 60_000);
  if (limited) return limited;

  const b = await req.json().catch(() => ({}));
  const message = str(b.message, 300), path = str(b.path, 200), browser = str(b.browser, 160);
  const boundary = b.boundary === "root" ? "root" : "page";
  // Errors with a digest came from the server and were already reported by src/instrumentation.ts.
  if (!message || !path.startsWith("/") || b.digest) return new Response(null, { status: 204 });

  after(() =>
    notifySlackThrottled(
      `client:${boundary}:${path}:${message.slice(0, 80)}`,
      `:boom: *Browser crash* on \`${slackEscape(path)}\` (${boundary === "root" ? "whole site, root layout" : "page area"})\n>${slackEscape(message)}${browser ? `\nBrowser: ${slackEscape(browser)}` : ""}`,
    ),
  );
  return new Response(null, { status: 204 });
}
