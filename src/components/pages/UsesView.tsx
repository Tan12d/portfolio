import Image from "next/image";
import PageHeader, { withAccents } from "@/components/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import UsesBoard from "@/components/UsesBoard";
import software from "@/data/uses-software.json";
import { graph, routePageNode } from "@/lib/seo/structured-data";
import type { Lang } from "@/i18n/config";
import { pages } from "@/i18n/pages";

/** The Uses page, in any language (src/app/uses/page.tsx and src/app/[lang]/uses/page.tsx). */
export default function UsesView({ lang }: { lang: Lang }) {
  const t = pages[lang].uses;
  return (
    <div>
      {lang === "en" && <JsonLd data={graph(routePageNode("uses", "CollectionPage"))} />}
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <figure className="reveal us-setup">
        <Image src="/uses/setup.jpg" alt={t.setupAlt} width={1600} height={1200} sizes="(min-width: 1024px) 1000px, 100vw" priority className="h-auto w-full" />
      </figure>

      <UsesBoard />

      <section aria-labelledby="uses-software" className="mt-24">
        <h2 id="uses-software" className="heading-4 mb-8 md:heading-3">{withAccents(t.softwareTitle)}</h2>
        <UsesBoard items={software} box={{ w: 140, h: 140 }} className="us-dots" />
      </section>
    </div>
  );
}
