"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { Modal, ModalBody, ModalContent, ModalTrigger, useModal } from "@/components/ui/animated-modal";
import LetterPile from "@/components/guestbook/LetterPile";

type Entry = { name: string; message: string; at: string };

/** The sign form, inside the Aceternity animated modal; closes itself after a successful post. */
function SignForm({ onSigned }: { onSigned: () => void }) {
  const { setOpen } = useModal();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setErr("");
    const r = await fetch("/api/guestbook", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) }).catch(() => null);
    const d = await r?.json().catch(() => ({}));
    setBusy(false);
    if (!r?.ok) return setErr(d?.error ?? "Could not save your message. Try again.");
    form.reset();
    setOpen(false);
    onSigned();
  }

  return (
    <form onSubmit={submit} className="gb-form">
      <label htmlFor="gb-name" className="sr-only">Your name</label>
      <input id="gb-name" name="name" required maxLength={40} autoComplete="name" className="gb-input gb-name" />
      <label htmlFor="gb-msg" className="sr-only">Your message</label>
      <textarea id="gb-msg" name="message" required maxLength={280} className="gb-input gb-msg" />
      <button className="gb-sign" disabled={busy} data-busy={busy || undefined}>
        <span className={busy ? "gb-busy" : "sr-only"}>{busy ? "Inscribing…" : "Sign the book"}</span>
      </button>
      {err && <p className="gb-err" role="alert">{err}</p>}
    </form>
  );
}

export default function Guestbook() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const load = () => fetch("/api/guestbook").then((r) => r.json()).then((d) => setEntries(d.entries ?? [])).catch(() => setEntries([]));
  useEffect(() => { load(); }, []);

  return (
    <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
      <div>
        <PageHeader eyebrow="Guestbook" title="Say *hello.*" intro="Leave a note for me and future visitors. Messages are public." />
        <Modal>
          <ModalTrigger className="btn button-md reveal">Sign the guestbook</ModalTrigger>
          {/* Neo-classical poster: the artwork carries the type and ornament; the real fields sit on its drawn boxes */}
          <ModalBody className="gb-modal md:max-w-[560px]">
            <ModalContent className="gb-content">
              <div className="gb-poster">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/guestbook/poster.webp" alt="" width={1064} height={1479} className="gb-art" />
                <h2 className="sr-only">Liber hospitum: leave your mark</h2>
                <p className="sr-only">A few words for the visitors who come after you. Messages are public.</p>
                <SignForm onSigned={load} />
              </div>
            </ModalContent>
          </ModalBody>
        </Modal>
        <p className="mt-3 text-xs text-[color:var(--muted)]">By signing you agree to the <Link href="/terms" className="underline">house rules</Link>.</p>
      </div>
      {entries && entries.length > 0 ? (
        <div className="md:pt-16">
          {/* the messages as a pile of colourful envelopes; click one to open it */}
          <LetterPile entries={entries} />
        </div>
      ) : (
      <ul className="space-y-3 md:pt-24">
        {entries === null && [0, 1, 2].map((i) => (
          <li key={i} className="card space-y-3 p-4"><div className="skeleton h-3 w-4/5" /><div className="skeleton h-3 w-1/3" /></li>
        ))}
        {entries?.length === 0 && (
          <li className="card p-10 text-center">
            <p className="title-3">No messages yet</p>
            <p className="body-6 mt-2 text-muted">Be the first to sign.</p>
          </li>
        )}
      </ul>
      )}
    </div>
  );
}
