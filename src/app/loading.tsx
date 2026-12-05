import { Sk, SkCardGrid, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

/** Default page skeleton (any page without its own): header, a wide feature block, then cards. */
export default function Loading() {
  return (
    <SkScreen label="Loading page">
      <SkHeader />
      <Sk className="mb-10 h-56 w-full rounded-3xl sm:h-72" />
      <SkCardGrid count={3} />
    </SkScreen>
  );
}
