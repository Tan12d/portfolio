import { Sk, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

/** Coding profiles: header, profile link cards, then image grids. */
export default function Loading() {
  return (
    <SkScreen label="Loading coding profiles">
      <SkHeader />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <Sk key={i} className="h-[76px] w-full rounded-2xl" />)}
      </div>
      <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => <Sk key={i} className="aspect-[3/5] w-full rounded-2xl" />)}
      </div>
    </SkScreen>
  );
}
