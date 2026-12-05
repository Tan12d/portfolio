"use client";
import { useEffect, useRef } from "react";
import { DRAG, INTERACTIVE, TEXT } from "@/components/SquishyCursor";
import { useAccentRgb } from "@/hooks/useAccentRgb";

/**
 * Drafting cursor (our own take on a CAD / blueprint pointer), switchable with the squishy cursor:
 * - hairline crosshair across the screen, with a clear gap around the point (tighter while pressed)
 * - rulers along the top and left edge: a tick every 10px, longer every 50px, a number every 100px
 * - x / y readout chip next to the point; the dot opens into a ring over links and buttons
 * - drag on empty page to measure (length and angle; Shift snaps to 45°, Esc cancels); it fades after 2.5s
 * - click on empty page to drop a pin with its coordinates (4 at most, each fades after 8s)
 * Everything is drawn on one fixed canvas that ignores the pointer, so clicks and scrolling are untouched.
 * Measuring never starts on links, fields, canvases or draggable widgets, and stops if you select text.
 */

const RULER = 20;
const PIN_LIFE = 8000;
const MEASURE_HOLD = 2500;
const FADE = 600;
const MAX_PINS = 4;
const NO_MEASURE = `${INTERACTIVE}, ${TEXT}, ${DRAG}, canvas, iframe, video, [draggable="true"], model-viewer`;

type Measure = { x1: number; y1: number; x2: number; y2: number; live: boolean; end: number };

