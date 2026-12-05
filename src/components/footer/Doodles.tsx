/**
 * Sticker doodles for the footer wordmark: original drawings, cream fill with an ink outline,
 * in the hand-drawn sticker style. Each fills its box (width 100%, height auto).
 */

const INK = "var(--fw-ink)";
const PAPER = "var(--fw-paper)";
const line = { stroke: INK, strokeWidth: 3.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function Laptop() {
  return (
    <svg viewBox="0 0 120 92" width="100%" aria-hidden>
      <rect x="16" y="8" width="88" height="58" rx="7" fill={PAPER} {...line} />
      <rect x="24" y="15" width="72" height="44" rx="3" fill="none" {...line} strokeWidth={2.4} />
      <path d="M48 30 L40 37 L48 44 M72 30 L80 37 L72 44 M63 27 L57 47" fill="none" {...line} />
      <path d="M5 70 H115 L108 84 H12 Z" fill={PAPER} {...line} />
      <path d="M50 77 H70" fill="none" {...line} strokeWidth={2.4} />
      <path d="M96 22 l3 -3 M100 28 h4" fill="none" {...line} strokeWidth={2} />
    </svg>
  );
}

export function Mug() {
  return (
    <svg viewBox="0 0 100 110" width="100%" aria-hidden>
      <path d="M38 6 c-6 8 6 12 0 20 M54 4 c-6 9 6 13 0 22" fill="none" {...line} />
      <path d="M14 36 H74 V88 a14 14 0 0 1 -14 14 H28 a14 14 0 0 1 -14 -14 Z" fill={PAPER} {...line} />
      <path d="M74 48 h6 a12 12 0 0 1 0 24 h-6" fill="none" {...line} />
      <path d="M27 50 v34 M38 50 v38" fill="none" {...line} strokeWidth={2.2} opacity={0.6} />
      <path d="M44 62 c4 -6 12 -6 12 1 c0 6 -12 13 -12 13 s-12 -7 -12 -13 c0 -7 8 -7 12 -1 Z" fill="none" {...line} strokeWidth={2.6} />
    </svg>
  );
}

export function Cursor() {
  return (
    <svg viewBox="0 0 90 110" width="100%" aria-hidden>
      <path d="M14 8 L14 84 L33 66 L47 98 L60 92 L46 61 L72 61 Z" fill={PAPER} {...line} />
      <path d="M68 14 l8 -8 M74 26 h10 M58 8 v-6" fill="none" {...line} strokeWidth={2.6} />
    </svg>
  );
}

export function Sparkle() {
  return (
    <svg viewBox="0 0 100 100" width="100%" aria-hidden>
      <path d="M50 6 C54 34 66 46 94 50 C66 54 54 66 50 94 C46 66 34 54 6 50 C34 46 46 34 50 6 Z" fill={PAPER} {...line} />
      <circle cx="80" cy="18" r="5" fill={PAPER} {...line} strokeWidth={2.4} />
    </svg>
  );
}

export function Braces() {
  return (
    <svg viewBox="0 0 120 100" width="100%" aria-hidden>
      <path d="M60 6 C92 4 114 22 112 50 C110 80 88 96 58 94 C26 92 6 76 8 48 C10 20 30 8 60 6 Z" fill={PAPER} {...line} />
      <path d="M46 26 c-10 0 -10 4 -10 12 s-2 12 -8 12 c6 0 8 4 8 12 s0 12 10 12 M74 26 c10 0 10 4 10 12 s2 12 8 12 c-6 0 -8 4 -8 12 s0 12 -10 12" fill="none" {...line} />
      <circle cx="60" cy="50" r="3.2" fill={INK} />
    </svg>
  );
}

// A wavy "flower" badge outline, generated once.
export const BADGE_PATH =
  Array.from({ length: 120 }, (_, i) => {
    const a = (i / 120) * Math.PI * 2;
    const r = 45 + 3.2 * Math.cos(a * 9);
    return `${i ? "L" : "M"}${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ") + " Z";
