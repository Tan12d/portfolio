/**
 * Slack notifications through an incoming webhook (SLACK_WEBHOOK_URL, server only).
 * Off when the variable is missing. Never throws: a Slack outage must not break the form that
 * triggered it. Call it inside next/server `after()` so the visitor never waits on Slack.
 */
export const slackEnabled = () => Boolean(process.env.SLACK_WEBHOOK_URL);

/** Escapes visitor text so it can't inject mentions (<!channel>), links or formatting control. */
export const slackEscape = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

const sent = new Map<string, { at: number; skipped: number }>();

/**
 * Like notifySlack, but posts a given `key` at most once per `windowMs`. Repeats in between are
 * counted and reported with the next message, so an attack or an outage can't flood the channel.
 * shortcut: counts live in server memory per instance; fine for alerting, not for exact stats.
 */
export function notifySlackThrottled(key: string, text: string, windowMs = 10 * 60_000): Promise<void> {
  const now = Date.now();
  const e = sent.get(key);
  if (e && now - e.at < windowMs) {
    e.skipped++;
    return Promise.resolve();
  }
  const extra = e?.skipped ? `\n_+${e.skipped} more like this since the last alert_` : "";
  sent.set(key, { at: now, skipped: 0 });
  if (sent.size > 500) sent.clear();
  return notifySlack(text + extra);
}

/** `text` is the notification preview and fallback; `blocks` (Block Kit) is the card, when given. */
export async function notifySlack(text: string, blocks?: unknown[]): Promise<void> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return;
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, blocks, unfurl_links: false, unfurl_media: false }),
      signal: AbortSignal.timeout(5_000),
    });
    if (!r.ok) console.warn(`Slack webhook answered ${r.status}`);
  } catch (e) {
    console.warn("Slack webhook failed:", (e as Error).message);
  }
}
