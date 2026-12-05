"use client";
import { useState } from "react";
import { sileo } from "sileo";
import PageHeader from "@/components/PageHeader";
import ContactBadge from "@/components/ContactBadge";
import LocationMap from "@/components/LocationMap";
import SocialClay from "@/components/SocialClay";
import BloomSection from "@/components/BloomSection";
import type { Pages } from "@/i18n/pages/en";

type T = Pages["contact"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(d: Record<string, string>, t: T): Errors {
  const e: Errors = {};
  if ((d.name ?? "").trim().length < 2) e.name = t.errName;
  if (!/^\S+@\S+\.\S+$/.test(d.email ?? "")) e.email = t.errEmail;
  if ((d.message ?? "").trim().length < 10) e.message = t.errMessage;
  return e;
}

/** The Contact page body, in any language; the route passes in its text (src/app/contact/page.tsx, src/app/[lang]/contact/page.tsx). */
export default function ContactView({ t }: { t: T }) {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const errs = validate(data, t);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => null);
    const d = await r?.json().catch(() => ({}));
    if (r?.ok) {
      setStatus("ok"); form.reset();
      sileo.success({ title: t.okTitle, description: t.okBody });
    } else {
      const msg = d?.error ?? t.errNetwork;
      setStatus("err"); setServerError(msg);
      sileo.error({ title: t.errTitle, description: msg });
    }
  }

  // Maximalist field: a loud colour block with a sticker label, a chunky input and a hard shadow
  const field = (name: keyof Errors, label: string, tone: "blue" | "amber" | "pink", el: React.ReactNode) => (
    <div className={`mx-field mx-${tone}`}>
      <label htmlFor={name} className="mx-label">{label}</label>
      {el}
      {errors[name] && <p id={`${name}-err`} className="mx-err">⚠ {errors[name]}</p>}
    </div>
  );

  return (
    <div className="space-y-16">
    <div className="grid gap-12 md:grid-cols-2">
      <div>
        <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
        <div className="reveal -mt-8">
          <ContactBadge />
          <p className="caption-5 -mt-6 text-center text-muted">{t.badgeHint}</p>
        </div>
        <div className="reveal mt-10">
          <p className="caption-3 uppercase tracking-widest text-muted">{t.elsewhere}</p>
          <SocialClay className="mt-4" />
        </div>
      </div>
      {/* Desi Maximalism: truck art, block-print paisley, a toran and marigold garland, mirror-work stitching */}
      <form onSubmit={submit} method="post" noValidate className="reveal mx-form self-start">
        <span className="mx-toran" aria-hidden />
        <span className="mx-sticker mx-sticker-a" aria-hidden>॥ नमस्ते ॥</span>
        <span className="mx-sticker mx-sticker-b" aria-hidden>Message OK Please</span>
        <span className="mx-glyph mx-glyph-a" aria-hidden>❁</span>
        <span className="mx-glyph mx-glyph-b" aria-hidden />

        <h2 className="mx-title" aria-label={t.formTitle}>
          <span className="mx-title-sans">Chalo,</span> <em className="mx-title-serif">baat</em>
          <br /><span className="mx-title-outline">karte</span> <span className="mx-title-sans">hain!</span>
        </h2>
        <p className="mx-sub">{t.sub}</p>

        {field("name", t.name, "blue", <input id="name" name="name" maxLength={80} className="mx-input" placeholder="Ada Lovelace" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />)}
        {field("email", t.email, "amber", <input id="email" name="email" type="email" maxLength={120} className="mx-input" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />)}
        {field("message", t.message, "pink", <textarea id="message" name="message" maxLength={2000} rows={5} className="mx-input" placeholder={t.messagePh} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />)}

        <button className="mx-send" disabled={status === "sending"}>
          <span>{status === "sending" ? t.sending : t.send}</span>
          <span className="mx-send-arrow" aria-hidden>→</span>
        </button>
        {status === "err" && <p className="mx-err mx-err-block" role="alert">⚠ {serverError}</p>}
        <p className="mx-foot" aria-hidden>✉ seedha inbox mein · ❁ · no spam, pakka</p>
      </form>
    </div>
    <LocationMap />
    <BloomSection />
    </div>
  );
}
