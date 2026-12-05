/**
 * The one source of truth for who this site is about. Metadata, JSON-LD (Person / ProfilePage),
 * the About page facts and FAQ, /llms.txt and /llms-full.txt all read from here, so the name,
 * role and links stay identical everywhere.
 *
 * Rules: only facts that are true and already public. Leave a field out rather than guess.
 * Core values (name, role, location, socials, stack) come from src/data/site.ts.
 */
import { site, socials, tech } from "@/data/site";
import { codingProfiles } from "@/data/developer";

export type Faq = { q: string; a: string };

export const person = {
  name: site.name,
  givenName: "Tanmoy",
  familyName: "Das",
  /** Short professional title. */
  jobTitle: "Full stack developer",
  /** Longer role line used in copy. */
  role: site.role,
  location: {
    city: "Jamshedpur",
    region: "Jharkhand",
    country: "India",
    countryCode: "IN",
    label: site.location,
  },
  /** One or two sentences: meta descriptions, Person.description and the llms.txt summary. */
  shortBio: site.description,
  /** A fuller paragraph built only from statements already on the site. */
  longBio: [
    `${site.name} is a full stack developer and creative coder based in Jamshedpur, India.`,
    "He builds fast, accessible web apps with TypeScript, React and Next.js, and enjoys turning ideas into small interactive experiences.",
    "He cares about the details people feel in an interface: speed, clarity and small moments of delight.",
    "On the side he makes generative art with short Python programs, and he works remotely with people across time zones.",
  ].join(" "),
  /** Profile photo (absolute or site-relative). */
  image: site.avatar,
  github: `https://github.com/${site.github}`,
  linkedin: socials.find((s) => s.id === "linkedin")?.href,
  /** X handle for twitter:creator. */
  xHandle: "@" + (socials.find((s) => s.id === "x")?.href.split("/").pop() ?? ""),
  /** Profiles that verifiably belong to this person (JSON-LD `sameAs`). */
  sameAs: [...socials.map((s) => s.href), ...codingProfiles.map((p) => p.href), "https://codolio.com/profile/Tan12d", "https://www.npmjs.com/~tan12d", "https://gravatar.com/tanmoy234am"],
  socials,
  /** Core stack, as listed on the About page. */
  skills: [...tech],
  /** Topics the site itself shows evidence of (pages, posts, experiments). */
  interests: ["Web performance", "Accessibility", "Interactive UI", "Creative coding", "Generative art"],
};

/** Schema.org `knowsAbout`: the stack plus the interests above. */
export const knowsAbout = [...person.skills, ...person.interests];

/**
 * Question-and-answer copy for the About page (AEO). Each answer opens with a direct, self-contained
 * sentence, then adds detail. Shown as visible HTML; not marked up as FAQPage, because Google only
 * shows FAQ rich results for well-known government and health sites.
 */
export const faq: Faq[] = [
  {
    q: "Who is Tanmoy Das?",
    a: `${person.name} is a ${person.role.toLowerCase()} based in ${person.location.label}. He builds fast, accessible web apps with TypeScript, React and Next.js, and makes generative art and small interactive experiments on the side.`,
  },
  {
    q: "What technologies does Tanmoy Das work with?",
    a: `His core stack is ${person.skills.slice(0, -1).join(", ")} and ${person.skills.at(-1)}. This site itself is built with Next.js, React, TypeScript and Tailwind CSS.`,
  },
  {
    q: "Where is Tanmoy Das based?",
    a: `He is based in ${person.location.city}, ${person.location.region}, ${person.location.country}, and works remotely with people across time zones.`,
  },
  {
    q: "What can I find on this site besides projects?",
    a: "A blog about building for the web, a gallery of generative art drawn by code, a live dashboard of coding activity, small browser games, a webcam gesture lab, a command-line version of the site and a guestbook.",
  },
  {
    q: "How can I get in touch with Tanmoy Das?",
    a: "Use the form on the contact page; messages go straight to his inbox and he replies by email. He is also on GitHub and LinkedIn.",
  },
];
