import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "blog");
/**
 * A post from content/blog/*.md. Front matter: title, date (YYYY-MM-DD), summary, and optionally
 * updated (YYYY-MM-DD), tags (comma separated), cover (a local image path, shown on the blog list;
 * without one the card shows the tags as type) and draft (true = hidden everywhere).
 */
export type Post = { slug: string; title: string; date: string; updated: string; summary: string; cover: string; tags: string[]; body: string; words: number; minutes: number };

export function getPosts(): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
    const raw = fs.readFileSync(path.join(dir, f), "utf8");
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    const meta: Record<string, string> = {};
    m?.[1].split(/\r?\n/).forEach((l) => { const i = l.indexOf(":"); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
    const body = m?.[2] ?? raw;
    const words = body.split(/\s+/).filter(Boolean).length;
    return {
      slug: f.replace(/\.md$/, ""),
      title: meta.title ?? f,
      date: meta.date ?? "",
      updated: meta.updated ?? "",
      summary: meta.summary ?? "",
      cover: meta.cover?.startsWith("/") ? meta.cover : "",
      tags: (meta.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
      draft: meta.draft === "true",
      body,
      words,
      minutes: Math.max(1, Math.round(words / 220)),
    };
  }).filter((p) => !p.draft).map(({ draft: _draft, ...p }) => p).sort((a, b) => b.date.localeCompare(a.date));
}

/** URL-safe heading id: "Why it's fast!" -> "why-its-fast". */
export const slugify = (s: string) => s.toLowerCase().replace(/[`*_'"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s: string) => esc(s)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g, "<em>$1</em>")
  .replace(/\[([^\]]+)\]\((https?:[^)"\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>'); // no " in URLs: it would end href

/**
 * Tiny markdown -> HTML (headings, lists, quotes, code fences, images, paragraphs). Input is author-controlled.
 * Images: a line of `![alt](/local/path.webp "caption")`, local paths only (the CSP blocks other hosts).
 * `absolute` turns image paths into full URLs, for the RSS feed.
 */
export function md(src: string, absolute?: (path: string) => string): string {
  const out: string[] = []; let list = false, code = false;
  const closeList = () => { if (list) { out.push("</ul>"); list = false; } };
  for (const line of src.split(/\r?\n/)) {
    if (line.startsWith("```")) { closeList(); out.push(code ? "</code></pre>" : "<pre><code>"); code = !code; continue; }
    if (code) { out.push(esc(line)); continue; }
    let m;
    if ((m = line.match(/^(#{1,3})\s+(.*)/))) {
      // h2/h3 get an id so sections can be linked and cited (#principles).
      closeList(); const n = m[1].length; const id = n > 1 ? ` id="${slugify(m[2])}"` : "";
      out.push(`<h${n}${id}>${inline(m[2])}</h${n}>`);
    }
    else if ((m = line.match(/^[-*]\s+(.*)/))) { if (!list) { out.push("<ul>"); list = true; } out.push(`<li>${inline(m[1])}</li>`); }
    else if ((m = line.match(/^!\[([^\]]*)\]\((\/[^\s)]+)(?:\s+"([^"]*)")?\)\s*$/))) {
      closeList();
      const attr = (s: string) => esc(s).replace(/"/g, "&quot;");
      const cap = m[3] ? `<figcaption>${esc(m[3])}</figcaption>` : "";
      out.push(`<figure><img src="${attr(absolute ? absolute(m[2]) : m[2])}" alt="${attr(m[1])}" loading="lazy" decoding="async" />${cap}</figure>`);
    }
    else if ((m = line.match(/^>\s?(.*)/))) { closeList(); out.push(`<blockquote>${inline(m[1])}</blockquote>`); }
    else if (line.trim()) { closeList(); out.push(`<p>${inline(line)}</p>`); }
    else closeList();
  }
  closeList(); return out.join("\n");
}
