"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/**
 * One tile of the Explore bento grid. The whole tile is a link. On hover it tilts toward the cursor, a
 * lime edge and spotlight follow the pointer, viewfinder corners close in, a shine sweeps across and
 * the big outlined index number lights up. All CSS driven by variables set on pointer move (no loop);
 * styles in globals.css under "Explore bento grid".
 */
export default function BentoTile({
  href,
  title,
  description,
  eyebrow,
  className = "",
  children,
}: {
  href: string;
  title: React.ReactNode;
  description?: string;
  eyebrow?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`bento-tile reveal group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-5 ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--bx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--by", `${e.clientY - r.top}px`);
        // Tilt up to 4deg toward the pointer.
        e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
        e.currentTarget.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--rx", "0deg");
        e.currentTarget.style.setProperty("--ry", "0deg");
      }}
    >
      {/* Decorative layers: index number (CSS counter), cursor-lit edge, viewfinder corners. */}
      <span aria-hidden className="bento-fx bento-num" />
      <span aria-hidden className="bento-fx bento-ring" />
      <span aria-hidden className="bento-fx bento-corners" />

      {/* Preview area */}
      <div className="bento-preview relative min-h-0 flex-1">{children}</div>

      {/* Label */}
      <div className="relative mt-4 flex items-end justify-between gap-3">
        <div className="min-w-0">
          {eyebrow && <p className="bento-eyebrow caption-3 uppercase tracking-widest text-muted"><i aria-hidden />{eyebrow}</p>}
          <h2 className="heading-6 mt-1 truncate"><span className="bento-title">{title}</span></h2>
          {description && <p className="body-6 mt-1 line-clamp-2 text-muted">{description}</p>}
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg group-hover:shadow-[0_0_24px_hsl(var(--accent)/0.6)]">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
