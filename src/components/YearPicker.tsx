"use client";
import { useEffect, useId, useRef, useState } from "react";
import { sfx } from "@/lib/sound";

export type YearOption = { value: string; label: string; total?: number };

/**
 * A themed dropdown (a native <select> list can't be styled). Follows the ARIA listbox pattern:
 * the button opens the list; ↑/↓/Home/End move, Enter or Space picks, Esc or a click outside closes.
 * Each option can carry a total, drawn as a small bar so busy years stand out.
 */
export default function YearPicker({ options, value, onChange, label }: { options: YearOption[]; value: string; onChange: (v: string) => void; label: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const id = useId();
  const current = options.find((o) => o.value === value) ?? options[0];
  const max = Math.max(1, ...options.map((o) => o.total ?? 0));

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    list.current?.focus();
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("pointerdown", away);
    return () => removeEventListener("pointerdown", away);
  }, [open, options, value]);

  const pick = (v: string) => {
    if (v !== value) sfx("tick");
    onChange(v);
    setOpen(false);
    btn.current?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    const moves: Record<string, number> = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last };
    if (e.key in moves) { e.preventDefault(); setActive(moves[e.key]); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(options[active].value); }
    else if (e.key === "Escape" || e.key === "Tab") { setOpen(false); if (e.key === "Escape") btn.current?.focus(); }
  };

  return (
    <div ref={root} className="yp" data-open={open || undefined}>
      <button
        ref={btn}
        type="button"
        className="yp-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-label={`${label}: ${current?.label}`}
        onClick={() => { setOpen((o) => !o); sfx(open ? "close" : "open"); }}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); } }}
      >
        <span className="yp-dot" aria-hidden />
        <span>{current?.label}</span>
        <svg className="yp-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <ul
          ref={list}
          id={`${id}-list`}
          className="yp-list"
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onKey}
          data-lenis-prevent
        >
          {options.map((o, i) => (
            // Keyboard selection is on the listbox (aria-activedescendant + onKeyDown).
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events
            <li
              key={o.value}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={o.value === value}
              data-active={i === active || undefined}
              className="yp-opt"
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(o.value)}
            >
              <span className="yp-label">{o.label}</span>
              {o.total !== undefined && (
                <>
                  <span className="yp-bar" aria-hidden><i style={{ width: `${Math.max(4, (o.total / max) * 100)}%` }} /></span>
                  <span className="yp-total">{o.total.toLocaleString("en-US")}</span>
                </>
              )}
              <svg className="yp-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden><path d="M5 12.5 10 17 19 7" /></svg>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
