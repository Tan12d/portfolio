/** Renders "*word*" in a title as an <em>, which headings style as the Instrument Serif accent. */
export function withAccents(text: string, className?: string): React.ReactNode[] {
  return text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? <em key={i} className={className}>{part.slice(1, -1)}</em> : part,
  );
}

/** `heading` replaces the styled title inside the h1 (e.g. an animated title); `title` stays as its plain text. */
export default function PageHeader({ eyebrow, title, intro, heading }: { eyebrow: string; title: string; intro?: string; heading?: React.ReactNode }) {
  return (
    <header className="reveal mb-12 max-w-[680px]">
      <p className="caption-3 uppercase tracking-widest text-muted">{eyebrow}</p>
      {heading ? <h1 className="heading-3 mt-3 md:heading-2">{heading}</h1> : <h1 className="hero-text heading-3 mt-3 md:heading-2">{withAccents(title)}</h1>}
      {intro && <p className="body-3 mt-4 text-muted">{intro}</p>}
    </header>
  );
}
