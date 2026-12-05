import { Sk, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

const LINES = ["w-1/3", "w-2/3", "w-1/2", "w-1/4"];

/** Terminal: the boot terminal, then the shell window with its title bar. */
export default function Loading() {
  return (
    <SkScreen label="Loading terminal">
      <SkHeader />
      <Sk className="mb-6 h-40 w-full rounded-2xl" />
      <div aria-hidden className="card overflow-hidden">
        <div className="flex gap-2 border-b border-line p-3">
          {[1, 2, 3].map((i) => <Sk key={i} className="size-3 rounded-full" />)}
        </div>
        <div className="space-y-3 p-4">
          {LINES.map((w, i) => <Sk key={i} className={`h-3.5 ${w}`} />)}
        </div>
      </div>
    </SkScreen>
  );
}
