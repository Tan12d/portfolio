"use client";
import { useState } from "react";
import { useMetalStill } from "@/lib/use-metal-still";
import { LiquidMetal } from "@paper-design/shaders-react";

/**
 * The TD monogram in liquid metal (Paper Shaders' LiquidMetal, the engine behind paper-design/liquid-logo).
 *
 * Kept cheap because the navbar is always on screen:
 * - tiny canvas with a capped pixel count,
 * - the animation stops while the page scrolls (html.is-scrolling) and under reduced motion
 *   (speed 0 stops Paper's render loop entirely), and Paper already pauses it in hidden tabs,
 * - it flows faster while you hover the logo.
 */
const W = 40;
const H = 30;

export default function LiquidLogo() {
  const still = useMetalStill();
  const [hover, setHover] = useState(false);

  return (
    <span
      aria-hidden
      className="block"
      style={{ width: W, height: H }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <LiquidMetal
        image="/brand/td-monogram.svg"
        colorBack="#00000000"
        colorTint="#ffffff"
        fit="contain"
        scale={0.92}
        repetition={2.2}
        softness={0.15}
        shiftRed={0.3}
        shiftBlue={0.3}
        distortion={0.08}
        contour={0.45}
        angle={70}
        speed={still ? 0 : hover ? 1.8 : 0.6}
        minPixelRatio={1}
        maxPixelCount={W * H * 4}
        style={{ width: W, height: H }}
      />
    </span>
  );
}
