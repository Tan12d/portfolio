/**
 * daily.dev profile numbers for /developer, from the Public API (GET /profile/ with a personal
 * access token, DAILY_DEV_TOKEN). The profile also holds bio, socials, location and timezone;
 * only the fields below ever leave the server.
 */
export type DailyDevStats = {
  username: string;
  permalink: string;
  reputation: number;
  currentStreak: number | null; // null when streaks are turned off on daily.dev
  maxStreak: number | null;
  daysRead: number | null;
};

type Raw = {
  username?: string | null;
  permalink?: string | null;
  reputation?: number;
  streak?: { current?: number; max?: number; total?: number } | null;
};

export function summarizeDailyDev(raw: Raw): DailyDevStats | null {
  if (!raw.username || !raw.permalink?.startsWith("https://")) return null;
  const n = (v: unknown) => (typeof v === "number" && v >= 0 ? v : null);
  return {
    username: raw.username,
    permalink: raw.permalink,
    reputation: n(raw.reputation) ?? 0,
    currentStreak: n(raw.streak?.current),
    maxStreak: n(raw.streak?.max),
    daysRead: n(raw.streak?.total),
  };
}

/**
 * Cached 12 h: free accounts get 200 API calls per 30 days, so this stays near 60 a month.
 * Null without a token, or when daily.dev is down or rate limited.
 */
export async function getDailyDevStats(): Promise<DailyDevStats | null> {
  const token = process.env.DAILY_DEV_TOKEN;
  if (!token) return null;
  const r = await fetch("https://api.daily.dev/public/v1/profile/", {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    next: { revalidate: 43_200 },
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  const raw = r?.ok ? await r.json().catch(() => null) : null;
  return raw ? summarizeDailyDev(raw) : null;
}
