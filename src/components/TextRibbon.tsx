"use client";
import { useUi } from "@/i18n/useUi";
import TextLoop from "@/components/TextLoop";
import { useThemeColors } from "@/lib/theme-colors";

/** React Bits text loop: a waving accent ribbon of words crossing the page. */
export default function TextRibbon() {
  const c = useThemeColors();
  const { t } = useUi();
  if (!c) return <div className="h-48" aria-hidden />;
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2" aria-label={t.ribbon.replaceAll(" · ", ", ")}>
      <TextLoop
        key={`${c.accent}-${c.dark}`}
        text={t.ribbon}
        separator=" · "
        shape="wave"
        ribbon
        ribbonColor={c.accent}
        cross
        crossColor="#2979FF" /* neon blue, matches --neon-blue */
        uppercase
        pauseOnHover
        draggable
      />
    </div>
  );
}
