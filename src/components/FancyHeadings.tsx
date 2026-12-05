"use client";
import WarpText from "@/components/WarpText";
import EchoText from "@/components/EchoText";
import DepthText from "@/components/DepthText";
import { useThemeColors } from "@/lib/theme-colors";

/*
 * React Bits text effects used as page titles. Each keeps a real <h1> for screen readers and
 * search, and renders the effect as decoration. Colours follow the theme and accent.
 */

function Frame({ title, eyebrow, intro, children }: { title: string; eyebrow: string; intro?: string; children: React.ReactNode }) {
  return (
    <header className="reveal mb-12">
      <p className="caption-3 uppercase tracking-widest text-muted">{eyebrow}</p>
      <h1 className="sr-only">{title}</h1>
      <div aria-hidden className="mt-3 text-foreground">{children}</div>
      {intro && <p className="body-3 mt-4 max-w-[680px] text-muted">{intro}</p>}
    </header>
  );
}

/** Warp Text (WebGL via ogl): the word bends around the cursor. */
export function WarpHeading({ text, eyebrow, intro }: { text: string; eyebrow: string; intro?: string }) {
  const c = useThemeColors();
  return (
    <Frame title={text} eyebrow={eyebrow} intro={intro}>
      <div className="h-[clamp(4rem,12vw,8rem)]">
        {c ? <WarpText key={c.fg} text={text} color={c.fg} fontSize="clamp(3rem, 10vw, 7rem)" fontWeight={600} lens="bulge" className="!min-h-0 h-full" /> : <span className="heading-1">{text}</span>}
      </div>
    </Frame>
  );
}

/** Echo Text: trailing copies follow the cursor in the accent colour. */
export function EchoHeading({ text, eyebrow, intro }: { text: string; eyebrow: string; intro?: string }) {
  const c = useThemeColors();
  return (
    <Frame title={text} eyebrow={eyebrow} intro={intro}>
      {c ? <EchoText key={c.accent} text={text} tint={c.accent} fontSize="clamp(3rem, 9vw, 6rem)" fontWeight={600} /> : <span className="heading-1">{text}</span>}
    </Frame>
  );
}

/** Depth Text: stacked layers give the word real 3D depth that tilts toward the cursor. */
export function DepthHeading({ text, eyebrow, intro }: { text: string; eyebrow: string; intro?: string }) {
  const c = useThemeColors();
  return (
    <Frame title={text} eyebrow={eyebrow} intro={intro}>
      {c ? <DepthText key={c.accent} text={text} depthColor={c.accent} fontSize="clamp(3rem, 10vw, 6rem)" fontWeight={700} pointerTracking float /> : <span className="heading-1">{text}</span>}
    </Frame>
  );
}
