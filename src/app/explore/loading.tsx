import { Sk, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

// Same order and spans as the real tiles, so the grid packs into the same shape.
const SPANS = [
  "sm:col-span-2 sm:row-span-2", "sm:row-span-2", "", "", "sm:col-span-2", "sm:col-span-2 sm:row-span-2",
  "", "", "", "sm:col-span-2", "", "sm:col-span-2", "sm:col-span-2", "", "", "sm:col-span-2",
];

/** Explore: the bento grid with the real row height (1 / 2 / 4 columns). */
export default function Loading() {
  return (
    <SkScreen label="Loading pages">
      <SkHeader />
      <div className="bento-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SPANS.map((span, i) => <Sk key={i} className={`h-full min-h-[220px] rounded-3xl ${span}`} />)}
      </div>
    </SkScreen>
  );
}
