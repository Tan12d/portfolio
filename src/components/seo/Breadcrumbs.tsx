import Link from "next/link";
import type { Crumb } from "@/lib/seo/structured-data";

/**
 * Visible breadcrumb trail. Pair it with breadcrumbNode() using the same crumbs, so the
 * BreadcrumbList JSON-LD always matches what the reader sees. The last crumb is the current page.
 */
export default function Breadcrumbs({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`body-5 text-muted ${className}`}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex min-w-0 items-center gap-2">
              {last ? (
                <span aria-current="page" className="truncate text-foreground">{c.name}</span>
              ) : (
                <>
                  <Link href={c.path} className="transition-colors duration-300 hover:text-foreground">{c.name}</Link>
                  <span aria-hidden className="opacity-50">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
