"use client";
import { useEffect, useRef } from "react";

/**
 * A 3D torus rendered as ASCII text. No library, no canvas: one <pre> updated ~30 times a second.
 * Drag (or swipe) to spin it. Pauses when off screen; renders one still frame under reduced motion.
 */
const SHADES = ".,-~:;=!*#$@";

export default function AsciiTorus() {
  const pre = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const el = pre.current;
    if (!el) return;

    let cols = 48, rows = 24;
    let A = 0.6, B = 0.2; // rotation angles
    let vA = 0.04, vB = 0.02; // angular velocity
    let raf = 0, last = 0, visible = true;
    let drag: { x: number; y: number } | null = null;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fit the grid to the container width using the real width of one character.
    const measure = () => {
      const probe = document.createElement("span");
      probe.textContent = "M".repeat(10);
      el.appendChild(probe);
      const cw = probe.getBoundingClientRect().width / 10 || 7;
      el.removeChild(probe);
      cols = Math.max(24, Math.min(72, Math.floor(el.clientWidth / cw)));
      rows = Math.round(cols / 2);
    };

    const frame = () => {
      const out = new Array<string>(cols * rows).fill(" ");
      const z = new Float32Array(cols * rows);
      const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B);
      const R1 = 1, R2 = 2, K2 = 5;
      const K1x = (cols * K2 * 3) / (8 * (R1 + R2));
      const K1y = K1x / 2; // characters are about twice as tall as wide
      for (let t = 0; t < 6.283; t += 0.07) {
        const ct = Math.cos(t), st = Math.sin(t);
        for (let p = 0; p < 6.283; p += 0.02) {
          const cp = Math.cos(p), sp = Math.sin(p);
          const cx = R2 + R1 * ct, cy = R1 * st;
          const x = cx * (cB * cp + sA * sB * sp) - cy * cA * sB;
          const y = cx * (sB * cp - sA * cB * sp) + cy * cA * cB;
          const ooz = 1 / (K2 + cA * cx * sp + cy * sA);
          const xp = Math.floor(cols / 2 + K1x * ooz * x);
          const yp = Math.floor(rows / 2 - K1y * ooz * y);
          const L = cp * ct * sB - cA * ct * sp - sA * st + cB * (cA * st - ct * sA * sp);
          if (L > 0 && xp >= 0 && xp < cols && yp >= 0 && yp < rows) {
            const i = xp + yp * cols;
            if (ooz > z[i]) { z[i] = ooz; out[i] = SHADES[Math.min(11, Math.floor(L * 8))]; }
          }
        }
      }
      let s = "";
      for (let r = 0; r < rows; r++) s += out.slice(r * cols, r * cols + cols).join("") + "\n";
      el.textContent = s;
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 33) return;
      last = t;
      if (!drag) { // ease back toward the idle spin after a drag
        vA += (0.04 - vA) * 0.02;
        vB += (0.02 - vB) * 0.02;
      }
      A += vA; B += vB;
      frame();
    };

    const down = (e: PointerEvent) => { drag = { x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      vB = (e.clientX - drag.x) * 0.004;
      vA = (e.clientY - drag.y) * 0.004;
      drag = { x: e.clientX, y: e.clientY };
      if (still) { A += vA; B += vB; frame(); }
    };
    const up = () => { drag = null; };

    measure();
    frame();
    const ro = new ResizeObserver(() => { measure(); frame(); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    if (!still) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <pre
      ref={pre}
      aria-label="Rotating 3D torus drawn in ASCII characters. Drag to spin it."
      role="img"
      className="w-full cursor-grab touch-none select-none overflow-hidden font-mono text-xs leading-3 text-foreground active:cursor-grabbing"
    />
  );
}
