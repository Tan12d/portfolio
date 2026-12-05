import { Sk, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

/** Site graph: header, legend row and the big stage. */
export default function Loading() {
  return (
    <SkScreen label="Loading">
      <SkHeader />
      <Sk className="mb-4 h-10 w-80 rounded-full" />
      <Sk className="h-[560px] w-full rounded-[28px]" />
    </SkScreen>
  );
}
