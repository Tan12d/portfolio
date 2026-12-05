import { SolarSystem, type OrbitConfig } from "@/components/ui/solar-system";

/** Vengeance UI solar system showing the site's own tech stack as orbiting planets. */
const I = "w-5 h-5";
export const icons = {
  typescript: (
    <svg viewBox="0 0 24 24" className={I}><rect width="24" height="24" rx="3" fill="#3178C6" /><text x="12.5" y="18" fontSize="11" fontWeight="700" fontFamily="Arial, sans-serif" fill="#fff" textAnchor="middle">TS</text></svg>
  ),
  react: (
    <svg viewBox="-11.5 -10.23 23 20.46" className={I} fill="none">
      <circle r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1"><ellipse rx="11" ry="4.2" /><ellipse rx="11" ry="4.2" transform="rotate(60)" /><ellipse rx="11" ry="4.2" transform="rotate(120)" /></g>
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 180 180" className={I}><circle cx="90" cy="90" r="88" fill="#000" stroke="#fff" strokeWidth="4" /><path d="M149.5 157.5 69.1 54H54v72h14.4V69.4l67.2 87.1a89 89 0 0 0 13.9-1zM111.6 54H126v72h-14.4z" fill="#fff" /></svg>
  ),
  node: (
    <svg viewBox="0 0 24 24" className={I}><path d="M12 1.6 21 6.8v10.4L12 22.4 3 17.2V6.8z" fill="#5FA04E" /><text x="12" y="15.5" fontSize="7" fontWeight="700" fontFamily="Arial, sans-serif" fill="#fff" textAnchor="middle">JS</text></svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className={I}><path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z" fill="#38BDF8" /></svg>
  ),
  firebase: (
    <svg viewBox="0 0 24 24" className={I}><path d="M4 18.5 6.6 2.8a.5.5 0 0 1 .9-.1l2.7 5z" fill="#FFA000" /><path d="m13.6 9.3-2.4-4.6a.5.5 0 0 0-.9 0L4 18.5z" fill="#F57F17" /><path d="M20 18.5 18 6.3a.5.5 0 0 0-.8-.3L4 18.5l7.3 4.1a1.5 1.5 0 0 0 1.4 0z" fill="#FFCA28" /></svg>
  ),
  postgres: (
    <svg viewBox="0 0 24 24" className={I}><ellipse cx="12" cy="6" rx="8" ry="3" fill="#336791" /><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6c0 1.7-3.6 3-8 3S4 7.7 4 6z" fill="#336791" opacity=".85" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" stroke="#fff" strokeWidth="1" fill="none" opacity=".6" /></svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" className={I}><path d="M23.5 10.9 13.1.5a1.5 1.5 0 0 0-2.2 0L8.7 2.7l2.7 2.7a1.8 1.8 0 0 1 2.3 2.3l2.6 2.6a1.8 1.8 0 1 1-1.1 1v-2.4l-2.4-2.4v6.4a1.8 1.8 0 1 1-1.5-.1V8.4a1.8 1.8 0 0 1-1-2.4L7.6 3.3.5 10.9a1.5 1.5 0 0 0 0 2.2l10.4 10.4a1.5 1.5 0 0 0 2.2 0l10.4-10.4a1.5 1.5 0 0 0 0-2.2z" fill="#F05032" /></svg>
  ),
};

const orbits: OrbitConfig[] = [
  {
    id: "inner", name: "Core", radiusClass: "var(--radius-inner)", radiusPx: 175, speed: 22,
    items: [
      { id: "typescript", label: "TypeScript", color: "#3178C6", svg: icons.typescript },
      { id: "react", label: "React", color: "#61DAFB", svg: icons.react },
      { id: "nextjs", label: "Next.js", color: "#a3a3a3", svg: icons.nextjs },
    ],
  },
  {
    id: "mid", name: "Platform", radiusClass: "var(--radius-mid)", radiusPx: 285, speed: 34,
    items: [
      { id: "node", label: "Node.js", color: "#5FA04E", svg: icons.node },
      { id: "tailwind", label: "Tailwind CSS", color: "#38BDF8", svg: icons.tailwind },
      { id: "firebase", label: "Firebase", color: "#FFCA28", svg: icons.firebase },
    ],
  },
  {
    id: "outer", name: "Data and tools", radiusClass: "var(--radius-outer)", radiusPx: 395, speed: 48,
    items: [
      { id: "postgres", label: "PostgreSQL", color: "#336791", svg: icons.postgres },
      { id: "git", label: "Git", color: "#F05032", svg: icons.git },
    ],
  },
];

export default function TechOrbit() {
  return (
    <SolarSystem
      orbits={orbits}
      centerLogo={<span className="title-2 font-semibold">TD</span>}
      centerLogoAlt="Tanmoy Das"
      className="mx-auto"
    />
  );
}
