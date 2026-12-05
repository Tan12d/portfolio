import type { CSSProperties } from "react";
import { AsciiSkeleton } from "ascii-reveal";
import { SkScreen } from "@/components/skeleton/Skeleton";

/**
 * Home page skeleton (app/(home)/loading.tsx and app/[lang]/(home)/loading.tsx), drawn in ASCII with
 * ascii-reveal's AsciiSkeleton: a still glyph pattern that paints from the server HTML, plus a shimmer
 * band once it mounts (it holds still for reduced motion). The shapes follow the hero in HomeView:
 * mascot + place, a five-line headline at headline size, the intro, two buttons, and the terminal
 * card with the spinning donut, so nothing jumps when the page arrives.
 */
// The package fades the glyphs itself (base ~30%, band ~90%), so start from a strong ink.
const ink = {
  "--ascii-skeleton": "color-mix(in srgb, var(--fg) 70%, transparent)",
  "--ascii-accent": "hsl(var(--accent))",
} as CSSProperties;

export default function HomeSkeleton() {
  return (
    <SkScreen label="Loading home page">
      <div aria-hidden style={ink} className="grid items-center gap-12 pt-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          {/* mascot + "Jamshedpur, India" */}
          <div className="flex items-end gap-3">
            <AsciiSkeleton rows={8} width={104} height={104} circle seed={1} />
            <AsciiSkeleton lines={1} widths={["11rem"]} seed={2} className="mb-3 text-xs" />
          </div>
          {/* headline: five lines at heading size */}
          <AsciiSkeleton
            lines={5}
            widths={["62%", "78%", "92%", "84%", "58%"]}
            seed={3}
            className="mt-4 max-w-[680px] text-[2.25rem] leading-[1.05] sm:text-[3rem] lg:text-[3.75rem]"
          />
          {/* intro */}
          <AsciiSkeleton lines={2} widths={["96%", "64%"]} seed={4} className="mt-6 max-w-[680px] text-base" />
          {/* Start a project + Resume */}
          <div className="mt-8 flex gap-4">
            <AsciiSkeleton rows={3} width={168} height={48} seed={5} className="overflow-hidden rounded-full" />
            <AsciiSkeleton rows={3} width={150} height={48} seed={6} className="overflow-hidden rounded-full" />
          </div>
        </div>

        {/* terminal card with the donut */}
        <div className="card w-full max-w-lg justify-self-center overflow-hidden p-2 lg:max-w-none">
          <div className="flex items-center gap-2 px-3 py-2">
            <span className="h-3 w-3 rounded-full bg-surface-2" /><span className="h-3 w-3 rounded-full bg-surface-2" /><span className="h-3 w-3 rounded-full bg-surface-2" />
            <span className="caption-5 ml-2 font-mono text-muted">~/tanmoy</span>
          </div>
          <AsciiSkeleton variant="terminal" rows={22} width="100%" height={360} seed={7} className="rounded-xl" />
        </div>
      </div>

      {/* the lime tech tape under the hero */}
      <div aria-hidden style={ink} className="relative left-1/2 mt-24 w-screen -translate-x-1/2 overflow-x-clip py-6">
        <div className="-rotate-2 bg-accent py-4 md:py-6" style={{ "--ascii-skeleton": "var(--accent-fg)" } as CSSProperties}>
          <AsciiSkeleton rows={2} width="100%" height={48} seed={8} animate={false} />
        </div>
      </div>
    </SkScreen>
  );
}
