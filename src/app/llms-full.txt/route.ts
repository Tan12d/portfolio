import { llmsFullTxt } from "@/lib/content/llms";

/** /llms-full.txt: the curated public content of the site in one Markdown file. Built at build time. */
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
