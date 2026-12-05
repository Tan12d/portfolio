"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { sfx } from "@/lib/sound";

/**
 * Guestbook messages as a messy pile of airmail envelopes, each sealed with a wax seal.
 * Click one: it flies to the centre, the seal cracks and flies apart, the envelope flips over in 3D
 * to the letter inside, and confetti bursts out. Closing tucks that letter under the pile, so every
 * message comes round in turn. Reduced motion: no flight, flip or confetti, just a fade.
 */

export type Entry = { name: string; message: string; at: string };

const PALETTE = [
  { bg: "#ccff00", ink: "#0a0a0a", seal: "#ff2e97" },
  { bg: "#ff2e97", ink: "#ffffff", seal: "#ffb52e" },
  { bg: "#2979ff", ink: "#ffffff", seal: "#ccff00" },
  { bg: "#ffb52e", ink: "#0a0a0a", seal: "#2979ff" },
  { bg: "#8b5cf6", ink: "#ffffff", seal: "#ccff00" },
  { bg: "#14b8a6", ink: "#0a0a0a", seal: "#ff2e97" },
  { bg: "#ff6b2c", ink: "#0a0a0a", seal: "#8b5cf6" },
];
const SHOWN = 14; // cards drawn in the pile at once; the rest wait underneath
const STAMPS = ["✦", "☀", "❀", "✈", "☾", "♥", "★"];

/** Small stable hash, so each letter keeps its own tilt and colour between visits. */
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return isNaN(+d) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

function look(e: Entry, key: string) {
  const h = hash(key + e.name);
  const r = (n: number) => ((h >> n) & 255) / 255; // 0..1 from different bits
  return {
    colour: PALETTE[h % PALETTE.length],
    x: (r(3) - 0.5) * 230,
    y: (r(11) - 0.5) * 160,
    rotate: (r(19) - 0.5) * 38,
    stamp: STAMPS[(h >>> 7) % STAMPS.length], // unsigned shift: a signed one can go negative
  };
}

