import { getCodolioStats } from "@/lib/codolio";

/**
 * GET /api/codolio: problem-solving totals for the Dashboard, from Codolio's public profile API.
 * Only the summarized numbers are returned (the raw profile includes personal details). Cached 6 h.
 * shortcut: Codolio's API is undocumented; if its shape changes the card shows an error, nothing breaks.
 */
export async function GET() {
  const stats = await getCodolioStats();
  if (!stats) return Response.json({ error: "Could not load Codolio stats." });
  return Response.json(stats, { headers: { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400" } });
}
