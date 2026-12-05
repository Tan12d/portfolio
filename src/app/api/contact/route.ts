import { after } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { notifySlack, slackEscape } from "@/lib/slack";

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

export async function POST(req: Request) {
  const limited = rateLimit(req, "contact", 3, 10 * 60_000);
  if (limited) return limited;
  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_EMAIL;
  if (!key || !to) return Response.json({ error: "Contact form is not configured." }, { status: 503 });
  const { name, email, message } = await req.json().catch(() => ({}));
  if (typeof name !== "string" || typeof message !== "string" || typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) || name.length < 2 || message.length < 10 || message.length > 2000)
    return Response.json({ error: "Please check your inputs." }, { status: 400 });
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name.slice(0, 80).replace(/[\r\n]/g, " ")}`,
      html: `<p><b>${esc(name)}</b> (${esc(email)})</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
    signal: AbortSignal.timeout(10_000),
  }).catch(() => null);
  if (!r?.ok) return Response.json({ error: "Email delivery failed." }, { status: 502 });
  after(() => notifySlack(`:envelope: *New message from ${slackEscape(name.slice(0, 80))}* (${slackEscape(email)})\n>${slackEscape(message).replace(/\n/g, "\n>")}`));
  return Response.json({ ok: true });
}
