import { Sk, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

const SHAPES = ["aspect-[4/5]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]", "aspect-square", "aspect-[4/5]"];

/** Gallery: header, a wide hero piece, then a masonry grid of artworks (1 / 2 / 3 columns). */
export default function Loading() {
  return (
    <SkScreen label="Loading gallery">
      <SkHeader />
      <Sk className="mb-8 aspect-[16/9] w-full rounded-3xl sm:aspect-[21/9]" />
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {SHAPES.map((shape, i) => <Sk key={i} className={`mb-6 w-full break-inside-avoid rounded-2xl ${shape}`} />)}
      </div>
    </SkScreen>
  );
}
