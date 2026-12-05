"use client";
import { useUi } from "@/i18n/useUi";
import dynamic from "next/dynamic";
import { useThemeColors } from "@/lib/theme-colors";

// three.js only loads on the contact page, in the browser.
const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
  loading: () => <div className="skeleton mx-auto h-full w-2/3" />,
});

/** React Bits lanyard: a 3D badge on a strap you can grab and swing. */
export default function ContactBadge() {
  const c = useThemeColors();
  const { t } = useUi();
  return (
    <div className="relative h-[34rem] w-full" role="img" aria-label={t.badge}>
      <Lanyard
        frontImage="/lanyard/front.svg"
        backImage="/lanyard/back.svg"
        strapColor={c?.accent ?? "#5547eb"}
        metal="silver"
        finish="glossy"
      />
    </div>
  );
}
