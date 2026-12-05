"use client";
// Aceternity navbar menu. Portfolio edits: Next.js <Link> for client-side routing, theme tokens
// instead of fixed white/black, a className prop on Menu, and named text styles.
import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const transition = {
  type: "spring" as const,
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
  anchor,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
  /** Portfolio: panel only, centred at this x (px) in the parent; the label is drawn elsewhere (GooeyNav in Navbar). */
  anchor?: number;
}) => {
  if (anchor !== undefined && active !== item) return null;
  return (
    <div
      onMouseEnter={() => setActive(item)}
      onFocus={() => setActive(item)}
      className={anchor === undefined ? "relative" : "absolute top-full h-0 w-0"}
      style={anchor === undefined ? undefined : { left: anchor }}
    >
      {anchor === undefined && <motion.button
        type="button"
        transition={{ duration: 0.3 }}
        aria-expanded={active === item}
        className={cn("body-5 cursor-pointer rounded-full px-3 py-1 transition-colors duration-300", active === item ? "bg-foreground/10 text-foreground" : "text-muted hover:text-foreground")}
      >
        {item}
      </motion.button>}
      {active !== null && (
        // Portfolio fix: this wrapper only scales and slides. It used to fade in too, but while an
        // ancestor's opacity is below 1 Chrome makes it a "backdrop root", so the glass panel inside
        // could only blur an empty layer and looked transparent until the ~1s spring settled.
        <motion.div initial={{ scale: 0.85, y: 10 }} animate={{ scale: 1, y: 0 }} transition={transition}>
          {active === item && (
            // Portfolio fix: no gap between the label row and the panel (the space is padding instead), so
            // moving the pointer down never leaves the <nav> and closes the menu on the way.
            <div className="absolute left-1/2 top-full -translate-x-1/2 transform pt-6">
              <motion.div
                transition={transition}
                layoutId="active" // layoutId ensures smooth animation
                // The fade lives on the glass itself: its own opacity doesn't cut off its backdrop.
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
                className="liquid-glass relative overflow-hidden rounded-3xl"
              >
                <motion.div layout className="h-full w-max p-4">
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
  className,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <nav onMouseLeave={() => setActive(null)} className={cn("relative flex justify-center gap-1", className)}>
      {children}
    </nav>
  );
};

/** A Work menu tile: a small browser window showing a screenshot of the page, then its title and line. Styles: .nv-tile in globals.css. */
export const ProductItem = ({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
}) => {
  return (
    <Link href={href} className="nv-tile group">
      <span className="nv-win" aria-hidden>
        <span className="nv-bar"><i /><i /><i /><span className="nv-path">{href}</span></span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={320} height={200} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="nv-tile-title">
        {title}
        <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M5 11 11 5M6 5h5v5" /></svg>
      </span>
      <span className="nv-tile-desc">{description}</span>
    </Link>
  );
};

/** A numbered row in the Play / About menus (the number comes from a CSS counter on .nv-list). */
export const HoveredLink = ({ children, href, className, ...rest }: React.ComponentProps<typeof Link>) => {
  return (
    <Link href={href} {...rest} className={cn("nv-row", className)}>
      <span className="nv-label">{children}</span>
      <svg className="nv-arrow" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M3 8h10M9 4l4 4-4 4" /></svg>
    </Link>
  );
};
