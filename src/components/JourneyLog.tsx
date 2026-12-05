"use client";
import { useEffect, useRef } from "react";

export type JourneyEntry = { year: string; title: string; body: string; branch?: "college" };

/**
 * The About page journey as `git log --graph`: newest commit first, a neon graph that draws itself
 * as you scroll, education on its own branch merging into main, giant outlined years in parallax,
 * and commit cards that wipe open while their title decodes.
 *
 * Scroll is read with one rAF loop (works with Lenis, which drives native scrolling). The graph is
 * built from the measured node positions, so it follows any card height and redraws on resize.
 * Reduced motion: everything is drawn and lit from the start, with no scramble or parallax.
 */
export default function JourneyLog({ title, intro, entries }: { title: string; intro: string; entries: JourneyEntry[] }) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const body = root.current, graph = svg.current;
    if (!body || !graph) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rows = [...body.querySelectorAll<HTMLElement>("[data-row]")];
    const nodes = rows.map((r) => r.querySelector<HTMLElement>("[data-node]")!);
    const years = rows.map((r) => r.querySelector<HTMLElement>("[data-year]"));
    const main = graph.querySelector<SVGPathElement>("[data-main]")!;
    const side = graph.querySelector<SVGPathElement>("[data-side]")!;
    let ys: number[] = [];
    let mainSpan = [0, 1], sideSpan = [0, 1];

    // Build the two paths from where the nodes actually are.
    const layout = () => {
      const box = body.getBoundingClientRect();
      graph.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const pts = nodes.map((n) => { const r = n.getBoundingClientRect(); return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top }; });
      ys = pts.map((p) => p.y);
      const mainPts = pts.filter((_, i) => !entries[i].branch);
      const sideIdx = entries.findIndex((e) => e.branch);
      if (mainPts.length) {
        const top = Math.max(0, mainPts[0].y - 80), end = mainPts[mainPts.length - 1];
        main.setAttribute("d", `M ${mainPts[0].x} ${top} V ${end.y + (sideIdx < 0 ? 80 : 0)}`);
        mainSpan = [top, end.y];
      }
      if (sideIdx >= 0) {
        // The college branch leaves main below the last career commit and merges back into it.
        const s = pts[sideIdx], m = mainPts[mainPts.length - 1] ?? s, mid = (m.y + s.y) / 2;
        side.setAttribute("d", `M ${m.x} ${m.y} C ${m.x} ${mid}, ${s.x} ${mid - 40}, ${s.x} ${mid + 20} V ${s.y + 90}`);
        sideSpan = [m.y, s.y + 90];
      }
    };

    const scramble = (el: HTMLElement) => {
      const text = el.dataset.text ?? "", glyphs = "01<>/{}[]#$%&*+=?_";
      if (reduce) return;
      const start = performance.now(), dur = 650;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        el.textContent = [...text].map((c, i) => (c === " " || i / text.length < p ? c : glyphs[(Math.random() * glyphs.length) | 0])).join("");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    let raf = 0;
    const frame = () => {
      raf = 0;
      const box = body.getBoundingClientRect();
      const focus = innerHeight * 0.55 - box.top; // the "read head", a bit below the middle of the screen
      const prog = ([a, b]: number[]) => (reduce ? 1 : Math.min(1, Math.max(0, (focus - a) / (b - a || 1))));
      main.style.strokeDashoffset = String(1 - prog(mainSpan));
      side.style.strokeDashoffset = String(1 - prog(sideSpan));
      rows.forEach((row, i) => {
        const on = reduce || focus >= ys[i] - 4;
        if (on && !row.dataset.on) {
          row.dataset.on = "1";
          const t = row.querySelector<HTMLElement>("[data-scramble]");
          if (t) scramble(t);
        }
        // Years drift against the scroll; the further from the read head, the further they move.
        const y = years[i];
        if (y && !reduce) y.style.setProperty("--drift", `${((ys[i] - focus) * -0.18).toFixed(1)}px`);
      });
    };
    const request = () => { if (!raf) raf = requestAnimationFrame(frame); };

    layout();
    frame();
    const ro = new ResizeObserver(() => { layout(); request(); });
    ro.observe(body);
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => { ro.disconnect(); removeEventListener("scroll", request); removeEventListener("resize", request); cancelAnimationFrame(raf); };
  }, [entries]);

  // Spotlight border that follows the pointer over a card.
  const spot = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section className="jl" aria-labelledby="jl-title">
      <header className="reveal mb-14 max-w-[680px]">
        <p className="jl-prompt"><span className="text-accent">~/tanmoy</span> <span className="text-muted">$</span> git log --graph journey</p>
        <h2 id="jl-title" className="heading-4 mt-4 md:heading-3">{title}</h2>
        <p className="body-5 mt-3 text-muted">{intro}</p>
      </header>

      <div ref={root} className="jl-body">
        <svg ref={svg} className="jl-graph" aria-hidden preserveAspectRatio="none">
          <path data-main className="jl-path jl-path-main" pathLength={1} />
          <path data-side className="jl-path jl-path-side" pathLength={1} />
        </svg>
        <ol className="jl-list">
          {entries.map((e, i) => {
            const hash = commitHash(e.title + e.year);
            const refs = [i === 0 ? "HEAD -> main" : null, e.branch ? `origin/${e.branch}` : null, `tag: v${e.year}`].filter(Boolean).join(", ");
            return (
              <li key={i} data-row className={`jl-row ${e.branch ? "jl-row-side" : ""}`}>
                <span data-year aria-hidden className="jl-year">{e.year}</span>
                <span data-node aria-hidden className="jl-node" />
                <article className="jl-card" onPointerMove={spot}>
                  <p className="jl-meta">
                    <span className="jl-hash">commit {hash}</span> <span className="jl-refs">({refs})</span>
                  </p>
                  <h3 className="title-2 mt-3">
                    <span className="sr-only">{e.title}</span>
                    <span aria-hidden data-scramble data-text={e.title}>{e.title}</span>
                  </h3>
                  <p className="body-6 mt-2 text-muted">{e.body}</p>
                  <p className="jl-date">Date: {e.year}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** A stable, git-looking short hash for a commit card (decoration only). */
function commitHash(s: string) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}
