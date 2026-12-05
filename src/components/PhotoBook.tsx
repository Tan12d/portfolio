"use client";
import { forwardRef, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import photos from "@/data/photos.json";
import { useAccentRgb } from "@/hooks/useAccentRgb";

// react-pageflip touches window, so it loads in the browser only.
const HTMLFlipBook = dynamic(() => import("react-pageflip"), { ssr: false });

type Shot = { src: string; width: number; height: number; caption: string };
/** One book page: a single photo, or a folder's photos as a collage. */
type Photo = { caption: string; images: Shot[] };
type FlipApi = { pageFlip: () => { flipNext: () => void; flipPrev: () => void } | undefined };

/** One leaf. react-pageflip needs forwardRef pages; "hard" makes the covers stiff. */
const Page = forwardRef<HTMLDivElement, { hard?: boolean; className?: string; children: ReactNode }>(function Page({ hard, className = "", children }, ref) {
  return (
    <div ref={ref} data-density={hard ? "hard" : "soft"} className={`pb-page ${hard ? "pb-hard" : ""} ${className}`}>
      {children}
    </div>
  );
});

const CODE = "while(alive){learn();build();ship();} ";

/**
 * The cover portrait drawn as code on a canvas: the photo is sampled to a character grid, its white
 * background is dropped, each kept cell prints the next glyph of CODE at the photo's brightness, and the
 * brightest cells (highlights, rim light) take the accent colour. Redraws on resize and accent change.
 */
function CodePortrait({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const accent = useAccentRgb();
  useEffect(() => {
    const cv = ref.current!;
    const box = cv.parentElement!;
    const img = new Image();
    img.src = src;
    const draw = () => {
      const w = box.clientWidth, h = box.clientHeight;
      if (!img.naturalWidth || !w || !h) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const size = Math.max(4.5, w / 70); // font size: fine enough that the face reads (~115 glyphs across)
      const cw = size * 0.6, cols = Math.floor(w / cw), rows = Math.floor(h / size);
      // fit the (square) photo to the art box like object-fit: cover, anchored to the top
      const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * k, dh = img.naturalHeight * k, ox = (w - dw) / 2;
      const grid = document.createElement("canvas");
      grid.width = cols;
      grid.height = rows;
      const g = grid.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(img, ox / cw, 0, dw / cw, dh / size);
      const px = g.getImageData(0, 0, cols, rows).data;
      ctx.font = `500 ${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textBaseline = "top";
      const lum = new Float32Array(cols * rows);
      for (let j = 0; j < lum.length; j++) {
        lum[j] = px[j * 4 + 3] < 128 ? 1 : (0.299 * px[j * 4] + 0.587 * px[j * 4 + 1] + 0.114 * px[j * 4 + 2]) / 255;
      }
      const backdrop = (r: number, c: number) => r < 0 || c < 0 || r >= rows || c >= cols || lum[r * cols + c] > 0.93; // the white studio wall
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        if (backdrop(r, c)) continue;
        const ch = CODE[(r * cols + c) % CODE.length];
        if (ch === " ") continue;
        // cells touching the backdrop form an accent rim light around the silhouette; inside, contrast is
        // stretched so hair, beard and eyes go deep and skin glows
        const rim = r > 0 && (backdrop(r, c - 1) || backdrop(r, c + 1) || backdrop(r - 1, c));
        const t = Math.min(1, Math.max(0, (lum[r * cols + c] - 0.04) / 0.62));
        ctx.fillStyle = rim ? accent : `rgba(240, 236, 226, ${(0.05 + t ** 1.25 * 0.95).toFixed(2)})`;
        ctx.fillText(ch, c * cw, r * size);
      }
    };
    img.onload = draw;
    const ro = new ResizeObserver(draw);
    ro.observe(box);
    return () => ro.disconnect();
  }, [src, accent]);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

/** A decorative barcode for the back cover: bar widths come from the characters of `text`. */
function Barcode({ text }: { text: string }) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  for (const ch of text) {
    const n = ch.charCodeAt(0);
    bars.push({ x, w: 1 + (n % 3) });
    x += 1 + (n % 3) + 1 + ((n >> 2) % 2);
    bars.push({ x, w: 1 + ((n >> 1) % 2) });
    x += 2 + ((n >> 3) % 2);
  }
  return (
    <svg viewBox={`0 0 ${x} 30`} className="pb-barcode" preserveAspectRatio="none" aria-hidden>
      {bars.map((bar, i) => <rect key={i} x={bar.x} y="0" width={bar.w} height="30" fill="currentColor" />)}
    </svg>
  );
}

/**
 * A photo album you can flip like a real book (react-pageflip): drag or click a page corner, use the
 * buttons, or the arrow keys. Cover, one photo per page with an optional caption, back cover.
 * Photos come from src/data/photos.json (built by `npm run photos`). Until there are any, the inside
 * pages say photos are on their way.
 */
export default function PhotoBook({ name }: { name: string }) {
  const book = useRef<FlipApi>(null);
  const [page, setPage] = useState(0);
  const list = photos as Photo[];
  const inner = list.length ? list.length : 2; // placeholder leaves while empty
  const total = inner + 2 + ((inner + 2) % 2); // covers + an even page count, so the back cover closes the book
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- matchMedia is only readable after mount
    setReduce(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.("input, textarea, [contenteditable]")) return;
      if (e.key === "ArrowRight") book.current?.pageFlip()?.flipNext();
      if (e.key === "ArrowLeft") book.current?.pageFlip()?.flipPrev();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const pages: ReactNode[] = [
    // Front cover, "Life, compiled.": the owner's portrait typeset in code. Every glyph comes from one
    // loop (while(alive){learn();build();ship();}), lit by the photo's brightness, highlights in the accent.
    <Page key="cover" hard className="pb-cover">
      {/* the flip engine sets display:block on pages, so the layout lives in this inner box */}
      <div className="pb-in">
        <div className="pb-top"><span>TD</span><span>Vol. 01</span><span>2020 — ∞</span></div>
        <div className="pb-art"><CodePortrait src="/intro/tanmoy.webp" /></div>
        <h2 className="pb-title">Life,<br /><em>compiled.</em></h2>
        <div className="pb-foot"><span>a photo album by {name}</span><span>Est. 2020</span></div>
        <span className="pb-badge" aria-hidden>✓ build passing</span>
      </div>
    </Page>,
  ];
  if (list.length) {
    list.forEach((p, i) => {
      // A folder becomes a collage: wide shots (panoramas) stack in rows, the rest fill a 2-column grid.
      const wide = p.images.reduce((s, m) => s + m.width / m.height, 0) / p.images.length > 1.4;
      const layout = p.images.length === 1 ? "pb-one" : wide ? "pb-rows" : p.images.length === 3 ? "pb-grid pb-three" : "pb-grid";
      pages.push(
        <Page key={p.images[0].src}>
          <figure className="flex h-full flex-col">
            <div className={`pb-collage ${layout}`}>
              {p.images.map((m, j) => (
                <div key={m.src} className={`pb-tile ${p.images.length > 1 && (m.width / m.height > 1.6 || m.width / m.height < 0.62) ? "pb-fit" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- pages are absolutely sized by the flip engine */}
                  <img src={m.src} alt={m.caption || p.caption || `Photo ${i + 1} of ${name}`} width={m.width} height={m.height} loading={i < 2 ? "eager" : "lazy"} className="pb-photo" draggable={false} />
                  {m.caption && <span className="pb-label">{m.caption}</span>}
                  {p.images.length > 1 && !m.caption && <span className="sr-only">{`${p.caption}, photo ${j + 1}`}</span>}
                </div>
              ))}
            </div>
            {p.caption && <figcaption className="pb-caption">{p.caption}</figcaption>}
            <span className="pb-num">{i + 1}</span>
          </figure>
        </Page>,
      );
    });
  } else {
    for (let i = 0; i < inner; i++) pages.push(<Page key={`soon-${i}`}><div className="pb-soon">Photos are on their way.</div></Page>);
  }
  while (pages.length < total - 1) pages.push(<Page key="blank"><span /></Page>);
  pages.push(
    <Page key="back" hard className="pb-cover pb-back">
      <div className="pb-in">
        <div className="pb-top"><span>TD</span><span>Vol. 01</span><span>2020 — ∞</span></div>
        <div className="pb-eof">
          <p className="pb-eof-code">{"// EOF"}</p>
          <p className="pb-eof-line">to be continued…</p>
        </div>
        <div className="pb-foot pb-foot-back">
          <span>git commit -m &quot;more memories&quot;</span>
          <Barcode text="LIFE-COMPILED-2020" />
        </div>
      </div>
    </Page>,
  );

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="pb-stage w-full">
        <HTMLFlipBook
          ref={book}
          width={420}
          height={560}
          size="stretch"
          minWidth={260}
          maxWidth={520}
          minHeight={347}
          maxHeight={693}
          startPage={0}
          drawShadow
          flippingTime={reduce ? 1 : 900}
          usePortrait
          startZIndex={0}
          autoSize
          maxShadowOpacity={0.45}
          showCover
          mobileScrollSupport
          clickEventForward
          useMouseEvents
          swipeDistance={30}
          showPageCorners
          disableFlipByClick={false}
          className="pb-book mx-auto"
          style={{}}
          onFlip={(e: { data: number }) => setPage(e.data)}
        >
          {pages}
        </HTMLFlipBook>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" className="btn btn-ghost button-sm" onClick={() => book.current?.pageFlip()?.flipPrev()} aria-label="Previous page">← Prev</button>
        <span className="caption-4 min-w-[5.5rem] text-center font-mono text-muted" aria-live="polite">{page + 1} / {total}</span>
        <button type="button" className="btn btn-ghost button-sm" onClick={() => book.current?.pageFlip()?.flipNext()} aria-label="Next page">Next →</button>
      </div>
      <p className="caption-5 text-muted">Drag a corner, click a page, or use the arrow keys.</p>
    </div>
  );
}
