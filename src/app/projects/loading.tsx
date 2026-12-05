import { Sk, SkCardGrid, SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** Projects: header, project cards (1 / 2 columns), then the process block. */
export default function Loading() {
  return (
    <SkScreen label="Loading projects">
      <SkHeader />
      <SkCardGrid count={4} cols="md:grid-cols-2" image />
      <div className="mt-16 grid items-center gap-8 md:grid-cols-2">
        <div>
          <Sk className="h-8 w-2/3 rounded-xl" />
          <SkText lines={3} className="mt-4" />
        </div>
        <Sk className="aspect-[4/3] w-full rounded-3xl" />
      </div>
    </SkScreen>
  );
}
