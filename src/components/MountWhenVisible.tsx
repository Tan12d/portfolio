"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Mounts its children only while the wrapper is near the viewport, and unmounts them again once it
 * has been well out of view for a moment. For heavy components with render loops that never pause
 * on their own (WebGL scenes, canvas animations, global mouse listeners), this stops all their work
 * while they are off screen.
 *
 * The wrapper always stays in the layout, so give it the component's size via className
 * to avoid jumps when the children mount.
 */
export default function MountWhenVisible({
  children,
  className,
  rootMargin = "300px 0px",
  unmountDelay = 1500,
  placeholder = null,
}: {
  children: React.ReactNode;
  className?: string;
  rootMargin?: string;
  unmountDelay?: number;
  placeholder?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) setMounted(true);
        else timer = setTimeout(() => setMounted(false), unmountDelay); // hysteresis: no thrash on small scrolls
      },
      { rootMargin },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [rootMargin, unmountDelay]);

  return (
    <div ref={ref} className={className}>
      {mounted ? children : placeholder}
    </div>
  );
}
