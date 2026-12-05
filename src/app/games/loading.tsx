import { Sk, SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** Games: the two game panels (stacked on phones), then the pixel playground. */
export default function Loading() {
  return (
    <SkScreen label="Loading games">
      <SkHeader />
      <div className="grid gap-6 md:grid-cols-2">
        <div aria-hidden className="card space-y-4 p-6">
          <Sk className="h-5 w-1/2" />
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3].map((i) => <Sk key={i} className="h-9 w-24 rounded-full" />)}
          </div>
          <Sk className="h-3 w-2/3" />
        </div>
        <div aria-hidden className="card space-y-4 p-6">
          <Sk className="h-5 w-1/3" />
          <SkText lines={2} />
          <Sk className="h-11 w-full rounded-xl" />
        </div>
      </div>
      <Sk className="mt-6 h-72 w-full rounded-3xl" />
    </SkScreen>
  );
}
