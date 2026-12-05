import { Sk, SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** Quotes: a featured quote, then quote cards (1 / 2 columns). */
export default function Loading() {
  return (
    <SkScreen label="Loading quotes">
      <SkHeader />
      <Sk className="mb-6 h-40 w-full rounded-3xl" />
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} aria-hidden className="card space-y-3 p-6">
            <SkText lines={2} />
            <Sk className="h-3 w-24" />
          </div>
        ))}
      </div>
    </SkScreen>
  );
}
