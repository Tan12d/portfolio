import { Sk, SkScreen, SkText } from "@/components/skeleton/Skeleton";

/** A blog post: meta line, title, author, then paragraphs and a figure, at reading width. */
export default function Loading() {
  return (
    <SkScreen label="Loading post" className="mx-auto max-w-[720px]">
      <Sk className="h-3 w-40" />
      <Sk className="mt-4 h-9 w-[90%] rounded-xl md:h-11" />
      <Sk className="mt-3 h-9 w-[60%] rounded-xl md:h-11" />
      <div className="mt-6 flex items-center gap-3">
        <Sk className="size-9 rounded-full" />
        <Sk className="h-3 w-32" />
      </div>
      <SkText lines={4} className="mt-10" />
      <Sk className="my-8 aspect-[16/9] w-full rounded-2xl" />
      <SkText lines={5} />
      <SkText lines={3} className="mt-8" />
    </SkScreen>
  );
}
