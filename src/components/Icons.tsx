// A few Phosphor style icons drawn inline so no icon package ships to the browser.
type P = { className?: string };
const base = { width: 18, height: 18, viewBox: "0 0 256 256", fill: "none", stroke: "currentColor", strokeWidth: 16, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const Sun = ({ className }: P) => (
  <svg {...base} className={className}><circle cx="128" cy="128" r="56" /><path d="M128 16v16M128 224v16M48.8 48.8l11.3 11.3M195.9 195.9l11.3 11.3M16 128h16M224 128h16M48.8 207.2l11.3-11.3M195.9 60.1l11.3-11.3" /></svg>
);
export const Moon = ({ className }: P) => (
  <svg {...base} className={className}><path d="M108.1 28.1A100 100 0 1 0 227.9 147.9 76 76 0 0 1 108.1 28.1Z" /></svg>
);
export const Command = ({ className }: P) => (
  <svg {...base} className={className}><path d="M96 96h64v64H96zM96 96V64a32 32 0 1 0-32 32h32M160 96V64a32 32 0 1 1 32 32h-32M96 160v32a32 32 0 1 1-32-32h32M160 160v32a32 32 0 1 0 32-32h-32" /></svg>
);
export const ArrowRight = ({ className }: P) => (
  <svg {...base} className={className}><path d="M40 128h176M144 56l72 72-72 72" /></svg>
);
export const ArrowUpRight = ({ className }: P) => (
  <svg {...base} className={className}><path d="M64 192 192 64M88 64h104v104" /></svg>
);
export const Chat = ({ className }: P) => (
  <svg {...base} className={className}><path d="M79.9 207.3A96 96 0 1 0 48.7 176l-8.4 31.4a8 8 0 0 0 9.8 9.8Z" /></svg>
);
export const X = ({ className }: P) => (
  <svg {...base} className={className}><path d="M200 56 56 200M200 200 56 56" /></svg>
);
