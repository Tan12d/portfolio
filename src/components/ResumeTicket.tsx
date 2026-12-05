"use client";
import { useEffect, useState } from "react";
import TearTicket from "@/components/ui/tear-ticket";
import { resumeDownload } from "@/lib/resume-url";

type Text = { kicker: string; to: string; hint: string; done: string; again: string };

/**
 * React Bits Tear Ticket as a boarding pass to "your team": tearing off the stub downloads the
 * resume (through /api/resume, like the other resume links). Keyboard: the stub is a button, so
 * Enter/Space tears it too. "Again" puts the stub back.
 */
export default function ResumeTicket({ name, role, text }: { name: string; role: string; text: Text }) {
  const [torn, setTorn] = useState(false);
  // TearTicket takes pixel sizes: shrink it to fit phones (16px gutters), keeping its 2:1 shape.
  const [w, setW] = useState(620);
  useEffect(() => {
    const fit = () => setW(Math.min(620, window.innerWidth - 32));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  const download = () => {
    setTorn(true);
    const a = document.createElement("a");
    a.href = resumeDownload("about");
    a.download = "Tanmoy-Das-Resume.pdf";
    a.dataset.umamiEvent = "resume-download";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <TearTicket
        torn={torn}
        onTear={download}
        width={w}
        height={Math.round(w / 2)}
        stubSize={Math.round(w * 0.3)}
        rotate={-3}
        background="var(--surface)"
        color="var(--fg)"
        borderColor="var(--line)"
        stubBackground="hsl(var(--accent))"
        ariaLabel={text.hint}
        stub={
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-accent-fg">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 4v11" /><path d="m7 10 5 5 5-5" /><path d="M5 20h14" />
            </svg>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest">Resume.pdf</span>
          </div>
        }
      >
        <div className="flex h-full flex-col justify-between p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{text.kicker} · TD 2026</p>
          <div>
            <p className="font-display text-2xl font-extrabold sm:text-4xl leading-tight">{name}</p>
            <p className="body-6 text-muted">{role}</p>
          </div>
          <div className="flex items-end justify-between gap-4 font-mono">
            <div><p className="text-[10px] uppercase tracking-widest text-muted">From</p><p className="text-xl font-bold sm:text-3xl">JSR</p></div>
            <span className="mb-1 flex-1 border-t border-dashed border-line" aria-hidden />
            <span aria-hidden className="mb-0.5 text-accent">✈</span>
            <span className="mb-1 flex-1 border-t border-dashed border-line" aria-hidden />
            <div className="text-right"><p className="text-[10px] uppercase tracking-widest text-muted">To</p><p className="text-xl font-bold sm:text-3xl">{text.to}</p></div>
          </div>
        </div>
      </TearTicket>
      <p className="caption-4 text-muted" aria-live="polite">
        {torn ? <>{text.done} <button type="button" className="underline underline-offset-4" onClick={() => setTorn(false)}>{text.again}</button></> : text.hint}
      </p>
    </div>
  );
}
