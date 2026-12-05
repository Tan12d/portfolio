import { Sk, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

/** Contact: header and badge beside the form (stacked on phones), then the map. */
export default function Loading() {
  return (
    <SkScreen label="Loading contact">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <SkHeader />
          <Sk className="mx-auto h-64 w-2/3 rounded-3xl" />
        </div>
        <div aria-hidden className="card space-y-6 self-start p-6">
          {[1, 2].map((i) => (
            <div key={i}>
              <Sk className="h-3 w-16" />
              <Sk className="mt-2 h-11 w-full rounded-xl" />
            </div>
          ))}
          <div>
            <Sk className="h-3 w-20" />
            <Sk className="mt-2 h-32 w-full rounded-xl" />
          </div>
          <Sk className="h-11 w-full rounded-full" />
        </div>
      </div>
      <Sk className="mt-16 h-[420px] w-full rounded-3xl md:h-[460px]" />
    </SkScreen>
  );
}