export default function DraftingCursor() {
  const ref = useRef<HTMLCanvasElement>(null);
  const accent = useAccentRgb();
  const accentRef = useRef(accent);
  const wakeRef = useRef<() => void>(() => {});
  useEffect(() => { accentRef.current = accent; wakeRef.current(); }, [accent]);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    let w = 0, h = 0, dpr = 1, raf = 0;
    const p = { x: 0, y: 0, in: false, over: false, text: false, down: false };
    let m: Measure | null = null;
    const pins: { x: number; y: number; t: number }[] = [];
    const css = (name: string, fallback: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

    const chip = (text: string, x: number, y: number, bg: string, fg: string, alpha = 1) => {
      ctx.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
      const tw = ctx.measureText(text).width + 12;
      const cx = Math.min(Math.max(x, 4), w - tw - 4), cy = Math.min(Math.max(y, 4), h - 22);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.roundRect(cx, cy, tw, 18, 5); ctx.fill();
      ctx.fillStyle = fg;
      ctx.fillText(text, cx + 6, cy + 13);
    };

    const draw = () => {
      raf = 0;
      const now = performance.now();
      const ink = css("--fg", "#f5f5f5"), paper = css("--bg", "#0a0a0a");
      // The lime accent vanishes on a white page, so light theme draws a darker shade of it
      // (55%, close to --accent-ink), still following the accent picker.
      const light = !document.documentElement.classList.contains("dark");
      const [r, g, b] = (accentRef.current.match(/[\d.]+/g) ?? ["204", "255", "0"]).map(Number);
      const acc = light ? `rgb(${Math.round(r * 0.55)}, ${Math.round(g * 0.55)}, ${Math.round(b * 0.55)})` : accentRef.current;
      const onAcc = light ? "#ffffff" : "#0a0a0a";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;

      // Pins: oldest first; drop the expired ones.
      while (pins.length && now - pins[0].t > PIN_LIFE) pins.shift();
      for (const pin of pins) {
        const a = Math.min(1, (PIN_LIFE - (now - pin.t)) / FADE);
        ctx.globalAlpha = a;
        ctx.fillStyle = acc;
        ctx.beginPath(); ctx.arc(pin.x, pin.y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = acc; ctx.beginPath(); ctx.moveTo(pin.x + 4, pin.y - 4); ctx.lineTo(pin.x + 12, pin.y - 12); ctx.stroke();
        chip(`${Math.round(pin.x)}, ${Math.round(pin.y)}`, pin.x + 12, pin.y - 30, ink, paper, a);
      }

      // Measurement: a dimension line with end ticks and a length · angle label.
      if (m && !m.live && now - m.end > MEASURE_HOLD) m = null;
      if (m) {
        const a = m.live ? 1 : Math.min(1, (MEASURE_HOLD - (now - m.end)) / FADE);
        const dx = m.x2 - m.x1, dy = m.y2 - m.y1, len = Math.hypot(dx, dy);
        if (len > 3) {
          const nx = (-dy / len) * 6, ny = (dx / len) * 6;
          ctx.globalAlpha = a;
          ctx.strokeStyle = acc; ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(m.x1, m.y1); ctx.lineTo(m.x2, m.y2);
          ctx.moveTo(m.x1 - nx, m.y1 - ny); ctx.lineTo(m.x1 + nx, m.y1 + ny);
          ctx.moveTo(m.x2 - nx, m.y2 - ny); ctx.lineTo(m.x2 + nx, m.y2 + ny);
          ctx.stroke();
          ctx.lineWidth = 1;
          const deg = Math.round((Math.atan2(-dy, dx) * 180) / Math.PI);
          chip(`${Math.round(len)}px · ${deg}°  Δ${Math.round(Math.abs(dx))}×${Math.round(Math.abs(dy))}`, (m.x1 + m.x2) / 2 + 8, (m.y1 + m.y2) / 2 + 8, acc, onAcc, a);
        }
      }

      if (p.in) {
        const x = Math.round(p.x) + 0.5, y = Math.round(p.y) + 0.5;
        if (p.text) {
          // Over a text field the crosshair steps aside for a plain I-beam.
          ctx.globalAlpha = 0.9; ctx.strokeStyle = ink;
          ctx.beginPath();
          ctx.moveTo(x, y - 9); ctx.lineTo(x, y + 9);
          ctx.moveTo(x - 3, y - 9); ctx.lineTo(x + 3, y - 9);
          ctx.moveTo(x - 3, y + 9); ctx.lineTo(x + 3, y + 9);
          ctx.stroke();
        } else {
          const gap = p.down ? 5 : 9;
          ctx.globalAlpha = 0.35; ctx.strokeStyle = ink;
          ctx.beginPath();
          ctx.moveTo(RULER, y); ctx.lineTo(x - gap, y); ctx.moveTo(x + gap, y); ctx.lineTo(w, y);
          ctx.moveTo(x, RULER); ctx.lineTo(x, y - gap); ctx.moveTo(x, y + gap); ctx.lineTo(x, h);
          ctx.stroke();

          // Rulers.
          ctx.globalAlpha = 0.85; ctx.fillStyle = paper;
          ctx.fillRect(0, 0, w, RULER); ctx.fillRect(0, 0, RULER, h);
          ctx.globalAlpha = 0.5; ctx.strokeStyle = ink;
          ctx.beginPath();
          for (let i = RULER; i < w; i += 10) { const l = i % 100 === 0 ? 10 : i % 50 === 0 ? 7 : 4; ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, l); }
          for (let i = RULER; i < h; i += 10) { const l = i % 100 === 0 ? 10 : i % 50 === 0 ? 7 : 4; ctx.moveTo(0, i + 0.5); ctx.lineTo(l, i + 0.5); }
          ctx.moveTo(0, RULER - 0.5); ctx.lineTo(w, RULER - 0.5); ctx.moveTo(RULER - 0.5, 0); ctx.lineTo(RULER - 0.5, h);
          ctx.stroke();
          ctx.fillStyle = ink; ctx.font = "9px ui-monospace, SFMono-Regular, Menlo, monospace";
          for (let i = 100; i < w; i += 100) ctx.fillText(String(i), i + 2, 17);
          for (let i = 100; i < h; i += 100) { ctx.save(); ctx.translate(16, i - 2); ctx.rotate(-Math.PI / 2); ctx.fillText(String(i), 0, 0); ctx.restore(); }
          // Where the pointer sits on each ruler.
          ctx.globalAlpha = 1; ctx.fillStyle = acc;
          ctx.fillRect(x - 1, 0, 2, RULER); ctx.fillRect(0, y - 1, RULER, 2);

          // Marker: a dot, or a ring over things you can click.
          ctx.strokeStyle = acc; ctx.fillStyle = acc;
          ctx.beginPath();
          if (p.over) { ctx.lineWidth = 1.5; ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 1; }
          else { ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill(); }

          if (!m?.live) chip(`${Math.round(p.x)}, ${Math.round(p.y)}`, p.x + 14, p.y + 14, ink, paper, 0.9);
        }
      }
      ctx.globalAlpha = 1;
      if (pins.length || (m && !m.live)) raf = requestAnimationFrame(draw); // keep fading
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
    wakeRef.current = wake;

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      wake();
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      p.x = e.clientX; p.y = e.clientY; p.in = true;
      const t = e.target instanceof Element ? e.target : null;
      p.over = !!t?.closest(INTERACTIVE);
      p.text = !!t?.closest(TEXT);
      if (m?.live) {
        if (String(window.getSelection() ?? "")) m = null; // the visitor is selecting text, not measuring
        else {
          let dx = p.x - m.x1, dy = p.y - m.y1;
          if (e.shiftKey) {
            const len = Math.hypot(dx, dy), ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4);
            dx = Math.cos(ang) * len; dy = Math.sin(ang) * len;
          }
          m.x2 = m.x1 + dx; m.y2 = m.y1 + dy;
        }
      }
      wake();
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      p.down = true;
      const t = e.target instanceof Element ? e.target : null;
      if (!t?.closest(NO_MEASURE)) m = { x1: e.clientX, y1: e.clientY, x2: e.clientX, y2: e.clientY, live: true, end: 0 };
      wake();
    };
    const up = () => {
      p.down = false;
      if (m?.live) {
        if (Math.hypot(m.x2 - m.x1, m.y2 - m.y1) < 4) {
          pins.push({ x: m.x1, y: m.y1, t: performance.now() });
          if (pins.length > MAX_PINS) pins.shift();
          m = null;
        } else { m.live = false; m.end = performance.now(); }
      }
      wake();
    };
    // Scrolling moves the page under a still mouse without a pointermove, so re-check what is under it.
    const scroll = () => {
      if (!p.in) return;
      const t = document.elementFromPoint(p.x, p.y);
      p.over = !!t?.closest(INTERACTIVE);
      p.text = !!t?.closest(TEXT);
      wake();
    };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape" && m) { m = null; wake(); } };
    const leave = (e: PointerEvent) => { if (!e.relatedTarget) { p.in = false; wake(); } };

    resize();
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    addEventListener("pointerup", up, { passive: true });
    addEventListener("keydown", key);
    addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerout", leave);
    // Theme switches change --fg / --bg.
    const mo = new MutationObserver(wake);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      removeEventListener("keydown", key);
      removeEventListener("scroll", scroll);
      document.removeEventListener("pointerout", leave);
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[9999] h-screen w-screen" />;
}
