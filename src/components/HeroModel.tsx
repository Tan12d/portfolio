import Link from "next/link";
import AsciiTorus from "./AsciiTorus";
import { ArrowUpRight } from "./Icons";

export default function HeroModel({ drag = "Drag to spin", terminal = "Open the terminal" }: { drag?: string; terminal?: string }) {
  return (
    <div className="rounded-lg bg-background p-4">
      <p className="font-mono text-sm"><span className="text-accent">$</span> node donut.js</p>
      <div className="mt-3 dark:[&>*]:!text-accent">
        <AsciiTorus />
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <span className="caption-5 font-mono text-muted">{drag}</span>
        <Link href="/terminal" className="caption-4 inline-flex items-center gap-1 font-mono text-foreground underline-offset-4 hover:underline">{terminal} <ArrowUpRight /></Link>
      </div>
    </div>
  );
}
