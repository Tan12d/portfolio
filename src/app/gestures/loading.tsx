import { Sk, SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** Gesture Lab: the stage beside the gesture legend (legend drops below on smaller screens). */
export default function Loading() {
  return (
    <SkScreen label="Loading Gesture Lab">
      <SkHeader />
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <Sk className="h-[68vh] min-h-[420px] w-full rounded-3xl" />
        <div aria-hidden className="card space-y-5 p-6">
          <Sk className="h-5 w-1/3" />
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-3">
              <Sk className="size-7 shrink-0 rounded-lg" />
              <div className="flex-1">
                <Sk className="h-3.5 w-1/2" />
                <SkText lines={2} className="mt-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkScreen>
  );
}
