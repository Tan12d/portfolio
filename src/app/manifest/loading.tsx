import { Sk, SkScreen } from "@/components/skeleton/Skeleton";

/** Manifest: title, the progress card, then the 2-column grid of checklist cards. */
export default function Loading() {
  return (
    <SkScreen label="Loading manifest" className="mx-auto max-w-[760px]">
      <div aria-hidden>
        <Sk className="h-3 w-20" />
        <Sk className="mt-4 h-10 w-56 rounded-xl" />
        <Sk className="mt-4 h-4 w-3/4" />
        <Sk className="mt-8 h-16 w-full rounded-2xl" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => <Sk key={i} className="h-64 w-full rounded-2xl" />)}
        </div>
      </div>
    </SkScreen>
  );
}
