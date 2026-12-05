import type { Instrumentation } from "next";

/**
 * Server error alerts: Next.js calls this for any uncaught error in a page, layout or API route.
 * Posts to Slack (if SLACK_WEBHOOK_URL is set), production only, at most once per 10 minutes for
 * the same error on the same path.
 */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NODE_ENV !== "production") return;
  const { notifySlackThrottled, slackEscape } = await import("@/lib/slack");
  const e = err as Error & { digest?: string };
  const message = String(e?.message ?? err).slice(0, 300);
  const path = request.path.split("?")[0];
  await notifySlackThrottled(
    `error:${path}:${message.slice(0, 80)}`,
    `:rotating_light: *Server error* on \`${slackEscape(request.method)} ${slackEscape(path)}\` (${context.routeType})\n>${slackEscape(message)}${e?.digest ? `\nDigest: ${slackEscape(e.digest)} (search your host's logs for it)` : ""}`,
  );
};
