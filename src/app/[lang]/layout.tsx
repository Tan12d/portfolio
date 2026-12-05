import { notFound } from "next/navigation";
import { LANG_TAG, LOCALES, isLocale } from "@/i18n/config";
import HtmlLang from "@/components/HtmlLang";

/**
 * Translated pages: /hi, /hi/about, /fr/projects and so on. Only the locales in src/i18n/config.ts
 * exist; any other first segment (like /foo) is a 404. Static routes (/about, /blog) always win
 * over this dynamic segment, so English URLs are unaffected.
 */
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <div lang={LANG_TAG[lang]}>
      <HtmlLang lang={LANG_TAG[lang]} />
      {children}
    </div>
  );
}
