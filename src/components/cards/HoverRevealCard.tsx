import Link from "next/link";

/**
 * Aceternity "background overlays" card (from the free cards collection): the background swaps to a
 * second image on hover. The demo used a remote GIF; here both images are props.
 */
export default function HoverRevealCard({
  href,
  image,
  hoverImage,
  title,
  description,
}: {
  href: string;
  image: string;
  hoverImage: string;
  title: string;
  description: string;
}) {
  return (
    <Link href={href} className="group relative block h-96 w-full overflow-hidden rounded-2xl border border-line shadow-xl">
      <div className="absolute inset-0 bg-cover bg-center transition-opacity duration-500" style={{ backgroundImage: `url(${image})` }} />
      <div className="absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ backgroundImage: `url(${hoverImage})` }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h2 className="heading-5 text-white">{title}</h2>
        <p className="body-6 mt-2 text-white/90">{description}</p>
      </div>
    </Link>
  );
}
