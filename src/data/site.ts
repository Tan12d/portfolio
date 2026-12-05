export const site = {
  name: "Tanmoy Das",
  role: "Full stack developer and creative coder",
  location: "Jamshedpur, India",
  // Canonical origin. Set NEXT_PUBLIC_SITE_URL on the host; production builds fall back to the live domain
  // so canonicals, the sitemap and JSON-LD never point at localhost.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NODE_ENV === "production" ? "https://tanmoydas.runs-on.dev" : "http://localhost:3000"),
  description: "Tanmoy Das is a full stack developer and creative coder in Jamshedpur, building fast web apps with TypeScript, React and Next.js.",
  github: "Tan12d",
  // Shown on the About profile card. Swap for your own photo (e.g. /me.jpg in /public).
  avatar: "https://github.com/Tan12d.png",
};

// About page timeline, newest first. Facts come from public/resume.pdf; keep the two in sync.
// Social profiles, shown as the clay icon row (SocialClay) in the footer and on the contact page.
export const socials = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/tanmoydas.dev/" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@TanmoyDas-z7e" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=100094377555124" },
  { id: "x", label: "X", href: "https://x.com/TanmoyDas478401" },
  { id: "github", label: "GitHub", href: "https://github.com/Tan12d" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/tanmoy-das-tan12d" },
] as const;

export const journey = [
  { year: "2026", title: "Launched this portfolio", body: "A lean Next.js site with a chatbot, live coding stats, a guestbook and a spinning ASCII torus." },
  { year: "2025", title: "Programmer Analyst at Techrays Labs", body: "Since July 2025: building production web apps for business clients with React, Next.js, Laravel, Vue.js and Express.js. Integrated and tested 25+ REST APIs for GST validation, invoice generation and payment workflows, and built dashboards and onboarding flows in weekly sprints with backend, design and QA." },
  { year: "2025", title: "Programmer Analyst Intern at Techrays Labs", body: "February to June 2025: integrated REST APIs across Vue.js and Nuxt.js projects, contributed to apps built on Node.js, Express.js and MongoDB, and took part in code reviews on GitHub." },
  { year: "2024", title: "B.Tech in Computer Science, ITER (S'O'A University)", body: "Graduated in June 2024 from ITER College, Bhubaneswar, after four years of computer science (2020 to 2024), with a CGPA of 9.56.", branch: "college" as const },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/games", label: "Games" },
  { href: "/gestures", label: "Gestures" },
  { href: "/ar", label: "AR" },
  { href: "/photos", label: "Photos" },
  { href: "/manifest", label: "Manifest" },
  { href: "/terminal", label: "Terminal" },
  { href: "/guestbook", label: "Guestbook" },
  { href: "/quotes", label: "Quotes" },
  { href: "/contact", label: "Contact" },
];

