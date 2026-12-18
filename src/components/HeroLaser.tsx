"use client";
import { useLayoutEffect, useRef } from "react";
import { useTheme } from "next-themes";
import LaserFlow from "@/components/ui/laser-flow";
import { useAccentRgb } from "@/hooks/useAccentRgb";
import WebGLBoundary from "@/components/WebGLBoundary";

/**
 * React Bits Laser Flow behind the home hero: a beam in the accent colour that drops onto the
 * terminal card (#hero-card) and spills light across its top edge. Desktop only (lg+): on phones
 * the card sits under the headline and the beam would cut through the text. LaserFlow pauses
 * off-screen and holds still for reduced motion on its own.
 */
export default function HeroLaser() {
  const card = useRef<HTMLElement | null>(null);
  const accent = useAccentRgb();
  const { resolvedTheme } = useTheme();
  useLayoutEffect(() => {
    card.current = document.getElementById("hero-card");
  }, []);
  return (
    <div aria-hidden className="pointer-events-none absolute -top-40 bottom-0 left-1/2 -z-10 hidden w-screen -translate-x-1/2 lg:block">
      <WebGLBoundary><LaserFlow surfaceRef={card} beamPosition={0.72} color={accent} theme={resolvedTheme === "light" ? "light" : "dark"} intensity={1.4} fog={0.15} mouseInteraction={false} /></WebGLBoundary>
    </div>
  );
}
