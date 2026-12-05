"use client";
import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "motion/react";

/* ══ Stacked bars ═════════════════════════════════════════
   "Stacked bars" free block from Bencho (bencho.dev, by Lorenzo Cabra), adapted for this site:
   it draws real visits from /api/visits instead of seeded sample data, imports from `motion`
   (the current name of framer-motion), and copes with days that have no visits yet.

   ── RUN ALONG IT ────────────────────────────────────────
   The column under the pointer gets a ring round its whole stack,
   the rest step back (their colour mixed toward the slab, never
   faded), and one tooltip glides beside it on a spring with the
   date, the total and what made it up.

   ── DAY / WEEK ──────────────────────────────────────────
   Swaps the dataset; every segment eases to its new height and
   offset a beat after its left neighbour. The same transition
   grows the bars out of the baseline the first time the card is
   seen. */

const PAD = 16; // the card's padding; the plot is its width less this either side
const CH = 104; // room above the baseline
const BH = 22; // room below it for the new-visitor bars
const SEG_GAP = 2;
const LIFT = 2; // air between the baseline and the bars either side of it
const TIP_W = 132;
const SPRING = { type: "spring" as const, stiffness: 380, damping: 34 };

const CATS = ["Direct", "Search", "Social", "Referral"] as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export type VisitDay = { date: string; direct: number; search: number; social: number; referral: number; fresh: number };
type Mode = "Day" | "Week";
type Bar = { vals: number[]; esc: number; label: string; short: string };

