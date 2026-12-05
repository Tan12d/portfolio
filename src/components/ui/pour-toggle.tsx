"use client";
import { useId, useRef } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";
const DURATION = 1150;

// ---- the dripping edge, in a 100 x 160 box: the liquid fills y 0..100, drips hang below to at most y 160
const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
const B = 100;
/** The surface from x 100 to 0 along baseline y = b (same drips every time). */
function edge(b: number) {
  let d = "", x = 100, i = 0;
  while (x > 3) {
    const h = 1.2 + rnd(i) * 2.4; // half-width of the drip
    const c = x - h - 1.5 - rnd(i + 50) * 6; // drip centre
    if (c - h < 1) break;
    const L = 6 + Math.pow(rnd(i + 99), 1.6) * 52; // length: mostly short, a few long
    const s = b + (rnd(i + 7) - 0.5) * 2.5; // the surface wobbles a little between drips
    d += ` Q ${(x + c + h) / 2} ${s} ${c + h} ${b}`;
    d += ` C ${c + h * 0.35} ${b + L * 0.55} ${c + h * 0.95} ${b + L} ${c} ${b + L}`;
    d += ` C ${c - h * 0.95} ${b + L} ${c - h * 0.35} ${b + L * 0.55} ${c - h} ${b}`;
    x = c - h; i++;
  }
  return d + ` Q ${x / 2} ${b + 1} 0 ${b}`;
}
const EDGE = edge(B), BAND = edge(0);
// mask image (down: liquid on top, drips point down; up: mirrored)
const mask = (flip: boolean) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 160' preserveAspectRatio='none'><path ${flip ? "transform='matrix(1 0 0 -1 0 160)' " : ""}d='M0 0 H100 V${B}${EDGE} Z'/></svg>`,
  )}")`;
const MASK = { dark: mask(false), light: mask(true) };

/** The lime surface line that rides the edge of the pour (one viewport-sized layer, its own view transition). */
function edgeLayer(dir: Theme) {
  const el = document.createElement("div");
  el.className = "pour-edge";
  el.setAttribute("aria-hidden", "true");
  // band = the drip zone (100 x 60); "up" is mirrored so the surface sits at its bottom
  const flip = dir === "light" ? " transform='matrix(1 0 0 -1 0 60)'" : "";
  el.innerHTML = `<svg viewBox="0 0 100 60" preserveAspectRatio="none"><g${flip}><path class="pour-line" d="M100 0${BAND}"/></g></svg>`;
  return el;
}

/**
 * "Pour" theme toggle. The icon is a drop that fills with lime liquid in dark mode (a slow slosh)
 * and empties in light mode. The page change pours the new theme over the old one: dark drips
 * down from the top as ink, light floods up from the bottom, each led by a glowing lime surface
 * line (View Transitions: an SVG drip mask on the new page plus one edge layer, see globals.css).
 * Reduced motion or no View Transitions: an instant switch.
 */
export function PourToggle({ theme, onThemeChange, className, ...props }: Omit<React.ComponentPropsWithoutRef<"button">, "onClick"> & {
  theme?: Theme;
  onThemeChange: (theme: Theme) => void;
}) {
  const busy = useRef(false);
  const clip = "pour-" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const dark = theme === "dark";

  const toggle = () => {
    if (busy.current) return;
    const next: Theme = dark ? "light" : "dark";
    const root = document.documentElement;
    let layer: HTMLElement | null = null;
    const apply = () => {
      root.classList.toggle("dark", next === "dark"); // synchronous, so the transition snapshots the new theme
      onThemeChange(next);
    };
    if (typeof document.startViewTransition !== "function" || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

    busy.current = true;
    root.dataset.pour = next;
    root.style.setProperty("--pour-mask", MASK[next]);
    const vt = document.startViewTransition(() => {
      flushSync(apply);
      layer = edgeLayer(next); // only in the new state, so it is captured on its own above the page
      document.body.append(layer);
    });
    vt.ready.then(() => {
      const opts = { duration: DURATION, easing: "cubic-bezier(0.55, 0, 0.35, 1)", fill: "forwards" as const };
      // mask image is 160% of the screen tall; these positions take it from fully off-screen to fully covering
      const down = next === "dark";
      root.animate({ maskPosition: down ? ["0 266.667%", "0 0%"] : ["0 -166.667%", "0 100%"] }, { ...opts, pseudoElement: "::view-transition-new(root)" });
      root.animate({ transform: down ? ["translateY(-60%)", "translateY(100%)"] : ["translateY(100%)", "translateY(-60%)"] }, { ...opts, pseudoElement: "::view-transition-new(pour-edge)" });
      root.animate({ filter: ["none", down ? "brightness(.82)" : "brightness(1.12)"] }, { ...opts, pseudoElement: "::view-transition-old(root)" });
    }).catch(() => {});
    vt.finished.finally(() => {
      busy.current = false;
      layer?.remove();
      delete root.dataset.pour;
      root.style.removeProperty("--pour-mask");
    });
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={dark} className={cn("pour-toggle", className)} data-dark={dark || undefined} {...props}>
      <svg viewBox="0 0 24 24" aria-hidden>
        <defs>
          <clipPath id={clip}>
            <path d="M12 2.6C12 2.6 5.2 10 5.2 14.6a6.8 6.8 0 0 0 13.6 0C18.8 10 12 2.6 12 2.6Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <g className="pt-liquid">
            <path className="pt-wave" d="M-24 6q3-2.4 6 0t6 0t6 0t6 0t6 0t6 0t6 0t6 0V30H-24Z" />
          </g>
          <circle className="pt-bubble" cx="10" cy="18" r="0.9" />
          <circle className="pt-bubble pt-bubble-2" cx="14" cy="19" r="0.6" />
        </g>
        <path className="pt-drop" d="M12 2.6C12 2.6 5.2 10 5.2 14.6a6.8 6.8 0 0 0 13.6 0C18.8 10 12 2.6 12 2.6Z" />
        <path className="pt-shine" d="M8.4 14.2a3.6 3.6 0 0 0 2.2 3.4" />
      </svg>
    </button>
  );
}
