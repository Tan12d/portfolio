/**
 * Codolio problem-solving stats for the Dashboard. The public profile API returns a lot of
 * personal detail (account email, bio, socials); summarizeCodolio keeps only the coding numbers,
 * and only its output ever leaves the server.
 */
export const CODOLIO_USER = "Tan12d";
export const codolioProfileUrl = `https://codolio.com/profile/${CODOLIO_USER}`;

export type CodolioStats = {
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  activeDays: number;
  maxStreak: number;
  awards: number;
  lastActive: string | null; // YYYY-MM-DD
  platforms: { name: string; solved: number }[];
};

const NAMES: Record<string, string> = { leetcode: "LeetCode", geeksforgeeks: "GeeksforGeeks", codechef: "CodeChef", hackerrank: "HackerRank", codeforces: "Codeforces", atcoder: "AtCoder" };
const DAY = 86_400_000;

type Raw = {
  data?: {
    platformProfiles?: {
      platformProfiles?: {
        platform?: string;
        totalQuestionStats?: { totalQuestionCounts?: number | null; easyQuestionCounts?: number | null; mediumQuestionCounts?: number | null; hardQuestionCounts?: number | null } | null;
        badgeStats?: { badgeList?: unknown[] | null } | null;
        dailyActivityStatsResponse?: { submissionCalendar?: Record<string, number> | null } | null;
      }[];
    };
  };
};

/** Totals across platforms; active days and the best streak come from the merged submission calendars, as on Codolio. */
export function summarizeCodolio(raw: Raw): CodolioStats {
  const list = raw.data?.platformProfiles?.platformProfiles ?? [];
  const n = (v: number | null | undefined) => (typeof v === "number" && v > 0 ? v : 0);
  const days = new Set<string>();
  const out: CodolioStats = { solved: 0, easy: 0, medium: 0, hard: 0, activeDays: 0, maxStreak: 0, awards: 0, lastActive: null, platforms: [] };

  for (const p of list) {
    const q = p.totalQuestionStats ?? {};
    const solved = n(q.totalQuestionCounts);
    out.solved += solved;
    out.easy += n(q.easyQuestionCounts);
    out.medium += n(q.mediumQuestionCounts);
    out.hard += n(q.hardQuestionCounts);
    out.awards += p.badgeStats?.badgeList?.length ?? 0;
    if (solved) out.platforms.push({ name: NAMES[p.platform ?? ""] ?? p.platform ?? "Other", solved });
    for (const [t, c] of Object.entries(p.dailyActivityStatsResponse?.submissionCalendar ?? {}))
      if (c > 0) days.add(new Date(Number(t) * 1000).toISOString().slice(0, 10));
  }

  const sorted = [...days].sort();
  let run = 0, prev = NaN;
  for (const d of sorted) {
    const t = Date.parse(d);
    run = t - prev === DAY ? run + 1 : 1;
    out.maxStreak = Math.max(out.maxStreak, run);
    prev = t;
  }
  out.activeDays = sorted.length;
  out.lastActive = sorted.at(-1) ?? null;
  out.platforms.sort((a, b) => b.solved - a.solved);
  return out;
}

/** Fetches and summarizes the public profile (cached 6 h). Null when Codolio is down or its shape changed. */
export async function getCodolioStats(): Promise<CodolioStats | null> {
  const r = await fetch(`https://api.codolio.com/profile?userKey=${CODOLIO_USER}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 21_600 },
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  const raw = r?.ok ? await r.json().catch(() => null) : null;
  const stats = raw ? summarizeCodolio(raw) : null;
  return stats?.solved ? stats : null;
}
