"use client";
import { useEffect, useRef, useState } from "react";
import { annotate, annotationGroup } from "rough-notation";
import type { RoughAnnotation, RoughAnnotationConfig } from "rough-notation/lib/model";

/**
 * Hand-drawn notes on the home hero, played one after another with rough-notation's annotationGroup:
 * underline the first accent word of the heading, circle the second, then highlight the intro phrase.
 * Targets, in page order: the heading's two accent words (`h1 em`, from withAccents) and the element
 * marked data-annotate in the intro. A highlight target must be position: relative so its text paints
 * above the fill rough-notation inserts before it.
 *
 * Starts after the boot intro and the hero entrance, redraws without animation on resize, and draws
 * instantly for reduced motion. Sets data-annotated on the wrapper once the highlight starts, so the
 * highlighted text can switch to its on-accent colour only when the fill is behind it.
 */
const STEPS: { type: RoughAnnotationConfig["type"]; color: "accent" | "pink"; duration: number; padding?: number; strokeWidth?: number }[] = [
  { type: "underline", color: "accent", duration: 700, padding: 2, strokeWidth: 3 },
  { type: "circle", color: "pink", duration: 900, padding: 8, strokeWidth: 2.5 },
  { type: "highlight", color: "accent", duration: 900, padding: 2 },
];

export default function HeroAnnotations({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const html = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let notes: RoughAnnotation[] = [];
    let timers: ReturnType<typeof setTimeout>[] = [];
    let ro: ResizeObserver | undefined;

    const draw = (animate: boolean) => {
      notes.forEach((n) => n.remove());
      ro?.disconnect();
      const targets = [...root.querySelectorAll<HTMLElement>("h1 em, [data-annotate]")];
      // rough-notation can't read CSS variables, so resolve the colours first.
      const css = getComputedStyle(html);
      const colors = { accent: `hsl(${css.getPropertyValue("--accent").trim()})`, pink: css.getPropertyValue("--neon-pink").trim() };
      notes = targets.slice(0, STEPS.length).map((el, i) => {
        const s = STEPS[i];
        return annotate(el, { type: s.type, color: colors[s.color], animationDuration: s.duration, padding: s.padding, strokeWidth: s.strokeWidth, iterations: 1, multiline: true, animate });
      });
      annotationGroup(notes).show();
      // The highlight is the last step: flip the text colour as its fill starts.
      const highlightAt = !animate ? 0 : STEPS.slice(0, -1).reduce((t, s) => t + s.duration, 0);
      timers.push(setTimeout(() => setDone(true), highlightAt));
      // Layout changes (resize, font load) move the text: redraw in place without animating.
      ro = new ResizeObserver(() => notes.forEach((n) => { n.animate = false; n.hide(); n.show(); }));
      ro.observe(root);
    };

    // Wait for the boot intro to finish, then for the hero entrance (0.7 s) to settle.
    const start = () => {
      if (html.classList.contains("booting")) return;
      mo.disconnect();
      timers.push(setTimeout(() => { draw(!reduce); drawn = true; }, reduce ? 0 : 900));
    };
    let drawn = false;
    const mo = new MutationObserver(start);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    start();
    // A new accent colour (set as an inline style on <html>) redraws in the new colour, no animation.
    const accent = new MutationObserver(() => { if (drawn) draw(false); });
    accent.observe(html, { attributes: true, attributeFilter: ["style"] });

    return () => {
      mo.disconnect();
      accent.disconnect();
      ro?.disconnect();
      timers.forEach(clearTimeout);
      timers = [];
      notes.forEach((n) => n.remove());
      notes = [];
    };
  }, []);

  return <div ref={ref} className={`group/notes ${className ?? ""}`} data-annotated={done || undefined}>{children}</div>;
}
