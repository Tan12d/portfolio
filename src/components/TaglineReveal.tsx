"use client";
import { useEffect, useRef } from "react";

/** Each word moves from muted to full colour as it crosses a line 40% up from the bottom of the viewport. */
export default function TaglineReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const words = ref.current?.querySelectorAll<HTMLElement>(".word");
    if (!words) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-on"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -40% 0px" },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);
  return (
    <p ref={ref} className="heading-4 mx-auto max-w-[680px] text-center md:heading-2">
      {lines.map((line, li) => (
        <span key={li} className={li > 0 ? "block serif-accent" : "block"}>
          {line.split(" ").map((w, wi) => <span key={wi} className="word">{w} </span>)}
        </span>
      ))}
    </p>
  );
}
