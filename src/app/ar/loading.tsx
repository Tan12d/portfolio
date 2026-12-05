import { Sk, SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** AR page: the model stage beside the how-to card (card drops below on smaller screens). */
export default function Loading() {
  return (
    <SkScreen label="Loading AR">
      <SkHeader />
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Sk className="h-[min(70svh,560px)] w-full rounded-3xl" />
        <div aria-hidden className="card space-y-4 p-6">
          <Sk className="h-5 w-1/2" />
          <SkText lines={3} />
          <Sk className="size-44 rounded-lg" />
        </div>
      </div>
    </SkScreen>
  );
}