export const tech = ["TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "Firebase", "PostgreSQL", "Git"];

/**
 * A project. Only `title`, `desc`, `tags` and `href` are required. The optional fields feed the
 * Projects page, JSON-LD and /llms-full.txt when filled in (they are skipped while empty).
 */
export type Project = {
  title: string;
  desc: string;
  tags: string[];
  href: string;
  /** Source repository URL (github.com/owner/repo) - marks the project as SoftwareSourceCode. */
  repo?: string;
  /** Screenshot of the repo page in public/projects/, shown when hovering the Source button. */
  repoImage?: string;
  /** Live URL, if different from href. */
  live?: string;
  /** Year shipped, e.g. "2026". */
  year?: string;
  /** Your role, e.g. "Solo: design, build and deploy". */
  role?: string;
  /** The hardest problem and how you solved it, in a sentence or two. */
  challenge?: string;
  /** Screenshot in public/projects/, shown on the card. Width/height are the file's pixel size. */
  image?: { src: string; alt: string; width: number; height: number };
};

// Projects, from public/resume.pdf (keep the two in sync). Entries containing a {{placeholder}}
// are never published in structured data, the sitemap or /llms.txt.
export const projects: Project[] = [
  { title: "Portfolio", desc: "This site. A lean Next.js app with a chatbot, live coding stats and a guestbook, shipping very little JavaScript.", tags: ["Next.js", "Tailwind CSS"],
    href: "https://tanmoydas.runs-on.dev",
    repo: "https://github.com/Tan12d/portfolio",
    repoImage: "/projects/repo-portfolio.webp",
    image: {
      src: "/projects/portfolio.webp",
      alt: "Portfolio homepage: the headline “I build fast, focused web apps from first idea to production” beside a terminal spinning an ASCII donut",
      width: 1440,
      height: 900,
    },
  },
  {
    title: "GST Invoicing & Billing App",
    desc: "A production billing app built at Techrays Labs. Laravel services run the billing workflows and calculate GST automatically, behind a React and Next.js frontend with 20+ features wired to REST APIs.",
    tags: ["React", "Next.js", "Laravel", "MySQL"],
    href: "https://go.paisapravaah.com/en/login",
    role: "Backend services in Laravel and the React / Next.js frontend, at Techrays Labs",
    challenge: "Keeping complex billing fast: optimized the MySQL queries and added caching to cut response times.",
    image: {
      src: "/projects/gst-billing.webp",
      alt: "Paisapravaah sign-in screen: a mobile number field with a Send OTP button beside a photo of two people working on invoices",
      width: 1888,
      height: 907,
    },
  },
  {
    title: "Janitorial Service Management Platform",
    desc: "Facility managers across multiple US locations use it to create, assign and track work orders and inspections in real time, with a mobile friendly view for field workers.",
    tags: ["React", "PHP", "PostgreSQL", "jQuery"],
    href: "",
    role: "Built 15+ REST APIs in PHP and PostgreSQL, and the React dashboards",
    challenge: "Scheduling inspections and assigning tasks across many locations, with live status updates and location filters.",
    image: {
      src: "/projects/janitorial-platform.webp",
      alt: "Janitorial platform overview: a dashboard with open and completed work orders, a work order chart and a list of US office locations, beside a phone showing a field worker task list",
      width: 1672,
      height: 941,
    },
  },
  {
    title: "Heart Disease Prediction",
    desc: "A Streamlit app that predicts heart disease from a patient's clinical readings with a scikit-learn model trained on 1,025 patient records, alongside interactive Tableau and Streamlit dashboards that filter the data by age, sex and diagnosis.",
    tags: ["Python", "scikit-learn", "Streamlit", "Tableau"],
    href: "https://heartdiseasepredictionusingmachinelearning-3pp6uamqpardfku4zfk.streamlit.app/",
    repo: "https://github.com/Tan12d/Heart_Disease_Prediction_using_Machine_Learning",
    repoImage: "/projects/repo-heart-disease.webp",
    year: "2024",
    image: {
      src: "/projects/heart-disease-dashboard.webp",
      alt: "Heart Disease Dashboard in Streamlit: totals of 1,025 patients, 312 male and 713 female, above a table of patient readings, with sidebar filters for age, sex and diagnosis",
      width: 1919,
      height: 910,
    },
  },
];

export const steps = [
  { n: "01", title: "Understand the problem", body: "We agree on who it is for, what success looks like and what can wait." },
  { n: "02", title: "Build in small slices", body: "You get a working preview early and see progress every few days, not at the end." },
  { n: "03", title: "Ship and measure", body: "It goes live fast, stays fast, and we check real usage before adding more." },
];

export const quotes = [
  ["Premature optimization is the root of all evil.", "Donald Knuth"],
  ["Simplicity is prerequisite for reliability.", "Edsger W. Dijkstra"],
  ["Make it work, make it right, make it fast.", "Kent Beck"],
  ["Programs must be written for people to read.", "Harold Abelson"],
  ["First, solve the problem. Then, write the code.", "John Johnson"],
  ["Talk is cheap. Show me the code.", "Linus Torvalds"],
  ["Code is like humor. When you have to explain it, it's bad.", "Cory House"],
] as const;

// Animated testimonials (Aceternity) on the home page. Add real quotes from real people;
// the section stays hidden while this list is empty. src = a photo URL or a file in /public.
export const testimonials: { quote: string; name: string; designation: string; src: string }[] = [
  // { quote: "...", name: "Full Name", designation: "Role, Company", src: "/people/name.jpg" },
];

// YouTube embed (Arise UI) on the About page. Paste a video ID (the part after "v=") to show it.
export const video = { youtubeId: "", title: "" };
