import { SkHeader, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** Privacy: header and paragraphs at reading width. */
export default function Loading() {
  return (
    <SkScreen label="Loading" className="max-w-[680px]">
      <SkHeader intro={false} />
      <div className="space-y-6">
        {[3, 2, 2, 3, 1].map((n, i) => <SkText key={i} lines={n} />)}
      </div>
    </SkScreen>
  );
}
