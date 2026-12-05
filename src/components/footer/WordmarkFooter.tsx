"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BADGE_PATH, Braces, Cursor, Laptop, Mug, Sparkle } from "./Doodles";
import { sfx } from "@/lib/sound";

/**
 * Footer wordmark: a giant "TANMOY" that fills its card, with stickers scattered over and behind
 * the letters. Move the mouse through them and they get nudged out of the way, twist a little, and
 * spring back when you leave.
 *
 * - The wordmark is measured once at a reference size and scaled so it spans the card at any width.
 * - Each sticker is placed in % of the card (separate spots for phones) and sits either behind the
 *   letters ("back") or in front ("front").
 * - Physics only runs while the pointer is moving through the card and stops as soon as everything
 *   settles. Touch screens and reduced motion get the still layout.
 */

type Sticker = {
  id: string;
  kind: "doodle" | "badge" | "photo";
  node?: React.ReactNode;
  x: number; y: number; size: number; // % of card width for size
  mx: number; my: number; msize: number; // phones
  rot: number;
  layer: "back" | "front";
  response?: number;
};

const STICKERS: Sticker[] = [
  { id: "laptop", kind: "doodle", node: <Laptop />, x: 27, y: 25, size: 14, mx: 30, my: 22, msize: 22, rot: -8, layer: "front", response: 0.9 },
  { id: "mug", kind: "doodle", node: <Mug />, x: 14, y: 80, size: 9, mx: 14, my: 80, msize: 15, rot: 10, layer: "front", response: 1.1 },
  { id: "braces", kind: "doodle", node: <Braces />, x: 63, y: 76, size: 11, mx: 62, my: 80, msize: 18, rot: -6, layer: "back", response: 1 },
  { id: "cursor", kind: "doodle", node: <Cursor />, x: 86, y: 22, size: 7.5, mx: 88, my: 20, msize: 12, rot: 14, layer: "front", response: 1.25 },
  { id: "sparkle", kind: "doodle", node: <Sparkle />, x: 4, y: 20, size: 6, mx: 6, my: 18, msize: 10, rot: 0, layer: "front", response: 1.3 },
  { id: "face", kind: "photo", x: 76, y: 70, size: 9.5, mx: 82, my: 74, msize: 16, rot: 8, layer: "front", response: 1 },
  { id: "hi", kind: "badge", x: 47, y: 47, size: 12.5, mx: 47, my: 50, msize: 21, rot: -10, layer: "front", response: 0.8 },
];

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

