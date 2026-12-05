import { Sk, SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** About: intro beside the profile card (stacked below large screens), then the timeline. */
export default function Loading() {
  return (
    <SkScreen label="Loading about">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <SkHeader />
        <Sk className="mx-auto aspect-[3/4] w-full max-w-sm rounded-3xl" />
      </div>
      <div className="mt-16 space-y-6">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} aria-hidden className="flex gap-4 sm:gap-6">
            <Sk className="h-6 w-14 shrink-0" />
            <div className="flex-1">
              <Sk className="h-5 w-1/2" />
              <SkText lines={2} className="mt-3" />
            </div>
          </div>
        ))}
      </div>
    </SkScreen>
  );
}
