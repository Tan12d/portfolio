"use client";
import { useUi } from "@/i18n/useUi";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import ProfileCard from "@/components/ProfileCard";
import { site } from "@/data/site";

/** React Bits profile card, themed to match the site and linking to the contact page. */
export default function AboutProfile() {
  const router = useRouter();
  const { t, href } = useUi();
  const { resolvedTheme } = useTheme();
  // The theme is only known in the browser: render the dark default first (matching the server HTML),
  // then remount with the real theme so the card's inline colour variables update.
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 0); return () => clearTimeout(t); }, []);
  const theme = mounted && resolvedTheme === "light" ? "light" : "dark";
  return (
    <ProfileCard
      key={theme}
      name={site.name}
      title={t.profile.title}
      handle={site.github}
      status={t.profile.status}
      contactText={t.profile.contact}
      avatarUrl={site.avatar}
      theme={theme}
      enableTilt
      enableMobileTilt={false}
      onContactClick={() => router.push(href("/contact"))}
    />
  );
}
