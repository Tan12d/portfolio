/**
 * Route registry and SEO defaults. Every public page has one entry here; page metadata
 * (lib/seo/metadata.ts), the sitemap, /llms.txt and /llms-full.txt all read it, so a title or
 * description is written once.
 *
 * Adding a page: add an entry, then `export const metadata = pageMetadata("key")` in its page or
 * layout. Set `index: false` to keep a page out of search (noindex + left out of the sitemap).
 */
import { person } from "@/config/person";

export type ChangeFrequency = "weekly" | "monthly" | "yearly";
/** How the page is grouped in llms.txt. `core` pages are listed first. */
export type RouteGroup = "core" | "writing" | "play" | "info";

export type RouteSeo = {
  path: string;
  /** Short title; the layout template adds " · Tanmoy Das". */
  title: string;
  /** Unique, factual, roughly 120-160 characters. */
  description: string;
  group: RouteGroup;
  priority: number;
  changeFrequency: ChangeFrequency;
  /** false = noindex,nofollow and left out of the sitemap and llms files. Default true. */
  index?: boolean;
  /** Use the title as-is (no template). Only the home page needs it. */
  absoluteTitle?: boolean;
};

export const routes = {
  home: {
    path: "/",
    title: `${person.name} · Full stack developer in Jamshedpur, India`,
    absoluteTitle: true,
    description: person.shortBio,
    group: "core",
    priority: 1,
    changeFrequency: "weekly",
  },
  about: {
    path: "/about",
    title: "About",
    description: `About ${person.name}, a full stack developer and creative coder in Jamshedpur, India: background, core stack, journey, and quick answers to common questions.`,
    group: "core",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  projects: {
    path: "/projects",
    title: "Projects",
    description: `Projects built and shipped by ${person.name}, with the stack behind each one: web apps and experiments in TypeScript, React, Next.js and Node.js.`,
    group: "core",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  developer: {
    path: "/developer",
    title: "Coding profiles",
    description: `${person.name}'s problem solving profiles on LeetCode, GeeksforGeeks, CodeChef and HackerRank, with badges, profile cards and GitHub yearly recaps.`,
    group: "core",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  uses: {
    path: "/uses",
    title: "Uses",
    description: `The laptop, accessories and desk setup ${person.name} works with every day: a Dell Inspiron, keyboard, mouse, pen tablet, monitor light and more.`,
    group: "core",
    priority: 0.5,
    changeFrequency: "yearly",
  },
  blog: {
    path: "/blog",
    title: "Blog",
    description: `Notes on building for the web by ${person.name}: lean Next.js sites, web performance and lessons from shipping small, fast interfaces.`,
    group: "writing",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description: `Contact ${person.name}, a full stack developer in Jamshedpur, India. Send a message about a project, a role or a question, and get a reply by email.`,
    group: "core",
    priority: 0.8,
    changeFrequency: "yearly",
  },
  dashboard: {
    path: "/dashboard",
    title: "Dashboard",
    description: `Live coding stats for ${person.name}: GitHub contributions, WakaTime languages, problems solved across LeetCode and more via Codolio, and site visits.`,
    group: "info",
    priority: 0.5,
    changeFrequency: "weekly",
  },
  gallery: {
    path: "/gallery",
    title: "Gallery",
    description: `Twelve pieces of generative art by ${person.name}, each drawn by a short Python program: flow fields, Voronoi cells, Truchet tiles and more.`,
    group: "play",
    priority: 0.5,
    changeFrequency: "monthly",
  },
  guestbook: {
    path: "/guestbook",
    title: "Guestbook",
    description: `Sign the guestbook on ${person.name}'s portfolio: leave your name and a short public message, and read the notes other visitors left.`,
    group: "play",
    priority: 0.4,
    changeFrequency: "weekly",
  },
  games: {
    path: "/games",
    title: "Games",
    description: "Small games that run right in the browser: Rock Paper Scissors with sound, a typing speed test and an interactive pixel trail.",
    group: "play",
    priority: 0.4,
    changeFrequency: "monthly",
  },
  gestures: {
    path: "/gestures",
    title: "Gesture Lab",
    description: "Move, rotate and resize 3D objects with your hands, tracked live through your webcam. Hand tracking runs entirely in your browser.",
    group: "play",
    priority: 0.4,
    changeFrequency: "monthly",
  },
  ar: {
    path: "/ar",
    title: "AR View",
    description: "A 3D model you can spin in the browser and place in your own room with your phone's camera: augmented reality on Android and iPhone, no app needed.",
    group: "play",
    priority: 0.4,
    changeFrequency: "monthly",
  },
  manifest: {
    path: "/manifest",
    title: "Manifest",
    description: "What I'm manifesting: technologies to learn, tools to own and life goals, written like a package manifest and ticked off as they come true.",
    group: "info",
    priority: 0.3,
    changeFrequency: "monthly",
  },
  photos: {
    path: "/photos",
    title: "Photos",
    description: "A small photo album of life outside code, flipped through like a real book.",
    group: "info",
    priority: 0.3,
    changeFrequency: "monthly",
  },
  terminal: {
    path: "/terminal",
    title: "Terminal",
    description: `A command-line version of ${person.name}'s portfolio: type help, about, skills or projects, or goto a page, right in the browser.`,
    group: "play",
    priority: 0.4,
    changeFrequency: "monthly",
  },
  quotes: {
    path: "/quotes",
    title: "Quotes",
    description: "Programming quotes worth keeping, from Donald Knuth, Edsger W. Dijkstra, Kent Beck, Linus Torvalds and others, collected on one page.",
    group: "play",
    priority: 0.3,
    changeFrequency: "monthly",
  },
  explore: {
    path: "/explore",
    title: "Explore",
    description: `Every page of ${person.name}'s portfolio in one bento grid: work, writing, generative art, games, live stats and experiments.`,
    group: "info",
    priority: 0.3,
    changeFrequency: "monthly",
  },
  graph: {
    path: "/graph",
    title: "Site Graph",
    description: "Every page on this site mapped as a clickable, force-directed constellation. Hover a node to see what it links to, click to open it.",
    group: "info",
    priority: 0.3,
    changeFrequency: "monthly",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy",
    description: `What ${person.name}'s portfolio collects and why: no tracking cookies, no stored IP addresses, and a plain list of every feature and outside service.`,
    group: "info",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  terms: {
    path: "/terms",
    title: "Terms",
    description: `House rules for ${person.name}'s portfolio: what is public in the guestbook, how the contact form and AI chatbot work, and who owns the content.`,
    group: "info",
    priority: 0.2,
    changeFrequency: "yearly",
  },
} satisfies Record<string, RouteSeo>;

export type RouteKey = keyof typeof routes;

/** Label above the title in a route's social image. */
const KICKERS: Record<RouteGroup, string> = { core: "Portfolio", writing: "Writing", play: "Experiments", info: "Site" };
export const routeKicker = (r: RouteSeo) => (r.absoluteTitle ? person.jobTitle : KICKERS[r.group]);

/** Routes that may be indexed, in registry order. */
export const indexableRoutes = (Object.entries(routes) as [RouteKey, RouteSeo][]).filter(([, r]) => r.index !== false);

export const seo = {
  locale: "en_IN",
  language: "en",
  /** Social preview image size (Open Graph standard). */
  ogSize: { width: 1200, height: 630 },
  /** Paths kept out of every crawler (robots.txt). */
  disallow: ["/api/"],
  /**
   * Search and AI crawlers named explicitly in robots.txt. All are allowed: the site is public and
   * the owner wants it discoverable. Being allowed does not guarantee indexing or citations.
   * To opt out of AI *training* only, set `allow: false` on GPTBot, Google-Extended, CCBot and
   * Applebot-Extended; the search and user-triggered agents can stay allowed.
   */
  crawlers: [
    { agent: "Googlebot", purpose: "Google Search", allow: true },
    { agent: "Bingbot", purpose: "Bing and Copilot search", allow: true },
    { agent: "DuckDuckBot", purpose: "DuckDuckGo search", allow: true },
    { agent: "Applebot", purpose: "Apple Spotlight and Siri search", allow: true },
    { agent: "OAI-SearchBot", purpose: "ChatGPT search results", allow: true },
    { agent: "ChatGPT-User", purpose: "ChatGPT fetching a page a user asked about", allow: true },
    { agent: "GPTBot", purpose: "OpenAI model training", allow: true },
    { agent: "Claude-SearchBot", purpose: "Claude search results", allow: true },
    { agent: "Claude-User", purpose: "Claude fetching a page a user asked about", allow: true },
    { agent: "ClaudeBot", purpose: "Anthropic model training", allow: true },
    { agent: "PerplexityBot", purpose: "Perplexity search results", allow: true },
    { agent: "Perplexity-User", purpose: "Perplexity fetching a page a user asked about", allow: true },
    { agent: "Google-Extended", purpose: "Gemini training and grounding", allow: true },
    { agent: "Applebot-Extended", purpose: "Apple Intelligence training", allow: true },
    { agent: "CCBot", purpose: "Common Crawl open dataset", allow: true },
  ],
} as const;
