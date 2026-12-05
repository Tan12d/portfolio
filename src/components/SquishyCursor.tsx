"use client";
import { useEffect, useRef } from "react";
import { sfx } from "@/lib/sound";

/**
 * Squishy label cursor: a jelly dot that stretches along the direction of motion and morphs into a
 * labelled pill over links and buttons, or a thin bar over text fields. The label comes from context:
 * where a link goes ("Read post", "Play", "GitHub ↗"), what a button says it does ("Close", "Next"),
 * or what the element is ("Drag", "Toggle").
 *
 * - Add data-cursor="Label" to any element to choose its label (data-cursor="" shows the pill with no text).
 * - One fixed element, transforms only. The animation loop stops once the dot settles, so an idle page costs nothing.
 */

type Mode = "dot" | "pill" | "text";

export const DRAG = '[aria-label*="drag" i], [style*="grab"], [role="slider"], input[type="range"]';
export const INTERACTIVE = `a[href], button, [role="button"], [role="link"], [role="tab"], [role="option"], [role="menuitem"], summary, label[for], select, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], [data-cursor], ${DRAG}`;
export const TEXT = 'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

// Where an internal link goes decides the verb.
const ROUTES: [RegExp, string][] = [
  [/^\/blog\/.+/, "Read post"],
  [/^\/blog\/?$/, "Read"],
  [/^\/projects/, "See work"],
  [/^\/gallery/, "View art"],
  [/^\/games/, "Play"],
  [/^\/gestures/, "Try it"],
  [/^\/terminal/, "Type"],
  [/^\/guestbook/, "Sign"],
  [/^\/quotes/, "Read"],
  [/^\/contact/, "Say hi"],
  [/^\/about/, "Meet me"],
  [/^\/dashboard/, "Stats"],
  [/^\/explore/, "Explore"],
  [/^\/privacy/, "Read"],
  [/^\/$/, "Home"],
];

// Well-known outside sites get their own name.
const HOSTS: [RegExp, string][] = [
  [/github\.com$/, "GitHub ↗"],
  [/linkedin\.com$/, "LinkedIn ↗"],
  [/(twitter|x)\.com$/, "X ↗"],
  [/(youtube\.com|youtu\.be)$/, "Watch ↗"],
  [/artstation\.com$/, "ArtStation ↗"],
  [/creativecommons\.org$/, "Licence ↗"],
];

// Buttons: matched against their aria-label, title or text, first match wins.
const ACTIONS: [RegExp, string][] = [
  [/back to top|scroll to top/, "Top"],
  [/close|dismiss|^esc$/, "Close"],
  [/search/, "Search"],
  [/theme|dark mode|light mode/, "Theme"],
  [/chat/, "Chat"],
  [/next/, "Next"],
  [/prev|previous/, "Back"],
  [/go to slide/, "Go"],
  [/copy/, "Copy"],
  [/accent|colou?r/, "Colour"],
  [/enter the site|press any key/, "Enter"],
  [/restart|reset|again|retry/, "Restart"],
  [/rock|paper|scissors/, "Throw"],
  [/contact|hire/, "Say hi"],
  [/sign/, "Sign"],
  [/pause/, "Pause"],
  [/play/, "Play"],
  [/menu/, "Menu"],
  [/send|submit/, "Send"],
];

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** A short label for what clicking this element will actually do. "" shows a plain blob with no text. */
function labelFor(el: Element): string {
  const custom = el.closest("[data-cursor]")?.getAttribute("data-cursor");
  if (custom != null) return custom;

  if (el.matches(DRAG)) return el.matches('[role="slider"], input[type="range"]') ? "Slide" : "Drag";

  if (el instanceof HTMLAnchorElement) {
    const href = el.getAttribute("href") ?? "";
    if (el.hasAttribute("download")) return "Download";
    if (href.startsWith("mailto:")) return "Email";
    if (href.startsWith("tel:")) return "Call";
    if (href === "#main") return "Skip";
    if (href === "#top" || href === "#") return "Top";
    if (href.startsWith("#")) return "Jump";
    if (el.host && el.host !== location.host) {
      const host = el.hostname.replace(/^www\./, "");
      return HOSTS.find(([re]) => re.test(host))?.[1] ?? "Visit ↗";
    }
    if (el.getAttribute("aria-current") === "page" || el.pathname === location.pathname && !el.hash) return "You're here";
    return ROUTES.find(([re]) => re.test(el.pathname))?.[1] ?? "Go";
  }

  if (el instanceof HTMLSelectElement) return "Choose";
  if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) return "Toggle";
  if (el.matches('[role="tab"]')) return "Switch";
  if (el.matches('[role="option"], [role="menuitem"], label[for]')) return "Pick";

  // Buttons: read what the button says about itself.
  const name = (el.getAttribute("aria-label") || el.getAttribute("title") || el.textContent || "").trim().replace(/\s+/g, " ");
  const lower = name.toLowerCase();
  // Dropdown triggers (navbar Work / Play / About) open a menu, whatever their text says.
  if (el.hasAttribute("aria-expanded") && !/chat/.test(lower)) return el.getAttribute("aria-expanded") === "true" ? "Less" : "More";
  const hit = ACTIONS.find(([re]) => re.test(lower));
  if (hit) return hit[1];
  // A bare <button> defaults to type="submit", so only count it as a send button inside a form.
  if ((el as HTMLButtonElement).type === "submit" && el.closest("form")) return "Send";
  // Short visible text ("Rock", "Copy link") is already the clearest label.
  if (name && name.length <= 12) return cap(name);
  return "";
}

