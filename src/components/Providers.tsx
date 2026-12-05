"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { Toaster } from "sileo";
import { useEffect } from "react";

export const ACCENTS: Record<string, string> = {
  lime: "72 100% 50%",
  "neon pink": "330 100% 59%",
  "neon blue": "218 100% 58%",
  indigo: "245 80% 60%",
  emerald: "160 70% 38%",
  rose: "345 80% 56%",
  amber: "32 95% 48%",
  sky: "200 90% 45%",
};

function Accent() {
  useEffect(() => {
    try {
      const a = localStorage.getItem("portfolio-accent-v2");
      if (a && ACCENTS[a]) document.documentElement.style.setProperty("--accent", ACCENTS[a]);
    } catch {}
  }, []);
  return null;
}

// Sileo toasts, below the navbar; its theme follows the site's light/dark toggle.
function Toasts() {
  const { resolvedTheme } = useTheme();
  return <Toaster position="top-center" offset={{ top: 88 }} theme={resolvedTheme === "light" ? "light" : "dark"} />;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="portfolio-theme">
      <Accent />
      <Toasts />
      {children}
    </ThemeProvider>
  );
}
