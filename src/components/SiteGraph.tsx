"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { sfx } from "@/lib/sound";

/**
 * Site Graph: every page as a node in a small force-directed graph (graphify-style).
 * Home sits at the centre; pages cluster into three worlds (Work, Play, Info) with glowing,
 * flowing links. Hover lights up a node's neighbours and shows a preview card; click opens the
 * page; nodes can be dragged. Keyboard: every node is a focusable link. Reduced motion: the layout
 * settles instantly and nothing flows.
 */

type Group = "home" | "work" | "play" | "info";
type P = { id: string; label: string; href: string; group: Group; blurb: string };

const PAGES: P[] = [
  { id: "home", label: "Home", href: "/", group: "home", blurb: "Where it all starts: hero, mascot, selected work." },
  { id: "projects", label: "Projects", href: "/projects", group: "work", blurb: "Things I've built and shipped." },
  { id: "gallery", label: "Gallery", href: "/gallery", group: "work", blurb: "Generative art experiments." },
  { id: "blog", label: "Blog", href: "/blog", group: "work", blurb: "Notes on building for the web." },
  { id: "dashboard", label: "Dashboard", href: "/dashboard", group: "work", blurb: "Live coding stats, visits and GitHub activity." },
  { id: "games", label: "Games", href: "/games", group: "play", blurb: "Small browser games." },
  { id: "gestures", label: "Gesture Lab", href: "/gestures", group: "play", blurb: "Move 3D objects with your hands." },
  { id: "ar", label: "AR View", href: "/ar", group: "play", blurb: "Place a 3D model in your room with your phone." },
  { id: "photos", label: "Photos", href: "/photos", group: "info", blurb: "A photo album you flip like a book." },
  { id: "manifest", label: "Manifest", href: "/manifest", group: "info", blurb: "What I'm manifesting: things to learn, own and do." },
  { id: "developer", label: "Coding profiles", href: "/developer", group: "work", blurb: "LeetCode, GitHub and badges." },
  { id: "uses", label: "Uses", href: "/uses", group: "work", blurb: "My laptop, desk and kit." },
  { id: "terminal", label: "Terminal", href: "/terminal", group: "play", blurb: "Explore the site from a shell." },
  { id: "guestbook", label: "Guestbook", href: "/guestbook", group: "play", blurb: "Leave a letter on the pile." },
  { id: "quotes", label: "Quotes", href: "/quotes", group: "play", blurb: "Words worth keeping." },
  { id: "about", label: "About", href: "/about", group: "info", blurb: "Who I am and how I work." },
  { id: "contact", label: "Contact", href: "/contact", group: "info", blurb: "Start a project, say hello." },
  { id: "privacy", label: "Privacy", href: "/privacy", group: "info", blurb: "What this site collects, plainly." },
  { id: "terms", label: "Terms", href: "/terms", group: "info", blurb: "House rules for the guestbook and forms." },
  { id: "explore", label: "Explore", href: "/explore", group: "info", blurb: "Every page in one bento grid." },
];

// Home links to everything; the rest are how the pages actually relate to each other.
const LINKS: [string, string][] = [
  ...PAGES.filter((p) => p.id !== "home").map((p) => ["home", p.id] as [string, string]),
  ["projects", "blog"], ["projects", "gallery"], ["projects", "dashboard"], ["dashboard", "developer"], ["about", "developer"], ["about", "uses"], ["about", "photos"], ["about", "manifest"],
  ["games", "gestures"], ["gestures", "ar"], ["games", "terminal"], ["guestbook", "quotes"], ["terminal", "dashboard"],
  ["about", "contact"], ["contact", "privacy"], ["privacy", "terms"], ["guestbook", "terms"], ["explore", "about"], ["guestbook", "contact"], ["blog", "about"],
];

const GROUPS: Record<Group, { name: string; color: string; angle: number }> = {
  home: { name: "Home", color: "#ffffff", angle: 0 },
  work: { name: "Work", color: "hsl(var(--accent))", angle: -Math.PI / 2 - 0.35 },
  play: { name: "Play", color: "#FF2E97", angle: Math.PI / 2 - 0.9 },
  info: { name: "Info", color: "#2979FF", angle: Math.PI / 2 + 1.05 },
};

type Sim = { x: number; y: number; vx: number; vy: number; fixed: boolean };

