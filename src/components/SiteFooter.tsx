"use client";
import WordmarkFooter from "@/components/footer/WordmarkFooter";

/** Big footer: the giant TANMOY wordmark with nudgeable stickers. */
export default function SiteFooter() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 md:px-6 md:pb-20">
      <WordmarkFooter word="TANMOY" />
    </div>
  );
}
