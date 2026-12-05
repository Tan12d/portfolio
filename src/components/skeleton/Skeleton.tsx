/**
 * Skeleton kit: placeholder shapes shown while a page or widget loads.
 *
 * Every piece is built from Tailwind's responsive utilities and the same grids the real pages use,
 * so a skeleton has the shape of the page it stands in for at every screen size, from a 320 px
 * phone to a wide desktop, and nothing jumps when the content arrives. The shimmer lives in
 * `.skeleton` in globals.css (theme-aware; it holds still for visitors who prefer reduced motion).
 *
 * Screen readers hear one "Loading…" per skeleton screen; the shapes themselves are hidden.
 */

type Cls = { className?: string };

/** One placeholder block. Size it with classes (h-*, w-*, aspect-*, rounded-*). */
export function Sk({ className = "" }: Cls) {
  return <div aria-hidden className={`skeleton ${className}`} />;
}

/** Lines of text; the last line is shorter, as real paragraphs are. */
export function SkText({ lines = 3, className = "" }: { lines?: number } & Cls) {
  return (
    <div aria-hidden className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className={`skeleton h-3.5 ${i === lines - 1 && lines > 1 ? "w-3/5" : "w-full"}`} />
      ))}
    </div>
  );
}

/** Wraps a skeleton screen: announces loading once and keeps the shapes out of the a11y tree. */
export function SkScreen({ label = "Loading", children, className = "" }: { label?: string; children: React.ReactNode } & Cls) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className={className}>
      <span className="sr-only">{label}…</span>
      {children}
    </div>
  );
}

/** Matches PageHeader: eyebrow, a two-line display heading and an intro paragraph. */
export function SkHeader({ intro = true }: { intro?: boolean }) {
  return (
    <div aria-hidden className="mb-12 max-w-[680px]">
      <Sk className="h-3 w-24" />
      <Sk className="mt-4 h-9 w-[85%] rounded-xl md:h-12" />
      <Sk className="mt-3 h-9 w-[55%] rounded-xl md:h-12" />
      {intro && <SkText lines={2} className="mt-6 max-w-[560px]" />}
    </div>
  );
}

/** A card: optional image on top, then a title and a few lines. */
export function SkCard({ image = false, lines = 2, className = "" }: { image?: boolean; lines?: number } & Cls) {
  return (
    <div aria-hidden className={`card overflow-hidden ${className}`}>
      {image && <Sk className="aspect-[16/10] w-full rounded-none" />}
      <div className="space-y-3 p-6">
        <Sk className="h-5 w-2/3" />
        <SkText lines={lines} />
        <div className="flex gap-2 pt-1">
          <Sk className="h-6 w-16 rounded-full" />
          <Sk className="h-6 w-20 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/** A responsive grid of cards. `cols` is the class set for the grid's columns. */
export function SkCardGrid({ count = 6, cols = "sm:grid-cols-2 lg:grid-cols-3", image = false }: { count?: number; cols?: string; image?: boolean }) {
  return (
    <div className={`grid grid-cols-1 gap-6 ${cols}`}>
      {Array.from({ length: count }, (_, i) => <SkCard key={i} image={image} />)}
    </div>
  );
}
