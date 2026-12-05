"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };
const hints = ["What do you work with?", "Tell me about your projects", "How can I contact you?"];

// three.js pet loads after the page; a plain round button holds its place meanwhile.
const ChatPet = dynamic(() => import("./ChatPet"), {
  ssr: false,
  loading: () => <span className="grid size-[88px] place-items-center"><span className="btn h-12 w-12 !p-0 shadow-lg" aria-hidden /></span>,
});

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ev = () => setOpen(true);
    window.addEventListener("open-chat", ev);
    return () => window.removeEventListener("open-chat", ev);
  }, []);

  async function send(t: string) {
    if (!t.trim() || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: t }];
    setMsgs(next);
    setText("");
    setBusy(true);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-10) }) });
      const d = await r.json();
      setMsgs([...next, { role: "assistant", content: d.reply ?? d.error ?? "No reply came back. Try again in a moment." }]);
    } catch {
      setMsgs([...next, { role: "assistant", content: "Could not reach the server. Check your connection and try again." }]);
    }
    setBusy(false);
    setTimeout(() => end.current?.scrollIntoView({ behavior: "smooth" }), 0);
  }
  return (
    <div data-chatbot className="fixed bottom-20 right-3 z-50 flex flex-col items-end gap-1 md:bottom-3">
      {open && (
        <div className="card flex h-[28rem] w-[min(calc(100vw-2rem),24rem)] flex-col shadow-2xl" role="dialog" aria-label="Chat assistant">
          <div className="flex items-center justify-between px-4 py-3">
            <p className="title-4">Ask about my work</p>
            <button className="caption-4 text-muted transition-colors duration-300 hover:text-foreground" onClick={() => setMsgs([])}>Clear</button>
          </div>
          <div className="h-px bg-line" />
          <div data-lenis-prevent className="flex-1 space-y-2 overflow-auto p-4">
            {!msgs.length && (
              <div className="space-y-2">
                <p className="body-6 text-muted">Pick a question or type your own.</p>
                {hints.map((h) => <button key={h} onClick={() => send(h)} className="chip body-6 transition-colors duration-300 hover:bg-surface-2">{h}</button>)}
              </div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`body-6 whitespace-pre-line rounded-xl px-3 py-2 ${m.role === "user" ? "ml-8 bg-foreground text-background" : "mr-8 bg-surface-2"}`}>{m.content}</div>
            ))}
            {busy && <div className="mr-8 space-y-2 rounded-xl bg-surface-2 p-3"><div className="skeleton h-2 w-3/4" /><div className="skeleton h-2 w-1/2" /></div>}
            <div ref={end} />
          </div>
          <form className="flex gap-2 p-2" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <input className="input body-6" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" aria-label="Message" />
            <button className="btn button-sm" disabled={busy || !text.trim()}>Send</button>
          </form>
        </div>
      )}
      {/* Byte, the 3D pet, is the chat button. */}
      <ChatPet open={open} onToggle={() => setOpen((o) => !o)} />
    </div>
  );
}
