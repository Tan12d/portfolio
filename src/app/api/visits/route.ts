/**
 * Site visit counter, privacy-friendly: no cookies, no IP addresses, no user IDs.
 * Each visit adds 1 to today's tally for where it came from (direct / search / social / referral)
 * and, for first-time visitors, to "new". That's all that is stored.
 *
 * Storage: Firestore (one document per day under `visits/YYYY-MM-DD`, updated with atomic
 * increments) when FIREBASE_PROJECT_ID and FIREBASE_API_KEY are set; otherwise an in-memory tally
 * that resets when the server restarts (fine for local development).
 *
 * GET  -> { days: [{ date, direct, search, social, referral, fresh }] } for the last 140 days, oldest first
 * POST { source, fresh } -> records one visit
 */

const SOURCES = ["direct", "search", "social", "referral"] as const;
type Source = (typeof SOURCES)[number];
type Day = { date: string; direct: number; search: number; social: number; referral: number; fresh: number };

const project = process.env.FIREBASE_PROJECT_ID, apiKey = process.env.FIREBASE_API_KEY;
const docs = () => `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents`;

const mem = new Map<string, Day>();
const blank = (date: string): Day => ({ date, direct: 0, search: 0, social: 0, referral: 0, fresh: 0 });
const isoDay = (d: Date) => d.toISOString().slice(0, 10);

function lastDays(n: number) {
  const out: string[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) out.push(isoDay(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i))));
  return out;
}

export async function GET() {
  const dates = lastDays(140); // 20 weeks, so the Week view has as many bars as the Day view
  if (!project || !apiKey) return Response.json({ days: dates.map((d) => mem.get(d) ?? blank(d)), stored: "memory" });

  const res = await fetch(`${docs()}:batchGet?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ documents: dates.map((d) => `projects/${project}/databases/(default)/documents/visits/${d}`) }),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  const rows: { found?: { name: string; fields: Record<string, { integerValue?: string }> } }[] = (await res?.json().catch(() => [])) ?? [];
  const byDate = new Map<string, Day>();
  for (const row of Array.isArray(rows) ? rows : []) {
    if (!row.found) continue;
    const date = row.found.name.split("/").pop()!;
    const f = row.found.fields ?? {};
    const n = (k: string) => Number(f[k]?.integerValue ?? 0);
    byDate.set(date, { date, direct: n("direct"), search: n("search"), social: n("social"), referral: n("referral"), fresh: n("fresh") });
  }
  return Response.json({ days: dates.map((d) => byDate.get(d) ?? blank(d)), stored: "firestore" });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const source: Source = SOURCES.includes(body.source) ? body.source : "direct";
  const fresh = body.fresh === true;
  const date = isoDay(new Date());

  if (!project || !apiKey) {
    const day = mem.get(date) ?? blank(date);
    day[source] += 1;
    if (fresh) day.fresh += 1;
    mem.set(date, day);
    return Response.json({ ok: true });
  }

  const doc = `projects/${project}/databases/(default)/documents/visits/${date}`;
  const transforms: { fieldPath: string; increment: { integerValue: string } }[] = [{ fieldPath: source, increment: { integerValue: "1" } }];
  if (fresh) transforms.push({ fieldPath: "fresh", increment: { integerValue: "1" } });
  const r = await fetch(`${docs()}:commit?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ writes: [{ transform: { document: doc, fieldTransforms: transforms } }] }),
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  return r?.ok ? Response.json({ ok: true }) : Response.json({ error: "Could not record." }, { status: 502 });
}