export default function SquishyCursor() {
  const posRef = useRef<HTMLDivElement>(null);
  const shapeRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pos = posRef.current!, shape = shapeRef.current!, text = textRef.current!;
    const s = { x: -100, y: -100, tx: -100, ty: -100, stretch: 1, angle: 0, w: 12, h: 12, mode: "dot" as Mode, down: false, visible: false };
    let raf = 0;

    const size = () => {
      if (s.mode === "pill") {
        // No label: a plain 32px blob that still says "this is clickable".
        if (!text.textContent) return { w: 32, h: 32 };
        return { w: Math.max(44, text.scrollWidth + 28), h: 32 };
      }
      if (s.mode === "text") return { w: 3, h: 24 };
      return { w: 12, h: 12 };
    };

    const tick = () => {
      const px = s.x, py = s.y;
      s.x += (s.tx - s.x) * 0.28;
      s.y += (s.ty - s.y) * 0.28;
      const vx = s.x - px, vy = s.y - py, speed = Math.hypot(vx, vy);

      // Stretch only as a dot; pills and text bars stay upright and calm.
      const target = s.mode === "dot" ? Math.min(1 + speed / 16, 1.9) : 1;
      s.stretch += (target - s.stretch) * 0.25;
      if (speed > 0.4) s.angle = Math.atan2(vy, vx) * (180 / Math.PI);

      const { w, h } = size();
      s.w += (w - s.w) * 0.25;
      s.h += (h - s.h) * 0.25;

      const press = s.down ? 0.82 : 1;
      pos.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      shape.style.width = `${s.w}px`;
      shape.style.height = `${s.h}px`;
      shape.style.transform =
        `translate(-50%, -50%) rotate(${s.mode === "dot" ? s.angle : 0}deg) scale(${s.stretch * press}, ${press / s.stretch})`;

      const settled = Math.abs(s.tx - s.x) < 0.1 && Math.abs(s.ty - s.y) < 0.1 && Math.abs(s.stretch - target) < 0.005 && Math.abs(s.w - w) < 0.1 && Math.abs(s.h - h) < 0.1;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const setMode = (mode: Mode, label = "") => {
      if (mode === s.mode && text.textContent === label) return;
      if (mode === "pill" && s.mode !== "pill") sfx("pop");
      s.mode = mode;
      text.textContent = label;
      shape.dataset.mode = mode;
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      s.tx = e.clientX; s.ty = e.clientY;
      if (!s.visible) { s.visible = true; s.x = s.tx; s.y = s.ty; pos.style.opacity = "1"; }
      wake();
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      if (t.closest(TEXT)) return setMode("text");
      const hit = t.closest(INTERACTIVE);
      if (hit && !(hit as HTMLButtonElement).disabled) return setMode("pill", labelFor(hit));
      setMode("dot");
    };
    const onDown = () => { s.down = true; if (s.mode === "pill") sfx("thock"); wake(); };
    const onUp = () => { s.down = false; wake(); };
    const onLeave = () => { s.visible = false; pos.style.opacity = "0"; };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={posRef} aria-hidden className="squishy-cursor pointer-events-none fixed left-0 top-0 z-[9999] opacity-0">
      <div ref={shapeRef} data-mode="dot" className="squishy-shape">
        <span ref={textRef} className="squishy-label" />
      </div>
    </div>
  );
}
