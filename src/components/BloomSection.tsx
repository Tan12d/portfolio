"use client";
import { useUi } from "@/i18n/useUi";
import dynamic from "next/dynamic";
import { SITE_URL, qrPng } from "@/lib/qr";

// three.js scene: loaded only on the client.
const BloomQR = dynamic(() => import("./BloomQR"), { ssr: false, loading: () => <div className="skeleton h-full w-full rounded-3xl" /> });

/** Contact page: "take the site with you", with the flower that blooms into a QR code. */
export default function BloomSection() {
  const { t } = useUi();
  const download = () => {
    const a = document.createElement("a");
    a.href = qrPng(SITE_URL);
    a.download = "tanmoydas-qr.png";
    a.click();
  };

  return (
    <section className="reveal grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="caption-3 uppercase tracking-widest text-muted">Bloom</p>
        <h2 className="heading-4 mt-2 md:heading-3">{t.bloom.titleA}<em>{t.bloom.titleB}</em></h2>
        <p className="body-3 mt-4 max-w-[480px] text-muted">
          {t.bloom.body}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={download} className="btn button-sm">{t.bloom.download}</button>
          <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="body-5 text-muted underline-offset-4 hover:text-foreground hover:underline">
            {SITE_URL.replace(/^https:\/\/|\/$/g, "")}
          </a>
        </div>
      </div>
      <BloomQR className="h-[420px] overflow-hidden rounded-3xl border border-line bg-surface md:h-[480px]" />
    </section>
  );
}
