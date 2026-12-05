"use client";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Mic, MicOff, X } from "lucide-react";
import type { CommandsList } from "annyang";
import { DockIcon } from "@/components/ui/dock";
import { PAGES } from "@/components/SiteSearch";
import { sfx } from "@/lib/sound";

type Annyang = typeof import("annyang").default;

const HELP = 'Try "go to projects", "search react", "scroll down", "dark mode" or "stop listening".';
const HINT_KEY = "td-voice-hint"; // "seen" once the visitor has seen or used voice commands

/** Shown in the first-visit card and when someone says "help". */
const GUIDE: [say: string, does: string][] = [
  ["go to projects", "Open any page: about, blog, gallery, contact…"],
  ["search react", "Search the site"],
  ["scroll down / up", "Scroll the page"],
  ["top / bottom", "Jump to the top or the end"],
  ["go back", "Previous page"],
  ["dark mode / light mode", "Switch the theme"],
  ["open chat", "Ask the chatbot"],
  ["stop listening", "Turn the mic off"],
];
const hintSeen = () => { try { return localStorage.getItem(HINT_KEY) === "seen"; } catch { return true; } };

/** Finds the page a spoken name refers to: exact label first, then label prefix, then keywords. */
export function findPage(spoken: string) {
  const s = spoken.toLowerCase().replace(/^(the|my)\s+/, "").replace(/\s+page$/, "").trim();
  if (!s) return undefined;
  return (
    PAGES.find((p) => p.label.toLowerCase() === s) ??
    PAGES.find((p) => p.label.toLowerCase().startsWith(s) || s.startsWith(p.label.toLowerCase())) ??
    PAGES.find((p) => p.keywords.split(" ").includes(s))
  );
}

/**
 * Dock button for hands-free navigation with annyang (Web Speech API).
 * Off until the visitor presses it; annyang is only downloaded then. Hidden in browsers
 * without speech recognition (Firefox, most of Safari). Commands are English only.
 * Chrome and Edge send the audio to Google or Microsoft to turn it into text (see /privacy).
 */
