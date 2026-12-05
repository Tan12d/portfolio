import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { Activity, BarChart3, Bot, Camera, Leaf, Mail, MapPin, Mic, Music2, NotebookPen, Settings2, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { graph, routePageNode } from "@/lib/seo/structured-data";
import { umami } from "@/config/analytics";
import { slackEnabled } from "@/lib/slack";

const slack = slackEnabled();

export const metadata: Metadata = pageMetadata("privacy");

const UPDATED = "20 November 2026";

/** Badge kinds: each is labelled in words, so colour is never the only signal. */
const TAGS = {
  local: "Stays in your browser",
  stored: "Stored",
  public: "Public",
  third: "Third party sees your IP",
  email: "Sent by email",
  none: "Nothing about you",
} as const;
type Tag = keyof typeof TAGS;

const ITEMS: { icon: typeof Mail; title: string; tags: Tag[]; what: string; where: string; kept: string }[] = [
  {
    icon: Mail, title: "Contact form", tags: ["email"],
    what: "Your name, email address and message.",
    where: slack ? "Sent through Resend to my inbox, with a copy to my private Slack workspace." : "Sent through Resend straight to my inbox.",
    kept: slack ? "In my inbox and private Slack, to reply to you. The site doesn't store it." : "In my inbox only, to reply to you. The site doesn't store it.",
  },
  {
    icon: NotebookPen, title: "Guestbook", tags: ["public", "stored"],
    what: "The name and message you choose to post, and when.",
    where: slack ? "Saved in Google Firestore and shown to everyone on the guestbook page. I get a copy in my private Slack to moderate." : "Saved in Google Firestore and shown to everyone on the guestbook page.",
    kept: "Until you ask me to remove it.",
  },
  {
    icon: Bot, title: "Chatbot", tags: ["third"],
    what: "The messages you type into the chat.",
    where: "Sent to Groq to generate a reply.",
    kept: slack ? "Not stored by this site. If the chatbot fails or is misused, I get an alert in my private Slack, without your messages. Groq handles them under its own policy." : "Not stored by this site. Groq handles them under its own policy.",
  },
  {
    icon: BarChart3, title: "Visit counter", tags: ["stored"],
    what: "One count per browser session: the day, a rough source (direct, search, social or another site) and whether this browser has visited before.",
    where: "Daily totals in Google Firestore. The “visited before” flag lives in your browser.",
    kept: "As anonymous daily totals. No cookies, no IP addresses, no IDs.",
  },
  ...(umami.enabled ? [{
    icon: BarChart3, title: "Page analytics (Umami)", tags: ["third"] as Tag[],
    what: "Which page you opened, the site that sent you, and your browser, device type and country.",
    where: "Sent to Umami, a privacy focused analytics service. Skipped if your browser sends Do Not Track.",
    kept: "As anonymous totals. No cookies, no IDs that follow you across sites, and Umami doesn't store your IP address.",
  }] : []),
  ...(slack ? [{
    icon: Activity, title: "Crash reports", tags: ["stored"] as Tag[],
    what: "Only if a page crashes in your browser: the error message, the page address and your browser version.",
    where: "Sent to my private Slack so I can fix it. Nothing you typed is included.",
    kept: "In Slack, until I delete it.",
  }] : []),
  {
    icon: Camera, title: "Gesture Lab camera", tags: ["local"],
    what: "Your camera feed, only after you press Start camera.",
    where: "Hand tracking runs entirely on your device. Your browser downloads the tracking software from jsDelivr and the hand model from Google.",
    kept: "Never recorded, stored or sent anywhere.",
  },
  {
    icon: Mic, title: "Voice commands", tags: ["third"],
    what: "Your voice, only while the microphone button in the dock is on.",
    where: "Your browser's own speech recognition turns it into text. Chrome sends the audio to Google and Edge to Microsoft to do that.",
    kept: "This site only sees the words, uses them to run the command and keeps nothing.",
  },
  {
    icon: MapPin, title: "Contact page map", tags: ["third"],
    what: "Nothing you type. Map images load once you scroll to the map.",
    where: "Tiles come from OpenStreetMap, which sees your IP address like any image request.",
    kept: "The map shows my city only.",
  },
  {
    icon: Activity, title: "Dashboard stats", tags: ["third", "none"],
    what: "Nothing about you. The page shows my coding and GitHub activity.",
    where: "Your browser loads my GitHub contributions from github-contributions-api.jogruber.de (it sees your IP). Coding stats come from WakaTime through my server.",
    kept: "Nothing is stored about you.",
  },
  {
    icon: Music2, title: "Now playing & weather", tags: ["none"],
    what: "Nothing about you. My server asks ListenBrainz what I'm playing and Open-Meteo for Jamshedpur's weather.",
    where: "Album art loads from the Cover Art Archive (Internet Archive servers), which see your IP.",
    kept: "Nothing is stored about you.",
  },
  {
    icon: Leaf, title: "Carbon footprint", tags: ["local"],
    what: "How much data your browser downloaded on this visit.",
    where: "Calculated in your browser with CO2.js.",
    kept: "Never sent anywhere.",
  },
  {
    icon: Settings2, title: "Your preferences", tags: ["local"],
    what: "Theme, accent colour, sound and music settings, and whether you've seen the intro.",
    where: "Your browser's local and session storage.",
    kept: "Until you clear your browser data.",
  },
];

const STORAGE = [
  ["theme", "Light or dark mode"],
  ["portfolio-accent-v2", "Accent colour"],
  ["sound settings", "Sound effects and music on/off"],
  ["td-booted", "Intro already shown (this session)"],
  ["td-visit", "Visit already counted (this session)"],
  ["td-seen", "This browser has visited before"],
  ["td-shortcuts", "Page keyboard shortcuts turned on or off"],
  ["td-voice-hint", "Voice commands intro already shown"],
] as const;

const SERVICES = [
  ["Resend", "Delivers contact-form emails"],
  ...(slack ? [["Slack", "Private notifications to me: contact messages, guestbook entries, resume downloads (no visitor details)"] as const] : []),
  ["Google Firestore", "Guestbook and anonymous visit totals"],
  ["Groq", "Chatbot replies"],
  ["OpenStreetMap", "Map tiles"],
  ["jsDelivr & Google", "Gesture Lab software and hand model"],
  ["GitHub contributions API", "Dashboard heatmap"],
  ["Google or Microsoft", "Voice commands (your browser's speech recognition)"],
  ["WakaTime, Codolio, ListenBrainz, Open-Meteo", "Asked by my server only"],
  ...(umami.enabled ? [["Umami", "Anonymous page view statistics"] as const] : []),
] as const;

export default function Privacy() {
  return (
    <div className="pv">
      <JsonLd data={graph(routePageNode("privacy"))} />
      <PageHeader eyebrow="Privacy" title="What this site *collects.*" intro="Plain answers, no legalese. If something isn't listed here, the site doesn't do it." />

      {/* The short version */}
      <section className="reveal pv-promise" aria-label="The short version">
        <p className="pv-kicker">The short version</p>
        <ul>
          <li><b>0</b><span>tracking cookies</span></li>
          <li><b>0</b><span>IP addresses stored</span></li>
          <li><b>0</b><span>{umami.enabled ? "ads or ad trackers" : "ads or analytics companies"}</span></li>
        </ul>
        <p className="pv-updated">Last updated {UPDATED}</p>
      </section>

      {/* Feature by feature */}
      <section aria-label="Feature by feature" className="pv-section">
        <h2 className="pv-h2">Feature by feature</h2>
        <div className="pv-grid">
          {ITEMS.map(({ icon: Icon, title, tags, what, where, kept }) => (
            <article key={title} className="reveal pv-card">
              <header className="pv-card-head">
                <span className="pv-icon" aria-hidden><Icon size={18} strokeWidth={2} /></span>
                <h3>{title}</h3>
              </header>
              <ul className="pv-tags" aria-label="Summary">
                {tags.map((t) => <li key={t} className={`pv-tag pv-tag-${t}`}>{TAGS[t]}</li>)}
              </ul>
              <dl className="pv-facts">
                <div><dt>What</dt><dd>{what}</dd></div>
                <div><dt>Where</dt><dd>{where}</dd></div>
                <div><dt>Kept</dt><dd>{kept}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Browser storage + services */}
      <section className="pv-section pv-two">
        <div className="reveal pv-panel">
          <h2 className="pv-h2">Kept in your browser</h2>
          <p className="pv-note">Small settings in local and session storage. No cookies. Clear your browser data to remove them.</p>
          <ul className="pv-keys">
            {STORAGE.map(([k, v]) => <li key={k}><code>{k}</code><span>{v}</span></li>)}
          </ul>
        </div>
        <div className="reveal pv-panel">
          <h2 className="pv-h2">Outside services</h2>
          <p className="pv-note">The only companies involved, and why.</p>
          <ul className="pv-keys">
            {SERVICES.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
          </ul>
        </div>
      </section>

      {/* Removal */}
      <section className="reveal pv-cta">
        <div>
          <h2>Want something removed?</h2>
          <p>A guestbook entry, a message, anything. Ask and it&apos;s gone.</p>
        </div>
        <Link href="/contact" className="pv-cta-btn">Contact me <ArrowRight size={16} aria-hidden /></Link>
      </section>
    </div>
  );
}
