/**
 * Coding stats from WakaTime for the Dashboard (last 7 days).
 * Two calls in parallel: /stats (languages, editors, categories, totals, best day) and /summaries
 * (time per day). Project and machine names are left out on purpose: they can name private work.
 * Cached for an hour.
 */
type Item = { name: string; total_seconds: number; percent: number };
type Slice = { name: string; seconds: number; percent: number };

const TOP_LANGUAGES = 6;

/** The top n items, with the rest folded into "Other" (a chart never grows a 7th, 8th... colour). */
function top(items: Item[] = [], n: number): Slice[] {
  const sorted = [...items].sort((a, b) => b.total_seconds - a.total_seconds);
  const head = sorted.slice(0, n).map((x) => ({ name: x.name, seconds: Math.round(x.total_seconds), percent: x.percent }));
  const rest = sorted.slice(n);
  if (rest.length) {
    head.push({
      name: "Other",
      seconds: Math.round(rest.reduce((s, x) => s + x.total_seconds, 0)),
      percent: Math.round(rest.reduce((s, x) => s + x.percent, 0) * 100) / 100,
    });
  }
  return head.filter((x) => x.seconds > 0);
}

export async function GET() {
  const key = process.env.WAKATIME_API_KEY;
  if (!key) return Response.json({ error: "WakaTime is not configured (WAKATIME_API_KEY)." });
  const init = { headers: { Authorization: `Basic ${Buffer.from(key).toString("base64")}` }, next: { revalidate: 3600 }, signal: AbortSignal.timeout(8_000) };
  const base = "https://wakatime.com/api/v1/users/current";
  const [statsRes, sumRes] = await Promise.all([
    fetch(`${base}/stats/last_7_days`, init).catch(() => null),
    fetch(`${base}/summaries?range=last_7_days`, init).catch(() => null),
  ]);
  if (!statsRes?.ok) return Response.json({ error: "Could not load WakaTime data." });
  const s = (await statsRes.json()).data ?? {};
  const sums = sumRes?.ok ? (await sumRes.json()).data ?? [] : [];

  return Response.json({
    text: s.human_readable_total ?? "No data yet",
    totalSeconds: Math.round(s.total_seconds ?? 0),
    dailyAverage: s.human_readable_daily_average ?? null,
    bestDay: s.best_day?.date ? { date: s.best_day.date, text: s.best_day.text, seconds: Math.round(s.best_day.total_seconds) } : null,
    days: sums.map((d: { range: { date: string }; grand_total: { total_seconds: number; text: string } }) => ({
      date: d.range.date,
      seconds: Math.round(d.grand_total.total_seconds),
      text: d.grand_total.text,
    })),
    languages: top(s.languages, TOP_LANGUAGES),
    editors: top(s.editors, 2),
    categories: top(s.categories, 2),
  });
}
