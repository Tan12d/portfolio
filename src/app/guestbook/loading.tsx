import { Sk, SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** Guestbook: the sign form beside the list of notes (stacked on phones). */
export default function Loading() {
  return (
    <SkScreen label="Loading guestbook">
      <SkHeader />
      <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
        <div aria-hidden className="card space-y-4 self-start p-6">
          <Sk className="h-11 w-full rounded-xl" />
          <Sk className="h-28 w-full rounded-xl" />
          <Sk className="h-11 w-32 rounded-full" />
        </div>
        <div className="space-y-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} aria-hidden className="card space-y-3 p-4">
              <Sk className="h-3 w-1/3" />
              <SkText lines={2} />
            </div>
          ))}
        </div>
      </div>
    </SkScreen>
  );
}
