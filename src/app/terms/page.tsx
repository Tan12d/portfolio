import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { person } from "@/config/person";
import { pageMetadata } from "@/lib/seo/metadata";
import { graph, routePageNode } from "@/lib/seo/structured-data";

export const metadata: Metadata = pageMetadata("terms");

const UPDATED = "22 November 2026";

const SECTIONS: { title: string; points: string[] }[] = [
  {
    title: "Guestbook",
    points: [
      "Everything you post is public: your chosen name, your message and the date.",
      "Be kind. No spam, ads, links to dodgy sites, hate or harassment.",
      "Don't post anyone's personal details, including your own email or phone number.",
      "I may remove any entry, at any time, without notice. Ask and I'll remove yours.",
    ],
  },
  {
    title: "Contact form",
    points: [
      "Messages come straight to my inbox so I can reply. They are not published.",
      "Please don't send passwords, payment details or other secrets.",
      "Sending many messages in a short time is blocked automatically.",
    ],
  },
  {
    title: "Chatbot",
    points: [
      "Replies are written by an AI model and can be wrong. Check anything important with me directly.",
      "Nothing the chatbot says is an offer, a quote or a promise.",
    ],
  },
  {
    title: "Content on this site",
    points: [
      "The site's source code is open under the MIT license.",
      `Writing, photos, artwork and the mascot are © ${person.name}, all rights reserved.`,
      "You're welcome to link to any page and quote short parts with credit.",
      "Links to other sites are there for convenience; I don't control them.",
    ],
  },
  {
    title: "Changes",
    points: ["These terms may change. The date at the top always shows the latest version."],
  },
];

export default function Terms() {
  return (
    <div className="pv">
      <JsonLd data={graph(routePageNode("terms"))} />
      <PageHeader eyebrow="Terms" title="House *rules.*" intro="A few plain rules for the guestbook, the contact form and the chatbot." />
      <p className="pv-note">Last updated {UPDATED}. How your data is handled is on the <Link href="/privacy" className="underline">privacy page</Link>.</p>

      {SECTIONS.map(({ title, points }) => (
        <section key={title} className="reveal pv-section pv-panel">
          <h2 className="pv-h2">{title}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[color:var(--muted)]">
            {points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      ))}

      <section className="reveal pv-cta">
        <div>
          <h2>Questions?</h2>
          <p>Or want something removed? Just ask.</p>
        </div>
        <Link href="/contact" className="pv-cta-btn">Contact me <ArrowRight size={16} aria-hidden /></Link>
      </section>
    </div>
  );
}
