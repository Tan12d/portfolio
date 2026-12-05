import { SkCardGrid, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

/** Blog index: header, then post cards (1 / 2 / 3 columns). */
export default function Loading() {
  return (
    <SkScreen label="Loading posts">
      <SkHeader />
      <SkCardGrid count={6} />
    </SkScreen>
  );
}
