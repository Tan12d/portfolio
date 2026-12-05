"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Link2, X } from "lucide-react";
import { useUi } from "@/i18n/useUi";

const KEY = "td-screen-notice";

/**
 * "Best on a laptop or PC": shown once to phone and tablet visitors, a moment after the intro ends.
 * A phone in the card morphs into a laptop (CSS in globals.css, still under reduced motion).
 * Dismissing it is remembered in localStorage.
 */
export default function ScreenNotice() {
  const { t } = useUi();
  const s = t.screen;
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try { if (localStorage.getItem(KEY)) return; } catch { return; }
    if (!matchMedia("(max-width: 1023px), (pointer: coarse)").matches) return;
    const html = document.documentElement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const arm = () => { if (!html.classList.contains("booting")) { mo.disconnect(); timer = setTimeout(() => setOpen(true), 1200); } };
    const mo = new MutationObserver(arm);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    arm();
    return () => { mo.disconnect(); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    try { localStorage.setItem(KEY, "seen"); } catch {}
    window.dispatchEvent(new Event("screen-notice-closed")); // the voice commands card waits for this
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); setCopied(true); } catch {}
  };

  if (!open) return null;
  return createPortal(
    <section role="dialog" aria-modal="false" aria-labelledby="screen-notice-title" className="screen-notice">
      <button type="button" onClick={close} aria-label={s.close}
        className="absolute right-3 top-3 grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground">
        <X className="size-4" />
      </button>
      <div className="sn-art" aria-hidden>
        <svg viewBox="0 0 160 96">
          <g className="sn-phone">
            <rect x="62" y="10" width="36" height="72" rx="7" className="sn-frame" />
            <rect x="74" y="14" width="12" height="3" rx="1.5" className="sn-ink" />
            <rect x="68" y="26" width="24" height="4" rx="2" className="sn-lime" />
            <rect x="68" y="34" width="18" height="3" rx="1.5" className="sn-ink" />
            <rect x="68" y="40" width="21" height="3" rx="1.5" className="sn-ink" />
          </g>
          <g className="sn-laptop">
            <rect x="30" y="12" width="100" height="62" rx="5" className="sn-frame" />
            <rect x="38" y="22" width="40" height="6" rx="3" className="sn-lime" />
            <rect x="38" y="33" width="54" height="3.5" rx="1.75" className="sn-ink" />
            <rect x="38" y="40" width="46" height="3.5" rx="1.75" className="sn-ink" />
            <rect x="96" y="22" width="26" height="40" rx="4" className="sn-tile" />
            <path d="M18 80h124l-8 7H26z" className="sn-frame" />
            <path d="M88 48l9 3.5-4 1.2 2.6 4.2-1.8 1-2.5-4.2-3 2.8z" className="sn-cursor" />
          </g>
        </svg>
      </div>
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{s.kicker}</p>
      <h2 id="screen-notice-title" className="mt-2 font-display text-2xl font-extrabold leading-tight">{s.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button type="button" onClick={close} className="btn">{s.ok}</button>
        <button type="button" onClick={copy} aria-live="polite"
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-surface-2">
          {copied ? <Check className="size-4 text-accent" /> : <Link2 className="size-4" />}
          {copied ? s.copied : s.copy}
        </button>
      </div>
    </section>,
    document.body,
  );
}