export default function SiteGraph() {
  const router = useRouter();
  const wrap = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 900, h: 620 });
  const sim = useRef<Record<string, Sim>>({});
  const [, setTick] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const [focusGroup, setFocusGroup] = useState<Group | null>(null);
  const drag = useRef<{ id: string; moved: boolean } | null>(null);
  const raf = useRef(0);

  const neighbours = useMemo(() => {
    const m: Record<string, Set<string>> = {};
    for (const p of PAGES) m[p.id] = new Set();
    for (const [a, b] of LINKS) { m[a].add(b); m[b].add(a); }
    return m;
  }, []);

  // fit the stage to its box
  useEffect(() => {
    const el = wrap.current!;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: Math.max(520, Math.min(760, e.contentRect.width * 0.7)) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // seed positions per world, then run a small force simulation
  useEffect(() => {
    const { w, h } = size;
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.34;
    const anchor = (g: Group) => (g === "home" ? { x: cx, y: cy } : { x: cx + Math.cos(GROUPS[g].angle) * R, y: cy + Math.sin(GROUPS[g].angle) * R });
    PAGES.forEach((p, i) => {
      const a = anchor(p.group);
      const s = sim.current[p.id];
      if (!s) sim.current[p.id] = { x: a.x + Math.cos(i * 2.4) * 40, y: a.y + Math.sin(i * 2.4) * 40, vx: 0, vy: 0, fixed: p.group === "home" };
    });
    sim.current.home.x = cx; sim.current.home.y = cy;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let steps = 0;
    const step = () => {
      const S = sim.current;
      for (const a of PAGES) for (const b of PAGES) {
        if (a.id >= b.id) continue;
        const A = S[a.id], B = S[b.id];
        let dx = B.x - A.x, dy = B.y - A.y; const d2 = Math.max(80, dx * dx + dy * dy); const d = Math.sqrt(d2);
        const f = 5200 / d2; dx /= d; dy /= d;
        if (!A.fixed) { A.vx -= dx * f; A.vy -= dy * f; }
        if (!B.fixed) { B.vx += dx * f; B.vy += dy * f; }
      }
      for (const [a, b] of LINKS) {
        const A = S[a], B = S[b];
        const dx = B.x - A.x, dy = B.y - A.y; const d = Math.hypot(dx, dy) || 1;
        const want = a === "home" ? R * 0.95 : R * 0.55;
        const f = (d - want) * 0.004;
        if (!A.fixed) { A.vx += (dx / d) * f; A.vy += (dy / d) * f; }
        if (!B.fixed) { B.vx -= (dx / d) * f; B.vy -= (dy / d) * f; }
      }
      let energy = 0;
      for (const p of PAGES) {
        const n = S[p.id];
        if (n.fixed) continue;
        const a = anchor(p.group);
        n.vx += (a.x - n.x) * 0.006; n.vy += (a.y - n.y) * 0.006;
        n.vx *= 0.82; n.vy *= 0.82;
        n.x = Math.min(w - 60, Math.max(60, n.x + n.vx));
        n.y = Math.min(h - 50, Math.max(50, n.y + n.vy));
        energy += Math.abs(n.vx) + Math.abs(n.vy);
      }
      return energy;
    };
    if (reduce) { for (let i = 0; i < 400; i++) step(); setTick((t) => t + 1); return; }
    // paint a sensible layout right away (rAF is paused in background tabs), then let it settle live
    for (let i = 0; i < 40; i++) step();
    setTick((t) => t + 1);
    const loop = () => {
      const e = step(); steps++; setTick((t) => t + 1);
      if (e > 0.05 || steps < 60 || drag.current) raf.current = requestAnimationFrame(loop); else raf.current = 0;
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [size]);

  const wake = () => { if (!raf.current) setSize((s) => ({ ...s })); };

  const toLocal = (e: React.PointerEvent) => {
    const r = wrap.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const S = sim.current;
  const ready = PAGES.every((p) => S[p.id]);
  const active = hover ? neighbours[hover] : null;
  const lit = (id: string) => (!hover && !focusGroup) || id === hover || active?.has(id) || (!!focusGroup && PAGES.find((p) => p.id === id)?.group === focusGroup);
  const hp = hover ? PAGES.find((p) => p.id === hover) : null;

  return (
    <div className="cg">
      <div className="cg-legend" role="group" aria-label="Highlight a world">
        {(["work", "play", "info"] as Group[]).map((g) => (
          <button key={g} type="button" className="cg-chip" data-on={focusGroup === g || undefined} style={{ ["--c" as string]: GROUPS[g].color }}
            onClick={() => { setFocusGroup((f) => (f === g ? null : g)); sfx("tick"); }} aria-pressed={focusGroup === g}>
            <i aria-hidden />{GROUPS[g].name}<b>{PAGES.filter((p) => p.group === g).length}</b>
          </button>
        ))}
        <span className="cg-stat">{PAGES.length} pages · {LINKS.length} links</span>
      </div>

      <div ref={wrap} className="cg-stage" style={{ height: size.h }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const p = toLocal(e); const n = S[drag.current.id];
          n.x = p.x; n.y = p.y; n.vx = n.vy = 0; drag.current.moved = true; setTick((t) => t + 1);
        }}
        onPointerUp={() => { if (drag.current) { const n = S[drag.current.id]; if (drag.current.id !== "home") n.fixed = false; drag.current = null; wake(); } }}
      >
        <svg width={size.w} height={size.h} className="cg-svg" role="list" aria-label="All pages on this site, as a graph">
          <defs>
            {(Object.keys(GROUPS) as Group[]).map((g) => (
              <radialGradient key={g} id={`cg-orb-${g}`} cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="45%" stopColor={GROUPS[g].color} />
                <stop offset="100%" stopColor={GROUPS[g].color} stopOpacity="0.55" />
              </radialGradient>
            ))}
            <filter id="cg-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" /></filter>
          </defs>

          {ready && LINKS.map(([a, b]) => {
            const A = S[a], B = S[b];
            const on = lit(a) && lit(b) && (!hover || a === hover || b === hover);
            const g = PAGES.find((p) => p.id === (a === "home" ? b : a))!.group;
            const mx = (A.x + B.x) / 2 + (B.y - A.y) * 0.12, my = (A.y + B.y) / 2 - (B.x - A.x) * 0.12;
            const d = `M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`;
            return (
              <g key={a + b} className="cg-link" data-on={on || undefined} style={{ ["--c" as string]: GROUPS[g].color }}>
                <path d={d} className="cg-link-base" />
                <path d={d} className="cg-link-flow" />
              </g>
            );
          })}

          {ready && PAGES.map((p) => {
            const n = S[p.id];
            const r = p.group === "home" ? 34 : 13 + neighbours[p.id].size * 2.2;
            return (
              <g key={p.id} role="listitem"><a href={p.href} aria-label={`${p.label}: ${p.blurb}`} className="cg-node" data-lit={lit(p.id) || undefined} data-hover={hover === p.id || undefined}
                style={{ ["--c" as string]: GROUPS[p.group].color }}
                onPointerEnter={() => { setHover(p.id); sfx("tick"); }} onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(p.id)} onBlur={() => setHover(null)}
                onPointerDown={(e) => { e.preventDefault(); drag.current = { id: p.id, moved: false }; n.fixed = true; wake(); }}
                onClick={(e) => { e.preventDefault(); if (drag.current?.moved) return; sfx("pop"); router.push(p.href); }}>
                <g transform={`translate(${n.x},${n.y})`}>
                <circle r={r + 14} className="cg-halo" filter="url(#cg-glow)" />
                <circle r={r + 7} className="cg-ring" />
                <circle r={r} fill={`url(#cg-orb-${p.group})`} className="cg-orb" />
                <text y={r + 22} className="cg-label">{p.label}</text>
                </g>
              </a></g>
            );
          })}
        </svg>

        {hp && S[hp.id] && (
          <div className="cg-card" style={{ left: Math.min(size.w - 250, S[hp.id].x + 26), top: Math.max(10, S[hp.id].y - 70), ["--c" as string]: GROUPS[hp.group].color }} aria-hidden>
            <span className="cg-card-tag">{GROUPS[hp.group].name}</span>
            <strong>{hp.label}</strong>
            <p>{hp.blurb}</p>
            <em>{hp.href} · click to open →</em>
          </div>
        )}
        <p className="cg-hint" aria-hidden>Hover to explore · drag to rearrange · click to open</p>
      </div>
    </div>
  );
}
