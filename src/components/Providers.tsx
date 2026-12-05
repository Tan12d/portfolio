"use client";
import { ThemeProvider } from "next-themes";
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

// Sileo toasts, below the navbar: always black with white text, gone after 3 s (Sileo's default is 6 s).
// Sileo's "light" theme is its dark pill; the title is forced white over its green/red state colour.
const TOAST = { fill: "#000", duration: 3000, styles: { title: "text-white!", description: "text-white!" } };
function Toasts() {
  return <Toaster position="top-center" offset={{ top: 88 }} theme="light" options={TOAST} />;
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