export default function LetterPile({ entries }: { entries: Entry[] }) {
  const reduce = useReducedMotion();
  const keyed = useMemo(() => entries.map((e, i) => ({ e, key: `${e.at}-${i}` })), [entries]);
  const [order, setOrder] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // newest on top; keep the reading order the visitor has made when new entries arrive
  useEffect(() => {
    setOrder((prev) => {
      const keys = keyed.map((k) => k.key);
      const kept = prev.filter((k) => keys.includes(k));
      const fresh = keys.filter((k) => !kept.includes(k));
      return [...fresh, ...kept];
    });
  }, [keyed]);

  const byKey = useMemo(() => new Map(keyed.map((k) => [k.key, k.e])), [keyed]);
  // skip keys the effect hasn't caught up with yet: a new entry shifts every index-based key for one render
  const pile = order.filter((k) => byKey.has(k)).slice(0, SHOWN).reverse(); // drawn bottom first, so the top card paints last
  const current = open ? byKey.get(open) : null;

  const reveal = (key: string, el: HTMLElement) => {
    lastFocus.current = el;
    setOpen(key);
    sfx("whoosh");
    if (!reduce) setTimeout(() => sfx("surprise"), 650);
  };
  const close = () => {
    if (!open) return;
    sfx("close");
    const k = open;
    setOpen(null);
    setOrder((o) => [...o.filter((x) => x !== k), k]); // read letters go under the pile
    setTimeout(() => lastFocus.current?.focus?.(), 50);
  };

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <div className="lp">
      <div className="lp-pile" role="group" aria-label={`${entries.length} guestbook messages. Pick an envelope to read it.`}>
        {pile.map((key, i) => {
          const e = byKey.get(key)!;
          const L = look(e, key);
          const top = i === pile.length - 1;
          return (
            open !== key && (
                <motion.button
                  key={key}
                  layoutId={reduce ? undefined : `env-${key}`}
                  type="button"
                  className="lp-env"
                  data-top={top || undefined}
                  aria-label={`Open the message from ${e.name}`}
                  style={{ zIndex: i, ["--bg" as string]: L.colour.bg, ["--ink" as string]: L.colour.ink, ["--seal" as string]: L.colour.seal }}
                  initial={false}
                  animate={{ x: L.x, y: L.y, rotate: L.rotate }}
                  whileHover={reduce ? undefined : { y: L.y - 18, rotate: L.rotate * 0.3, scale: 1.06, zIndex: 60 }}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  onClick={(ev) => reveal(key, ev.currentTarget)}
                  onPointerEnter={() => sfx("tick")}
                >
                  <Envelope e={e} stamp={L.stamp} />
                </motion.button>
            )
          );
        })}
      </div>
      <p className="lp-hint" aria-hidden>
        {entries.length} {entries.length === 1 ? "letter" : "letters"} in the pile · pick one, any one
      </p>

      <AnimatePresence>
        {current && open && (() => {
          const L = look(current, open);
          return (
            <motion.div
              key="overlay"
              className="lp-overlay"
              role="dialog"
              aria-modal="true"
              aria-label={`Message from ${current.name}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
            >
              <motion.div
                layoutId={reduce ? undefined : `env-${open}`}
                className="lp-stage"
                style={{ ["--bg" as string]: L.colour.bg, ["--ink" as string]: L.colour.ink, ["--seal" as string]: L.colour.seal }}
                transition={{ type: "spring", stiffness: 180, damping: 22 }}
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div
                  className="lp-flip"
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: 180 }}
                  transition={reduce ? { duration: 0 } : { delay: 0.55, duration: 0.75, ease: [0.3, 1.4, 0.4, 1] }}
                >
                  <div className="lp-face lp-front">
                    <Envelope e={current} stamp={L.stamp} cracking={!reduce} />
                  </div>
                  <div className="lp-face lp-back">
                    <Letter e={current} stamp={L.stamp} />
                  </div>
                </motion.div>
                {!reduce && <Confetti />}
                <button ref={closeBtn} type="button" className="lp-close" onClick={close} aria-label="Fold the letter and put it back">✕</button>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

function Envelope({ e, stamp, cracking }: { e: Entry; stamp: string; cracking?: boolean }) {
  const initial = (e.name.trim()[0] ?? "?").toUpperCase();
  return (
    <span className="lp-card" aria-hidden>
      <span className="lp-flap" />
      <span className="lp-stamp"><span>{stamp}</span><small>₹5</small></span>
      <span className="lp-postmark">{fmtDate(e.at)}</span>
      {cracking ? (
        <>
          <motion.span className="lp-seal lp-seal-l" animate={{ x: -90, y: 70, rotate: -70, opacity: 0 }} transition={{ delay: 0.35, duration: 0.5, ease: "easeIn" }}>{initial}</motion.span>
          <motion.span className="lp-seal lp-seal-r" animate={{ x: 90, y: 80, rotate: 80, opacity: 0 }} transition={{ delay: 0.35, duration: 0.5, ease: "easeIn" }}>{initial}</motion.span>
        </>
      ) : (
        <span className="lp-seal">{initial}</span>
      )}
      <span className="lp-from"><small>from</small>{e.name}</span>
    </span>
  );
}

function Letter({ e, stamp }: { e: Entry; stamp: string }) {
  return (
    <div className="lp-letter">
      <div className="lp-letter-head">
        <span className="lp-letter-stamp">{stamp}</span>
        <span className="lp-letter-mark">{fmtDate(e.at) || "Undated"}</span>
      </div>
      <p className="lp-dear">Dear visitor,</p>
      <p className="lp-msg">{e.message}</p>
      <p className="lp-sign">— {e.name}</p>
    </div>
  );
}

const CONFETTI = Array.from({ length: 34 }, (_, i) => {
  const a = (i / 34) * Math.PI * 2 + (i % 3) * 0.2;
  const d = 170 + ((i * 53) % 120);
  return { x: Math.cos(a) * d, y: Math.sin(a) * d - 60, r: (i * 47) % 360, c: PALETTE[i % PALETTE.length].bg, w: i % 4 === 0 };
});

function Confetti() {
  return (
    <span className="lp-confetti" aria-hidden>
      {CONFETTI.map((p, i) => (
        <motion.i
          key={i}
          className={p.w ? "lp-bit lp-bit-wide" : "lp-bit"}
          style={{ background: p.c }}
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.4 }}
          animate={{ x: p.x, y: [0, p.y * 0.6, p.y, p.y + 140], opacity: [0, 1, 1, 0], rotate: p.r + 540, scale: 1 }}
          transition={{ delay: 0.85, duration: 1.6, ease: "easeOut", times: [0, 0.15, 0.7, 1] }}
        />
      ))}
    </span>
  );
}
