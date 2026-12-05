"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BookOpen, Crosshair, FolderGit2, Gamepad2, Home, Images, LayoutDashboard, SquareTerminal, User } from "lucide-react";
import { getCursorMode, setCursorMode } from "@/lib/cursor-mode";
import { Dock, DockIcon } from "@/components/ui/dock";
import { PourToggle } from "@/components/ui/pour-toggle";
import { cn } from "@/lib/utils";
import SoundToggles from "@/components/SoundToggles";
import VoiceCommands from "@/components/VoiceCommands";
import { useUi } from "@/i18n/useUi";

const items = [
  { href: "/", label: "home", icon: Home },
  { href: "/about", label: "about", icon: User },
  { href: "/projects", label: "projects", icon: FolderGit2 },
  { href: "/blog", label: "blog", icon: BookOpen },
  { href: "/gallery", label: "gallery", icon: Images },
  { href: "/dashboard", label: "dashboard", icon: LayoutDashboard },
  { href: "/games", label: "games", icon: Gamepad2 },
  { href: "/terminal", label: "terminal", icon: SquareTerminal },
] as const;

/** Magic UI dock as the site's main navigation, with the Pour theme toggle at the end. */
export default function SiteDock() {
  const { t, path, href: to } = useUi();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 0); return () => clearTimeout(t); }, []);
  const [drafting, setDrafting] = useState(false);
  useEffect(() => {
    const read = () => setDrafting(getCursorMode() === "drafting");
    read();
    window.addEventListener("cursor-mode", read);
    return () => window.removeEventListener("cursor-mode", read);
  }, []);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    // The full-width wrapper lets the pointer through; only the dock itself catches it, so links and the cursor work beside it.
    <nav aria-label={t.dock.main} className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <Dock iconSize={28} iconMagnification={46} iconDistance={110} className="pointer-events-auto mt-0 border-line bg-background/70 backdrop-blur-xl max-sm:max-w-full max-sm:justify-start max-sm:gap-1 max-sm:overflow-x-auto max-sm:[scrollbar-width:none]">
        {items.map(({ href, label, icon: Icon }) => (
          <DockIcon key={href} className={cn("transition-colors duration-300", active(href) ? "bg-surface-2 text-foreground" : "text-muted hover:text-foreground")}>
            <Link href={to(href)} aria-label={t.nav[label]} title={t.nav[label]} aria-current={active(href) ? "page" : undefined} className="grid size-full place-items-center">
              <Icon className="size-[18px]" />
            </Link>
          </DockIcon>
        ))}
        <div className="mx-1 h-6 w-px bg-line" aria-hidden />
        <SoundToggles />
        {/* Drafting cursor on/off: only where there is a mouse (the custom cursors are mouse-only). */}
        <DockIcon className={cn("transition-colors duration-300 [@media(hover:none)]:hidden", drafting ? "bg-surface-2 text-accent" : "text-muted hover:text-foreground")}>
          <button type="button" aria-pressed={drafting} aria-label={t.dock.cursor} title={t.dock.cursor} onClick={() => setCursorMode(drafting ? "squishy" : "drafting")} className="grid size-full place-items-center">
            <Crosshair className="size-[18px]" />
          </button>
        </DockIcon>
        <VoiceCommands />
        <DockIcon className="text-muted hover:text-foreground">
          <PourToggle
            theme={mounted ? (resolvedTheme as "light" | "dark" | undefined) : undefined}
            onThemeChange={setTheme}
            className="grid size-full place-items-center"
            title={t.dock.theme}
            aria-label={t.dock.theme}
          />
        </DockIcon>
      </Dock>
    </nav>
  );
}
