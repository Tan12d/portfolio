import { Sk, SkCard, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

/** Dashboard: stat tiles (2 / 4 columns), the contribution calendar, then two panels. */
export default function Loading() {
  return (
    <SkScreen label="Loading dashboard">
      <SkHeader />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} aria-hidden className="card space-y-3 p-5">
            <Sk className="h-3 w-1/2" />
            <Sk className="h-8 w-2/3" />
          </div>
        ))}
      </div>
      <Sk className="mt-6 h-40 w-full rounded-3xl sm:h-48" />
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <SkCard lines={4} />
        <SkCard lines={4} />
      </div>
    </SkScreen>
  );
}
