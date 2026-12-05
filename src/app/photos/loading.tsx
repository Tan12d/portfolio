import { Sk, SkHeader, SkScreen } from "@/components/skeleton/Skeleton";

/** Photos: the open book (two pages side by side, one on phones) and its page controls. */
export default function Loading() {
  return (
    <SkScreen label="Loading photos">
      <SkHeader />
      <div aria-hidden className="mx-auto flex max-w-[1060px] justify-center gap-0">
        <Sk className="aspect-[3/4] w-full max-w-[520px] rounded-none rounded-l-md" />
        <Sk className="hidden aspect-[3/4] w-full max-w-[520px] rounded-none rounded-r-md md:block" />
      </div>
      <div aria-hidden className="mt-6 flex justify-center gap-3"><Sk className="h-9 w-24 rounded-full" /><Sk className="h-9 w-20" /><Sk className="h-9 w-24 rounded-full" /></div>
    </SkScreen>
  );
}
