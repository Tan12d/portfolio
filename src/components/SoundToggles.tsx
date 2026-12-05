"use client";
import { useSyncExternalStore } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { DockIcon } from "@/components/ui/dock";
import { getSoundState, subscribeSound, toggleMusic, toggleSfx } from "@/lib/sound";

// Matches the defaults in lib/sound.ts so the first render doesn't flicker.
const DEFAULT = { sfx: true, music: true };

/** Dock buttons: UI sounds on/off and ambient music on/off. Both start on. */
export default function SoundToggles() {
  const s = useSyncExternalStore(subscribeSound, getSoundState, () => DEFAULT);
  const btn = "grid size-full place-items-center rounded-full transition-colors duration-300";
  return (
    <>
      <DockIcon className={s.sfx ? "text-accent" : "text-muted hover:text-foreground"}>
        <button type="button" onClick={toggleSfx} className={btn} aria-pressed={s.sfx} aria-label={s.sfx ? "Turn sound effects off" : "Turn sound effects on"} title={s.sfx ? "Sound on" : "Sound off"} data-cursor={s.sfx ? "Mute" : "Sound"}>
          {s.sfx ? <Volume2 className="size-[18px]" /> : <VolumeX className="size-[18px]" />}
        </button>
      </DockIcon>
      <DockIcon className={s.music ? "text-accent" : "text-muted hover:text-foreground"}>
        <button type="button" onClick={toggleMusic} className={btn} aria-pressed={s.music} aria-label={s.music ? "Turn music off" : "Turn music on"} title={s.music ? "Music on" : "Music off"} data-cursor={s.music ? "Stop" : "Music"}>
          <Music className={`size-[18px] ${s.music ? "animate-pulse" : ""}`} />
        </button>
      </DockIcon>
    </>
  );
}
