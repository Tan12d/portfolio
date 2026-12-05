"use client";
import { HugeiconsIcon } from "@hugeicons/react";
import { Facebook01Icon, GithubIcon, InstagramIcon, Linkedin01Icon, NewTwitterIcon, YoutubeIcon } from "@hugeicons/core-free-icons";
import { socials } from "@/data/site";
import { sfx } from "@/lib/sound";

/**
 * Social links as mechanical keyboard keys, matching the glass-keyboard intro: chunky 3D keycaps
 * set into an aluminium plate, with an RGB underglow that ripples across the row in each brand's
 * colour. Hover lifts a key and lights its legend; pressing pushes it down with a "thock".
 * Dark mode: charcoal caps. Light mode: retro beige caps. Still for reduced motion.
 * (The file keeps its old name so existing imports don't change.)
 */

const ICONS = {
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  facebook: Facebook01Icon,
  x: NewTwitterIcon,
  github: GithubIcon,
  linkedin: Linkedin01Icon,
} as const;

export default function SocialClay({ size = "md", className = "" }: { size?: "sm" | "md"; className?: string }) {
  return (
    <ul className={`kc-plate ${size === "sm" ? "kc-sm" : ""} ${className}`} aria-label="Social profiles">
      {socials.map((s, i) => (
        <li key={s.id} className={`kc-slot kc-${s.id}`} style={{ "--i": i } as React.CSSProperties}>
          {/* RGB underglow sits under the key, not inside it */}
          <span className="kc-glow" aria-hidden />
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="kc"
            aria-label={`Tanmoy on ${s.label} (opens in a new tab)`}
            data-cursor={s.label}
            onPointerDown={() => sfx("thock")}
          >
            <span className="kc-top" aria-hidden>
              <span className="kc-num" data-n={i + 1} />
              <HugeiconsIcon icon={ICONS[s.id]} size={size === "sm" ? 19 : 22} strokeWidth={1.9} className="kc-icon" />
            </span>
            <span className="kc-tip" aria-hidden>{s.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