const fmtDay = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}`;
};

/* Real data: the last n days, or the last n weeks (7-day groups ending today). */
function buildBars(days: VisitDay[], mode: Mode, n: number): Bar[] {
  const vals = (d: VisitDay) => [d.direct, d.search, d.social, d.referral];
  if (mode === "Day") {
    return days.slice(-n).map((d) => ({ vals: vals(d), esc: d.fresh, label: fmtDay(d.date), short: fmtDay(d.date) }));
  }
  const out: Bar[] = [];
  for (let end = days.length; end > 0 && out.length < n; end -= 7) {
    const wk = days.slice(Math.max(0, end - 7), end);
    const totals = wk.reduce((a, d) => a.map((v, k) => v + vals(d)[k]), [0, 0, 0, 0]);
    const first = wk[0].date, last = wk[wk.length - 1].date;
    const sameMonth = first.slice(5, 7) === last.slice(5, 7);
    out.unshift({
      vals: totals,
      esc: wk.reduce((s, d) => s + d.fresh, 0),
      label: sameMonth ? `${fmtDay(first)} – ${Number(last.slice(8))}` : `${fmtDay(first)} – ${fmtDay(last)}`,
      short: fmtDay(first),
    });
  }
  return out;
}

const fmt = (v: number) => Math.round(v).toLocaleString("en-US");
const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);

export function StackedBars({
  days,
  colour = "Colour",
  bars = 20,
  gap = 6,
}: {
  days: VisitDay[];
  colour?: "Mono" | "Colour";
  bars?: number;
  gap?: number;
}) {
  const [mode, setMode] = useState<Mode>("Day");
  const data = useMemo(() => buildBars(days, mode, Math.max(2, Math.round(bars))), [days, mode, bars]);
  const n = Math.max(1, data.length);
  const [at, setAt] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement | null>(null);
  const plot = useRef<HTMLDivElement | null>(null);
  /* follows the card's width (Bencho's block is a fixed 300px) */
  const [CW, setCW] = useState(300 - PAD * 2);
  useEffect(() => {
    const el = root.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => setCW(Math.max(160, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* grow in once, the first time the card is on screen */
  useEffect(() => {
    const el = root.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  /* geometry: the gap gives way before a bar gets thinner than 3px,
     so 30 bars at the widest gap still draw */
  const g = n > 1 ? Math.max(1, Math.min(gap, (CW - 3 * n) / (n - 1))) : 0;
  const bw = (CW - g * (n - 1)) / n;
  const r = Math.min(2.5, bw / 2);
  const totals = data.map((b) => sum(b.vals));
  const maxT = Math.max(1, ...totals); // never divide by zero on a quiet stretch
  const maxE = Math.max(1, ...data.map((b) => b.esc));
  const scale = (CH - LIFT - 2 - SEG_GAP * (CATS.length - 1)) / maxT;
  const layout = data.map((b) => {
    let y = 0;
    const segs = b.vals.map((v) => {
      const h = v > 0 ? Math.max(2, v * scale) : 0; // empty sources take no room
      const s = { bottom: y, h };
      y += h > 0 ? h + SEG_GAP : 0;
      return s;
    });
    return { segs, top: Math.max(0, y - SEG_GAP), esc: b.esc > 0 ? Math.max(3, (b.esc / maxE) * (BH - LIFT - 2)) : 0 };
  });

  /* the headline pops in on a change: every character is keyed by a
     generation, so a new total plays one short entrance, left to right.
     The first paint does not play it; only a change does. */
  const total = sum(totals);
  const [gen, setGen] = useState(0);
  const last = useRef(total);
  useEffect(() => {
    if (last.current === total) return;
    last.current = total;
    setGen((g) => g + 1);
  }, [total]);

  /* ring and tooltip: placed at once when they appear, glide after */
  const ringX = useMotionValue(0);
  const ringY = useMotionValue(0);
  const ringH = useMotionValue(0);
  const tipX = useMotionValue(0);
  const was = useRef<number | null>(null);
  useEffect(() => {
    if (at === null || at >= n || !layout[at]) { was.current = null; return; }
    const L = layout[at];
    const left = at * (bw + g);
    const x = left - 3;
    const up = seen ? L.top : 0;
    const down = seen ? L.esc : 0;
    const y = CH - LIFT - up - 3;
    const h = up + LIFT + 1 + LIFT + down + 6;
    /* beside the column: right while it fits there, else left */
    const right = left + bw + 8;
    const tx = right + TIP_W <= CW || left - 8 - TIP_W < 0 ? Math.min(CW - TIP_W, right) : left - 8 - TIP_W;
    const go = (mv: typeof ringX, v: number) => {
      if (was.current === null) mv.set(v);
      else animate(mv, v, SPRING);
    };
    go(ringX, x); go(ringY, y); go(ringH, h); go(tipX, tx);
    was.current = at;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at, n, bw, g, mode, seen, CW]);

  const pick = (e: React.PointerEvent) => {
    const b = plot.current?.getBoundingClientRect();
    if (!b || b.width === 0) return;
    const i = Math.floor(((e.clientX - b.left) / b.width) * n);
    setAt(Math.max(0, Math.min(n - 1, i)));
  };

  const cur = at !== null && at < n ? data[at] : null;
  const top2 = cur ? cur.vals.map((v, k) => ({ v, k })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 2) : [];

  return (
    <div
      ref={root}
      className="stb"
      data-colour={colour === "Colour" ? "on" : "off"}
      data-scrub={cur ? "" : undefined}
      style={{ ["--stb-r" as string]: `${r}px`, ["--stb-rr" as string]: `${r + 3}px` } as CSSProperties}
    >
      <div className="stb-head">
        <div className="stb-titles">
          <div className="stb-title">Traffic</div>
          <div className="stb-sub">Last {n} {mode === "Day" ? "days" : "weeks"}</div>
        </div>
        <div className="stb-seg-ctl" data-mode={mode} role="tablist" aria-label="Group visits by">
          <span className="stb-thumb" aria-hidden />
          {(["Day", "Week"] as Mode[]).map((m) => (
            <button key={m} type="button" role="tab" aria-selected={mode === m} data-on={mode === m || undefined} className="stb-tab" onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="stb-figure">
        <span className="stb-num" aria-label={`${fmt(total)} visits`}>
          {fmt(total).split("").map((ch, i) => (
            <span key={`${gen}-${i}`} className="stb-digit" data-pop={gen > 0 || undefined} style={{ ["--i" as string]: i } as CSSProperties} aria-hidden>
              {ch}
            </span>
          ))}
        </span>
        <span className="stb-unit">visits</span>
      </div>

      <div
        ref={plot}
        className="stb-plot"
        style={{ height: CH + 1 + BH }}
        onPointerDown={(e) => {
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* scripted */ }
          pick(e);
        }}
        onPointerMove={pick}
        onPointerUp={(e) => {
          try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* scripted */ }
          if (e.pointerType !== "mouse") setAt(null);
        }}
        onPointerCancel={() => setAt(null)}
        onPointerLeave={() => setAt(null)}
        data-cursor=""
      >
        <span className="stb-base" style={{ top: CH }} />
        {total === 0 && <span className="stb-empty">No visits recorded yet</span>}
        {data.map((_, i) => (
          <div key={i} className="stb-col" data-on={at === i || undefined} style={{ left: i * (bw + g), width: bw, ["--i" as string]: i } as CSSProperties}>
            {layout[i].segs.map((s, k) => (
              <span
                key={k}
                className="stb-bar"
                style={{
                  ["--c" as string]: `var(--stb-c${k + 1})`,
                  bottom: BH + 1 + LIFT + (seen ? s.bottom : 0),
                  height: seen ? s.h : 0,
                } as CSSProperties}
              />
            ))}
            <span className="stb-esc" style={{ top: CH + 1 + LIFT, height: seen ? layout[i].esc : 0 }} />
          </div>
        ))}

        <motion.span className="stb-ring" aria-hidden style={{ x: ringX, y: ringY, height: ringH, width: bw + 6 }} />

        <motion.div className="stb-tip" style={{ x: tipX, width: TIP_W }} aria-hidden={!cur}>
          {cur && (
            <>
              <div className="stb-tip-head">
                <span>{cur.label}</span>
                <b>{fmt(totals[at!])}</b>
              </div>
              {top2.map(({ v, k }) => (
                <div className="stb-tip-row" key={CATS[k]}>
                  <i style={{ ["--c" as string]: `var(--stb-c${k + 1})` } as CSSProperties} />
                  <span>{CATS[k]}</span>
                  <b>{fmt(v)}</b>
                </div>
              ))}
              <div className="stb-tip-row" data-esc="">
                <i />
                <span>New visitors</span>
                <b>{cur.esc}</b>
              </div>
            </>
          )}
        </motion.div>
      </div>

      <div className="stb-axis">
        <span>{data[0]?.short}</span>
        <span>{data[n - 1]?.short}</span>
      </div>
    </div>
  );
}
