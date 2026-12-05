"use client";
import { sfx } from "@/lib/sound";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { Terminal as BootTerminal } from "@/components/ui/terminal";
import { nav, projects, site, tech } from "@/data/site";

type Line = { cmd?: string; out?: string };

export default function Terminal() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([{ out: "Welcome. Type 'help' to list commands." }]);
  const [val, setVal] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hi, setHi] = useState(-1);
  const box = useRef<HTMLDivElement>(null);

  const run = (raw: string): string | null => {
    const [c, ...a] = raw.trim().split(/\s+/);
    switch (c) {
      case "help": return "help, about, skills, projects, goto <page>, theme, date, clear";
      case "about": return `${site.name} — ${site.role}, ${site.location}`;
      case "skills": return tech.join(", ");
      case "projects": return projects.map((p) => `• ${p.title}`).join("\n");
      case "date": return new Date().toString();
      case "whoami": return "visitor";
      case "goto": {
        const t = nav.find((n) => n.label.toLowerCase() === (a[0] ?? "").toLowerCase());
        if (!t) return `unknown page. try: ${nav.map((n) => n.label.toLowerCase()).join(", ")}`;
        router.push(t.href); return `going to ${t.href}…`;
      }
      case "clear": setLines([]); return null;
      case "": return null;
      default: return `command not found: ${c}`;
    }
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const out = run(val);
    sfx(out?.startsWith("command not found") || out?.startsWith("unknown page") ? "error" : "enter");
    if (val.trim() !== "clear") setLines((l) => [...l, { cmd: val, out: out ?? undefined }]);
    if (val.trim()) setHist((h) => [val, ...h]);
    setVal(""); setHi(-1);
    setTimeout(() => box.current?.scrollTo({ top: 1e6 }), 0);
  };
  const key = (e: React.KeyboardEvent) => {
    // Mechanical keyboard clicks for typing (Enter has its own sound in submit).
    if (e.key.length === 1 || e.key === "Backspace") sfx("key");
    if (e.key === "ArrowUp") { e.preventDefault(); const n = Math.min(hist.length - 1, hi + 1); setHi(n); setVal(hist[n] ?? ""); }
    if (e.key === "ArrowDown") { e.preventDefault(); const n = Math.max(-1, hi - 1); setHi(n); setVal(hist[n] ?? ""); }
  };
  return (
    <div>
      <PageHeader eyebrow="Terminal" title="Explore the site from a *shell.*" intro="Type help to see the commands. Arrow keys recall history." />
      {/* Aceternity terminal: an animated boot sequence above the interactive shell */}
      <div className="reveal mb-6">
        <BootTerminal
          username="tanmoy"
          commands={["whoami", "cat stack.txt", "./portfolio --interactive"]}
          outputs={{
            0: ["Tanmoy Das, full stack developer in Jamshedpur"],
            1: ["TypeScript  React  Next.js  Node.js", "Tailwind CSS  Firebase  PostgreSQL  Git"],
            2: ["Shell ready below. Type help to begin."],
          }}
          typingSpeed={45}
        />
      </div>
      {/* Neo-brutalist shell: cream slab, 3px ink borders, hard offset shadow, sticker-style labels */}
      <section className="reveal nb-term" aria-label="Interactive terminal">
        <header className="nb-bar">
          <span className="nb-dots" aria-hidden><i /><i /><i /></span>
          <span className="nb-title">visitor@tanmoy.dev: ~</span>
          <span className="nb-tag">zsh</span>
        </header>

        {/* Click-to-focus is a mouse shortcut; keyboard users reach the input directly. */}
        {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
        <div ref={box} data-lenis-prevent className="nb-screen" onClick={(e) => e.currentTarget.querySelector("input")?.focus()}>
          {lines.map((l, i) => {
            const bad = l.out?.startsWith("command not found") || l.out?.startsWith("unknown page");
            return (
              <div key={i} className="nb-entry">
                {l.cmd !== undefined && (
                  <div className="nb-cmd"><span className="nb-prompt" aria-hidden>$</span><span>{l.cmd || " "}</span></div>
                )}
                {l.out && <div className={bad ? "nb-out nb-err" : "nb-out"}>{l.out}</div>}
              </div>
            );
          })}
          <form onSubmit={submit} className="nb-cmd nb-live">
            <span className="nb-prompt" aria-hidden>$</span>
            {/* The page is a terminal: typing straight away is the point of it. */}
            {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
            <input autoFocus value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={key} className="nb-input" aria-label="Terminal input" spellCheck={false} autoComplete="off" autoCapitalize="off" />
          </form>
        </div>

        <footer className="nb-foot">
          <div className="nb-chips" aria-label="Quick commands">
            {["help", "about", "skills", "projects", "date", "clear"].map((c) => (
              <button key={c} type="button" className="nb-chip" onClick={() => { setVal(c); setTimeout(() => box.current?.querySelector("form")?.requestSubmit(), 0); }}>{c}</button>
            ))}
          </div>
          <span className="nb-hint"><kbd>↑</kbd><kbd>↓</kbd> history <kbd>↵</kbd> run</span>
        </footer>
      </section>
    </div>
  );
}
