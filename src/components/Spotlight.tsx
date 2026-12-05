"use client";
import type { ComponentPropsWithoutRef } from "react";

/** An <article> whose --fx / --fy follow the pointer, for CSS cursor spotlights (no animation loop). */
export default function Spotlight(props: ComponentPropsWithoutRef<"article">) {
  return (
    <article
      {...props}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--fx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--fy", `${e.clientY - r.top}px`);
      }}
    />
  );
}
