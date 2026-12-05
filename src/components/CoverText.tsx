"use client";
import dynamic from "next/dynamic";

// Aceternity Cover pulls in tsparticles for its sparkles; load it after the page so the home page paints first.
const Cover = dynamic(() => import("@/components/ui/cover").then((m) => m.Cover), {
  ssr: false,
  loading: () => <span className="inline-block px-2">warp speed</span>,
});

export default function CoverText({ children }: { children: React.ReactNode }) {
  return <Cover>{children}</Cover>;
}
