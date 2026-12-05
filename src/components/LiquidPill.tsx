"use client";
import { useTheme } from "next-themes";
import { LiquidMetal } from "@paper-design/shaders-react";
import { useMetalStill } from "@/lib/use-metal-still";

/**
 * The navbar pill's surface in liquid metal, the same shader as the TD logo but filling the whole
 * pill ("Backdrop" style, no shape mask). Dark gunmetal in dark mode, bright silver in light mode,
 * each with a soft wash on top so the menu text stays readable over the moving streaks.
 *
 * Costs: one small canvas with a capped pixel count; it holds still while the page scrolls and
 * under reduced motion, and Paper pauses it in background tabs.
 */
export default function LiquidPill() {
  const still = useMetalStill();
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";

  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-full">
      <LiquidMetal
        shape="none"
        fit="cover"
        scale={1}
        colorBack={dark ? "#3a3b41" : "#b9bbc2"}
        colorTint={dark ? "#d6d8de" : "#ffffff"}
        repetition={2.6}
        softness={0.35}
        shiftRed={0.15}
        shiftBlue={0.15}
        distortion={0.12}
        contour={0}
        angle={100}
        speed={still ? 0 : 0.35}
        minPixelRatio={1}
        maxPixelCount={700 * 60 * 2}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
      {/* Readability wash + a bevel: light catching the top edge, shade along the bottom. */}
      <span className={`absolute inset-0 ${dark ? "bg-black/35" : "bg-white/35"}`} />
      <span className="absolute inset-0 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(0,0,0,0.35)]" />
    </span>
  );
}
