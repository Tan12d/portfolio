import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import PageHeader from "@/components/PageHeader";
import QuoteWall from "@/components/QuoteWall";
import RansomNote from "@/components/smoothui/ransom-note";
import { quotes } from "@/data/site";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";

export const metadata: Metadata = pageMetadata("quotes");
// Re-render hourly so the quote of the day moves on (the page is otherwise static).
export const revalidate = 3600;

const TITLE = "Lines I keep coming back to.";
// Cut-out letters: the site's own fonts and accents mixed with classic ransom-note type and paper.
const FONTS = ["var(--font-display)", "var(--font-serif)", "var(--font-mono)", "Impact, 'Arial Narrow Bold', sans-serif", "Georgia, 'Times New Roman', serif", "'Courier New', Courier, monospace"];
const PAPER = ["#f7f1e3", "#fdf6e3", "#e9dcc0", "#ccff00", "#f1e4c3", "#ff2e97", "#fbeee0"];

export default function Quotes() {
  // Same daily pick as the Explore tile.
  const start = new Date().getDate() % quotes.length;
  return (
    <div>
      <JsonLd data={graph(routePageNode("quotes"))} />
      <PageHeader eyebrow="Quotes" title={TITLE} heading={<RansomNote text={TITLE} seed={7} fonts={FONTS} palette={PAPER} />} intro="Short rules from people who shaped how software gets written. One a day on the stage, all of them below." />
      <QuoteWall quotes={quotes} start={start} />
    </div>
  );
}
