"use client";
import { AsciiArt } from "@/components/ui/ascii-art";
import { useThemeColors } from "@/lib/theme-colors";

/** Aceternity ASCII art: "404" redrawn as characters in the accent colour. */
export default function NotFoundArt() {
  const c = useThemeColors();
  if (!c) return <div className="mx-auto h-48 max-w-xl" aria-hidden />;
  return (
    <div className="mx-auto h-48 max-w-xl md:h-56" aria-hidden>
      <AsciiArt key={c.accent} src="/404.svg" resolution={90} color={c.accent} animationStyle="matrix" objectFit="contain" className="h-full w-full" />
    </div>
  );
}