export default function WordmarkFooter({ word = "TANMOY" }: { word?: string }) {
  const card = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const nodes = useRef<(HTMLElement | null)[]>([]);
  const [fontSize, setFontSize] = useState<number | null>(null);
  const [compact, setCompact] = useState(false);

  // Fit the wordmark to the card's width.
  useEffect(() => {
    const host = card.current!, p = probe.current!;
    const fit = () => {
      const w = host.clientWidth;
      setCompact(w <= 600);
      const natural = p.offsetWidth; // width at 100px
      if (w > 0 && natural > 0) setFontSize((w * 0.94 / natural) * 100);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [word]);

  // Nudge physics: stickers are pushed away from the pointer and spring back.
  useEffect(() => {
    const host = card.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const bodies = STICKERS.map(() => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 }));
    let ptr: { x: number; y: number } | null = null;
    let raf = 0, last = 0;
    let lastTick = 0;

    const paint = (i: number) => {
      const b = bodies[i], el = nodes.current[i];
      if (el) el.style.transform = `translate(-50%, -50%) translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${STICKERS[i].rot + b.r}deg)`;
    };
    const reset = () => {
      cancelAnimationFrame(raf); raf = 0; last = 0; ptr = null;
      bodies.forEach((b, i) => { b.x = b.y = b.r = b.vx = b.vy = b.vr = 0; paint(i); });
    };
    const tick = (now: number) => {
      raf = 0;
      const dt = last ? clamp((now - last) / 1000, 1 / 240, 1 / 30) : 1 / 60;
      last = now;
      const w = host.clientWidth, h = host.clientHeight;
      const small = w <= 600;
      const scale = clamp(w / 1100, 0.45, 1.4);
      const range = 200 * scale, push = 110 * scale;
      let moving = false;
      bodies.forEach((b, i) => {
        const s = STICKERS[i];
        let tx = 0, ty = 0, tr = 0;
        if (ptr) {
          const cx = (w * (small ? s.mx : s.x)) / 100, cy = (h * (small ? s.my : s.y)) / 100;
          let dx = cx - ptr.x, dy = cy - ptr.y;
          const len = Math.hypot(dx, dy);
          if (len < range) {
            if (len < 0.1) { dx = Math.cos(i * 2.4); dy = Math.sin(i * 2.4); }
            const f = Math.pow(1 - len / range, 1.4) * push * (s.response ?? 1);
            const d = Math.max(len, 1);
            tx = (dx / d) * f; ty = (dy / d) * f;
            tr = clamp((tx - ty * 0.3) / push, -1, 1) * 16;
          }
        }
        const k = 120, damp = Math.exp(-14 * dt);
        b.vx = (b.vx + (tx - b.x) * k * dt) * damp;
        b.vy = (b.vy + (ty - b.y) * k * dt) * damp;
        b.vr = (b.vr + (tr - b.r) * k * dt) * damp;
        b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
        if (Math.abs(tx - b.x) + Math.abs(ty - b.y) + Math.abs(tr - b.r) + Math.abs(b.vx) + Math.abs(b.vy) > 0.06) moving = true;
        else { b.x = tx; b.y = ty; b.r = tr; b.vx = b.vy = b.vr = 0; }
        paint(i);
      });
      if (moving) raf = requestAnimationFrame(tick); else last = 0;
    };
    const wake = () => { if (!raf && fine.matches && !reduce.matches) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const r = host.getBoundingClientRect();
      ptr = { x: e.clientX - r.left, y: e.clientY - r.top };
      // A soft "whoosh" when the pointer first sweeps through, at most every couple of seconds.
      const now = performance.now();
      if (now - lastTick > 2000) { lastTick = now; sfx("pop"); }
      wake();
    };
    const leave = () => { ptr = null; wake(); };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    const onPref = () => reset();
    reduce.addEventListener("change", onPref);
    return () => {
      reset();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      reduce.removeEventListener("change", onPref);
    };
  }, []);

  const place = (s: Sticker): React.CSSProperties => ({
    left: `${compact ? s.mx : s.x}%`,
    top: `${compact ? s.my : s.y}%`,
    width: `${compact ? s.msize : s.size}%`,
    transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
  });

  const render = (layer: "back" | "front") =>
    STICKERS.map((s, i) => {
      if (s.layer !== layer) return null;
      const common = { ref: (el: HTMLElement | null) => { nodes.current[i] = el; }, style: place(s) };
      if (s.kind === "badge")
        return (
          <Link key={s.id} href="/contact" {...common} className="fw-sticker fw-badge" data-cursor="Say hi" aria-label="Say hi! Go to the contact page">
            <svg viewBox="0 0 100 100" width="100%" aria-hidden>
              <path d={BADGE_PATH} fill="var(--fw-lime)" stroke="var(--fw-ink)" strokeWidth="2.6" />
              <text x="50" y="47" textAnchor="middle" className="fw-badge-text">SAY</text>{" "}
              <text x="50" y="68" textAnchor="middle" className="fw-badge-text">HI!</text>
            </svg>
          </Link>
        );
      if (s.kind === "photo")
        return (
          <span key={s.id} {...common} className="fw-sticker fw-photo" aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.png" alt="" draggable={false} />
          </span>
        );
      return <span key={s.id} {...common} className="fw-sticker" aria-hidden>{s.node}</span>;
    });

  return (
    <div ref={card} className="fw-card relative w-full overflow-hidden rounded-3xl" style={{ aspectRatio: compact ? "1.6 / 1" : "2.6 / 1" }}>
      {/* Measuring copy at 100px */}
      <span ref={probe} className="fw-word pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap" style={{ fontSize: 100 }} aria-hidden>{word}</span>

      <div className="fw-layer absolute inset-0 z-[1]">{render("back")}</div>
      <p className="fw-word pointer-events-none absolute inset-0 z-[2] grid place-items-center whitespace-nowrap" style={{ fontSize: fontSize ?? undefined, opacity: fontSize ? 1 : 0 }}>
        {word}
      </p>
      <div className="fw-layer absolute inset-0 z-[3]">{render("front")}</div>
    </div>
  );
}