export default function VoiceCommands() {
  const router = useRouter();
  const { setTheme } = useTheme();
  const [supported, setSupported] = useState(false);
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState("");
  const ann = useRef<Annyang | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [guide, setGuide] = useState<"hint" | "help" | null>(null); // the commands card, and why it is open
  const [fresh, setFresh] = useState(false); // accent dot on the mic until the visitor has seen the card

  // eslint-disable-next-line react-hooks/set-state-in-effect -- the speech API is only detectable after mount
  useEffect(() => setSupported("SpeechRecognition" in window || "webkitSpeechRecognition" in window), []);
  useEffect(() => () => { ann.current?.abort(); clearTimeout(timer.current); }, []);

  // First visit: once the intro has finished, introduce the feature with the commands card.
  useEffect(() => {
    if (!supported || hintSeen()) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    setFresh(true);
    const html = document.documentElement;
    let t: ReturnType<typeof setTimeout> | undefined;
    const hint = () => setGuide((g) => g ?? "hint");
    // never stack on the "best on a laptop" notice: wait until it is closed
    const later = () => { t = setTimeout(hint, 1500); };
    const fire = () => (document.querySelector(".screen-notice") ? window.addEventListener("screen-notice-closed", later, { once: true }) : hint());
    const arm = () => { if (!html.classList.contains("booting")) { t = setTimeout(fire, 4000); mo.disconnect(); } };
    const mo = new MutationObserver(arm);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    arm();
    return () => { mo.disconnect(); clearTimeout(t); window.removeEventListener("screen-notice-closed", later); };
  }, [supported]);

  // The command palette's "Voice commands" action opens the card.
  useEffect(() => {
    const open = () => setGuide("help");
    window.addEventListener("voice-guide", open);
    return () => window.removeEventListener("voice-guide", open);
  }, []);

  const closeGuide = () => {
    setGuide(null); setFresh(false);
    try { localStorage.setItem(HINT_KEY, "seen"); } catch {}
  };

  const say = (text: string, ms = 2600) => {
    setMsg(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(""), ms);
  };

  const stop = () => { ann.current?.abort(); setOn(false); say("Voice commands off"); };

  const fail = (text: string) => { ann.current?.abort(); setOn(false); say(text, 6000); };

  const start = async () => {
    // Speech recognition only works on https or localhost; a LAN address like http://192.168.x.x is refused.
    if (!window.isSecureContext) return fail("Voice commands need https or localhost.");
    if (guide === "hint") closeGuide();
    setFresh(false);
    try { localStorage.setItem(HINT_KEY, "seen"); } catch {}
    setOn(true);
    say("Starting voice commands…", 8000);
    let a: Annyang;
    try { a = ann.current ?? (ann.current = (await import("annyang")).default); }
    catch { return fail("Couldn't load voice commands. Check your connection and try again."); }
    const scroll = (top: number) => window.scrollBy({ top, behavior: "smooth" });
    const go = (spoken: string) => {
      const page = findPage(spoken);
      if (page) { sfx("pop"); say(`Opening ${page.label}`); router.push(page.href); }
      else { say(`Searching "${spoken}"`); window.dispatchEvent(new CustomEvent("open-palette", { detail: { query: spoken } })); }
    };
    const commands: CommandsList = {
      "search (for) *query": (q) => { say(`Searching "${q}"`); window.dispatchEvent(new CustomEvent("open-palette", { detail: { query: q } })); },
      "scroll down": () => scroll(window.innerHeight * 0.8),
      "scroll up": () => scroll(-window.innerHeight * 0.8),
      "(go to the) top": () => window.scrollTo({ top: 0, behavior: "smooth" }),
      "(go to the) bottom": () => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }),
      "go back": () => router.back(),
      "go forward": () => router.forward(),
      "(switch to) (turn on) dark (mode) (theme)": () => { setTheme("dark"); say("Dark mode"); },
      "(switch to) (turn on) light (mode) (theme)": () => { setTheme("light"); say("Light mode"); },
      "(open) (the) chat(bot)": () => { say("Opening chat"); window.dispatchEvent(new Event("open-chat")); },
      "(help) (what can I say)": () => setGuide("help"),
      "stop listening": stop,
      // Last on purpose: annyang tries commands in order, and this splat matches anything.
      "(go to) (open) (show me) (take me to) *page": go,
    };
    a.removeCallback();
    a.addCommands(commands, true);
    a.setLanguage("en-US");
    a.addCallback("start", () => say(`Listening. ${HELP}`, 6000));
    a.addCallback("resultNoMatch", (phrases) => say(`Heard "${phrases[0] ?? ""}", but that isn't a command. Say "help".`, 4000));
    a.addCallback("errorPermissionDenied", () => fail("Microphone blocked. Allow it from the icon in the address bar, then try again."));
    a.addCallback("errorPermissionBlocked", () => fail("Microphone blocked by the browser settings for this site."));
    a.addCallback("errorNetwork", () => fail("Speech service unreachable. Brave and some other browsers block it; try Chrome or Edge."));
    a.addCallback("error", (e) => {
      if (e.error === "audio-capture") fail("No microphone found.");
      else if (e.error === "service-not-allowed") fail("This browser doesn't allow speech recognition here. Try Chrome or Edge.");
      else if (e.error === "language-not-supported") fail("English speech recognition isn't available in this browser.");
    });
    try { a.start({ autoRestart: true, continuous: false }); }
    catch { fail("Couldn't start the microphone. Try again."); }
  };

  if (!supported) return null;
  const btn = "relative grid size-full place-items-center rounded-full transition-colors duration-300";
  return (
    <>
      <DockIcon className={on ? "text-accent" : "text-muted hover:text-foreground"}>
        <button type="button" onClick={on ? stop : start} className={btn} aria-pressed={on}
          aria-label={on ? "Turn voice commands off" : "Turn voice commands on"}
          title={on ? "Listening (say “help”)" : "Voice commands"} data-cursor={on ? "Stop" : "Voice"}>
          {on ? <Mic className="size-[18px] animate-pulse" /> : <MicOff className="size-[18px]" />}
          {fresh && !on && <span aria-hidden className="absolute right-1.5 top-1.5 size-2 rounded-full bg-accent motion-safe:animate-ping" />}
        </button>
      </DockIcon>
      {createPortal(<p role="status" aria-live="polite"
        className={`pointer-events-none fixed inset-x-4 ${guide ? "top-4" : "bottom-24"} z-50 mx-auto w-fit max-w-md rounded-full border border-line bg-surface/90 px-4 py-2 text-center text-sm text-foreground shadow-lg backdrop-blur transition-opacity duration-300 ${msg ? "opacity-100" : "opacity-0"}`}>
        {msg}
      </p>, document.body)}
      {guide && createPortal(
        <section role="dialog" aria-modal="false" aria-labelledby="voice-guide-title"
          className="fixed inset-x-4 bottom-24 z-50 mx-auto max-w-sm rounded-2xl border border-line bg-surface/95 p-4 text-foreground shadow-2xl backdrop-blur motion-safe:animate-[voice-in_.35s_ease-out]">
          <button type="button" onClick={closeGuide} aria-label="Close voice commands help"
            className="absolute right-2 top-2 grid size-8 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-foreground">
            <X className="size-4" />
          </button>
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full bg-accent/15 text-accent"><Mic className="size-4" /></span>
            <h2 id="voice-guide-title" className="text-base font-semibold">{guide === "hint" ? "New: control this site with your voice" : "Voice commands"}</h2>
          </div>
          <p className="mt-2 text-sm text-muted">
            {on ? "I'm listening. Say any of these:" : "Press the mic in the dock, allow the microphone, then say:"}
          </p>
          <ul className="mt-3 grid gap-1.5 text-sm">
            {GUIDE.map(([phrase, does]) => (
              <li key={phrase} className="flex items-baseline justify-between gap-3">
                <span className="shrink-0 whitespace-nowrap font-medium text-accent">&ldquo;{phrase}&rdquo;</span>
                <span className="text-right text-xs text-muted">{does}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">English only. Works in Chrome and Edge, which turn your speech into text on their servers.</p>
          <div className="mt-4 flex gap-2">
            {!on && <button type="button" onClick={start} className="flex-1 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-fg hover:opacity-90">Try it</button>}
            <button type="button" onClick={closeGuide} className="flex-1 rounded-full border border-line px-4 py-2 text-sm hover:bg-surface-2">{on ? "Close" : "Got it"}</button>
          </div>
        </section>, document.body)}
    </>
  );
}
