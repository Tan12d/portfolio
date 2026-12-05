"use client";
import { useUi } from "@/i18n/useUi";
import { useRouter } from "next/navigation";
import FlowingMenu from "@/components/FlowingMenu";
import { useThemeColors } from "@/lib/theme-colors";

const items = [
  { text: "Everything", link: "/explore", marquee: "Every page in one bento grid", meta: "Browse" },
  { text: "Blog", link: "/blog", marquee: "Notes on building for the web", meta: "Read" },
  { text: "Gallery", link: "/gallery", marquee: "Generative art drawn by code", meta: "View", image: "/_next/image?url=%2Fgallery%2Fflow-field.webp&w=256&q=75" }, // a small pill: Next's 256px copy, not the 376 kB original
  { text: "Games", link: "/games", marquee: "Rock paper scissors and a typing test", meta: "Play" },
  { text: "Gestures", link: "/gestures", marquee: "Move 3D shapes with your hands", meta: "Try" },
  { text: "Terminal", link: "/terminal", marquee: "Explore the site from a shell", meta: "Type" },
  { text: "Guestbook", link: "/guestbook", marquee: "Leave a note for future visitors", meta: "Sign" },
];

/** Dark text on a light accent (e.g. Yellow Punk), white on a dark one. */
const onAccent = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? "#0a0a0a" : "#ffffff";
};

/** React Bits flowing menu linking the site's playful corners, routed client-side. */
export default function ExploreMenu() {
  const router = useRouter();
  const c = useThemeColors();
  const { t, href } = useUi();
  const names = [t.nav.everything, t.nav.blog, t.nav.gallery, t.nav.games, t.nav.gestures, t.nav.terminal, t.nav.guestbook];
  const local = items.map((it, i) => ({ ...it, text: names[i], marquee: t.explore.items[i][0], meta: t.explore.items[i][1], link: href(it.link) }));
  return (
    <div className="h-[28rem] overflow-hidden rounded-2xl border border-line">
      {c && (
        <FlowingMenu
          key={`${c.accent}-${c.dark}`}
          items={local}
          textColor={c.fg}
          bgColor={c.surface}
          marqueeBgColor={c.accent}
          marqueeTextColor={onAccent(c.accent)}
          borderColor={c.line}
          showIndex
          showArrow
          ariaLabel={t.explore.label}
          onItemClick={(item, _i, e) => {
            if (!item.link) return;
            e.preventDefault();
            router.push(item.link);
          }}
        />
      )}
    </div>
  );
}
