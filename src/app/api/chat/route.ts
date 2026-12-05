import { after } from "next/server";
import { site, tech } from "@/data/site";
import { rateLimit } from "@/lib/rate-limit";
import { notifySlackThrottled, slackEscape } from "@/lib/slack";

/** Slack alert for chat problems: throttled per kind, and never includes what the visitor typed. */
const alert = (kind: string, text: string) => after(() => notifySlackThrottled(`chat:${kind}`, `:robot_face: *Chatbot ${kind}*: ${text}`));

export async function POST(req: Request) {
  const limited = rateLimit(req, "chat", 12, 60_000);
  if (limited) {
    alert("rate limited", "a visitor sent more than 12 messages in a minute and was blocked. Possible abuse.");
    return limited;
  }
  const key = process.env.GROQ_API_KEY;
  if (!key) return Response.json({ error: "Chatbot is not configured (GROQ_API_KEY)." }, { status: 503 });
  const { messages } = await req.json().catch(() => ({ messages: [] }));
  if (!Array.isArray(messages) || !messages.length) {
    alert("bad request", "a request arrived with no messages (not sent by the site's chat widget).");
    return Response.json({ error: "No messages" }, { status: 400 });
  }
  const longest = Math.max(...messages.map((m: { content?: unknown }) => String(m?.content ?? "").length));
  if (messages.length > 40 || longest > 4000)
    alert("unusual input", `${messages.length} messages, longest ${longest} characters (trimmed to the last 10 and 1,000 characters each).`);
  const clean = messages.slice(-10).map((m: { role: string; content: string }) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.content).slice(0, 1000),
  }));
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b", // llama-3.1-8b-instant was retired by Groq
      reasoning_effort: "low",
      max_tokens: 600,
      messages: [
        { role: "system", content: `You are the assistant on ${site.name}'s portfolio. ${site.name} is a ${site.role} in ${site.location}. Skills: ${tech.join(", ")}. Be brief and friendly; if unsure, point to the contact page. Reply in plain text: no Markdown, no asterisks, no tables.` },
        ...clean,
      ],
    }),
    signal: AbortSignal.timeout(20_000),
  }).catch((e: Error) => {
    alert("Groq unreachable", slackEscape(e.name === "TimeoutError" ? "no answer within 20 s." : e.message));
    return null;
  });
  if (!r) return Response.json({ error: "Chat service error." }, { status: 502 });
  if (!r.ok) {
    // Groq's own error text (model retired, quota, bad key) is what you need to fix it.
    const detail = await r.text().catch(() => "");
    alert("Groq error", `HTTP ${r.status}. ${slackEscape(detail.slice(0, 300))}`);
    return Response.json({ error: "Chat service error." }, { status: 502 });
  }
  const d = await r.json();
  const reply = d.choices?.[0]?.message?.content ?? "";
  if (!reply) alert("empty reply", `Groq answered but sent no text (finish reason: ${slackEscape(String(d.choices?.[0]?.finish_reason ?? "unknown"))}).`);
  return Response.json({ reply });
}
