// Firestore REST (free tier). Falls back to in-memory storage when Firebase env vars are missing.
import { after } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { notifySlack, slackEscape } from "@/lib/slack";

type Entry = { name: string; message: string; at: string };
const mem: Entry[] = [];

const project = process.env.FIREBASE_PROJECT_ID, apiKey = process.env.FIREBASE_API_KEY;
const base = () => `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/guestbook`;

export async function GET() {
  if (!project || !apiKey) return Response.json({ entries: mem.slice(-50).reverse() });
  const r = await fetch(`${base()}?key=${apiKey}&pageSize=50&orderBy=at%20desc`, { cache: "no-store", signal: AbortSignal.timeout(8_000) }).catch(() => null);
  const d = await r?.json().catch(() => ({})) ?? {};
  const entries: Entry[] = (d.documents ?? []).map((x: { fields: Record<string, { stringValue: string }> }) => ({
    name: x.fields.name?.stringValue ?? "", message: x.fields.message?.stringValue ?? "", at: x.fields.at?.stringValue ?? "",
  }));
  return Response.json({ entries });
}

export async function POST(req: Request) {
  const limited = rateLimit(req, "guestbook", 3, 10 * 60_000);
  if (limited) return limited;
  const { name, message } = await req.json().catch(() => ({}));
  if (typeof name !== "string" || typeof message !== "string" || !name.trim() || !message.trim())
    return Response.json({ error: "Name and message required." }, { status: 400 });
  const entry: Entry = { name: name.trim().slice(0, 40), message: message.trim().slice(0, 280), at: new Date().toISOString() };
  const ping = () => after(() => notifySlack(`:memo: *New guestbook entry from ${slackEscape(entry.name)}*\n>${slackEscape(entry.message).replace(/\n/g, "\n>")}\nRemove it in the Firebase console if needed.`));
  if (!project || !apiKey) { mem.push(entry); ping(); return Response.json({ ok: true }); }
  const r = await fetch(`${base()}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fields: { name: { stringValue: entry.name }, message: { stringValue: entry.message }, at: { stringValue: entry.at } } }),
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  if (!r?.ok) return Response.json({ error: "Could not save." }, { status: 502 });
  ping();
  return Response.json({ ok: true });
}
