"use client";
import { useEffect, useRef, useState } from "react";
import StickerPeel from "@/components/ui/sticker-peel";
import uses from "@/data/uses.json";
import WebGLBoundary from "@/components/WebGLBoundary";

type Item = (typeof uses)[number];
type Box = { w: number; h: number };

// Each sticker sits a little crooked, like it was slapped on by hand.
const TILTS = [-7, 5, -3, 8, -5, 3, -8, 6, -2, 4, -6, 7];
const BOX: Box = { w: 220, h: 190 };
const PAD = 28; // room above and below each sticker

/** The sticker's on-screen width so it fits BOX whatever its shape. */
const fitWidth = (it: Item, box: Box) => Math.round(Math.min(box.w, (box.h * it.width) / it.height));

/**
 * Peelable stickers only while near the screen: each one owns a WebGL2 context and browsers keep
 * about 16 alive at once, so far-off stickers fall back to a plain image.
 */
function Sticker({ it, tilt, box }: { it: Item; tilt: number; box: Box }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const w = fitWidth(it, box);
  const h = Math.round((w * it.height) / it.width);

  // StickerPeel always centres itself in its box, so the box hugs the sticker: wide, short ones
  // (keyboard, mouse pad) then start at the top like the rest instead of floating mid-tile.
  return (
    <div ref={ref} role="img" aria-label={`${it.company ? `${it.company} ` : ""}${it.item} sticker`} className="us-stage" style={{ height: h + 2 * PAD }}>
      {near ? (
        // eslint-disable-next-line @next/next/no-img-element
        <WebGLBoundary fallback={<img src={it.src} alt="" width={w} height={h} className="us-still" style={{ rotate: `${tilt}deg` }} />}>
          <StickerPeel imageSrc={it.src} width={w} rotate={tilt} peelDirection={tilt * 4} finish="gloss" />
        </WebGLBoundary>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={it.src} alt="" width={w} height={h} loading="lazy" className="us-still" style={{ rotate: `${tilt}deg` }} />
      )}
    </div>
  );
}

/**
 * A sheet of stickers. Gear (default) sits on the blue cutting mat; pass other items, a smaller box
 * and `us-dots` for the software sheet on the dotted board.
 */
export default function UsesBoard({ items = uses, box = BOX, className = "" }: { items?: Item[]; box?: Box; className?: string }) {
  return (
    <ul className={`us-board ${className}`}>
      {items.map((it, i) => {
        const tilt = TILTS[i % TILTS.length];
        const flip = i % 2 === 1;
        return (
          <li key={it.src} className="reveal">
            <figure className="us-tile">
              <Sticker it={it} tilt={tilt} box={box} />
              <figcaption className={`us-label ${flip ? "us-flip" : ""}`}>
                {/* hand-drawn arrow curving up to the sticker */}
                <svg className="us-arrow" viewBox="0 0 80 60" fill="none" aria-hidden>
                  <path d="M6 54C10 30 26 12 62 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M52 2l11 6-9 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="us-words">
                  {it.company && <span className="us-company">{it.company}</span>}
                  <span className="us-item">{it.item}</span>
                  <svg className="us-swoosh" viewBox="0 0 200 18" preserveAspectRatio="none" fill="none" aria-hidden>
                    <path d="M3 14C50 4 120 2 197 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                </span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
