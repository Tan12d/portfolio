"use client";
import { useEffect, useState } from "react";
import { Highlighter } from "@/components/ui/highlighter";

type Props = Omit<React.ComponentProps<typeof Highlighter>, "color"> & { alpha?: number };

/** Magic UI highlighter drawn in the current accent colour (rough-notation can't read CSS variables). */
export default function AccentHighlighter({ alpha = 1, ...props }: Props) {
  const [color, setColor] = useState<string | null>(null);
  useEffect(() => {
    const read = () => {
      const a = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      setColor(`hsl(${a.replace(/\s+/g, " ")} / ${alpha})`);
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    return () => mo.disconnect();
  }, [alpha]);
  if (!color) return <span>{props.children}</span>;
  // rough-notation absolutely positions its SVG inside the parent element, so the parent must be a
  // stable containing block (the reveal animation's transform otherwise shifts it once it ends).
  return (
    <span className="relative inline-block">
      <Highlighter key={color} color={color} {...props} />
    </span>
  );
}
