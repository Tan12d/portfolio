"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { EchoHeading } from "@/components/FancyHeadings";
import { useThemeColors } from "@/lib/theme-colors";
import RpsDuel from "@/components/games/RpsDuel";
import TypeRacer from "@/components/games/TypeRacer";
import ArcadePixel, { ARCADE_SPRITES } from "@/components/smoothui/arcade-pixel";

const PixelTrail = dynamic(() => import("@/components/PixelTrail"), { ssr: false });

/** React Bits pixel trail: a sandbox that paints pixels behind the cursor. */
const TICKER = "PRESS START * ROCK PAPER SCISSORS * TYPING TEST * PIXEL TRAIL * ";
const TICKER_PX = 5, TICKER_GAP = 1;

/** Arcade marquee over the games: a marching invader and a scrolling CRT ticker in the accent colour. */
function ArcadeBanner() {
  const c = useThemeColors();
  const box = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(0);
  const [frame, setFrame] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCols(Math.floor((e.contentRect.width + TICKER_GAP) / (TICKER_PX + TICKER_GAP))));
    ro.observe(el);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => ro.disconnect();
    const id = setInterval(() => setFrame((f) => !f), 520); // the invader's two-step march
    return () => { ro.disconnect(); clearInterval(id); };
  }, []);
  const palette = ["transparent", c?.accent ?? "#ccff00"];
  return (
    <section className="reveal card flex items-center gap-5 overflow-hidden bg-black! px-5 py-5" aria-label="Arcade">
      <ArcadePixel sprite={frame ? ARCADE_SPRITES.alienAlt : ARCADE_SPRITES.alien} palette={palette} pixelSize={4} gap={1} glow={0.8} className="shrink-0" />
      <div ref={box} className="min-w-0 flex-1">
        {cols > 0 && <ArcadePixel text={TICKER} animate="marquee" columns={cols} palette={palette} pixelSize={TICKER_PX} gap={TICKER_GAP} glow crt scanlines className="rounded-md" />}
      </div>
    </section>
  );
}

function PixelPlayground() {
  const c = useThemeColors();
  return (
    <section className="reveal card space-y-4 p-6">
      <h2 className="title-1">Pixel trail</h2>
      <p className="body-6 text-muted">Draw with your cursor. Click for a burst.</p>
      <div className="relative h-80 overflow-hidden rounded-xl border border-line bg-background">
        {c && <PixelTrail key={c.accent} color={c.accent} gridSize={50} trailSize={0.1} maxAge={300} interpolate={5} clickBurst className="h-full w-full" />}
      </div>
    </section>
  );
}

export default function Games() {
  return (
    <div className="space-y-4">
      <EchoHeading text="Games" eyebrow="Two small games to pass a minute" />
      <ArcadeBanner />
      <RpsDuel />
      <TypeRacer />
      <PixelPlayground />
    </div>
  );
}
