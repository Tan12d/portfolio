import { ImageResponse } from "next/og";
import { person } from "@/config/person";
import { seo } from "@/config/seo";
import { baseUrl } from "@/lib/seo/url";

/**
 * /og?title=...&kicker=... : the 1200x630 social preview for every page (Open Graph and X).
 * pageMetadata() points each page here with its own title, so shares never show a blank card.
 * Inputs are clamped; the text is only drawn into the image.
 * Your photo (person.image) sits on the right. It is fetched here and embedded as a data URL; if
 * that fails the card is drawn without it, so a share never breaks.
 */
async function photo(src: string, base: string): Promise<string | null> {
  try {
    const res = await fetch(new URL(src, base), { signal: AbortSignal.timeout(4000) });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !/^image\/(png|jpe?g)/.test(type)) return null; // the renderer can't draw webp/avif
    return `data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const title = (q.get("title") || person.name).slice(0, 90);
  const kicker = (q.get("kicker") || person.jobTitle).slice(0, 40);
  const host = baseUrl.replace(/^https?:\/\//, "");
  const img = await photo(person.image, req.url);
  // a narrower title column when the photo takes the right side
  const size = img ? (title.length > 40 ? 56 : title.length > 22 ? 72 : 92) : title.length > 48 ? 64 : title.length > 26 ? 80 : 104;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#05060a",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(200,255,61,0.22), transparent 45%), radial-gradient(circle at 10% 95%, rgba(255,46,151,0.18), transparent 45%), radial-gradient(circle at 60% 110%, rgba(41,121,255,0.2), transparent 50%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#c8ff3d",
              color: "#05060a",
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            TD
          </div>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>{kicker}</div>
        </div>

        <div style={{ display: "flex", fontSize: size, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, maxWidth: img ? 700 : 1000 }}>{title}</div>

        {img && (
          // photo in a lime ring, vertically centred on the right
          <div style={{ position: "absolute", right: 80, top: 165, display: "flex", padding: 8, borderRadius: 999, background: "linear-gradient(135deg, #c8ff3d, #ff2e97 60%, #2979ff)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} width={280} height={280} alt="" style={{ borderRadius: 999, border: "6px solid #05060a", objectFit: "cover" }} />
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26, color: "rgba(255,255,255,0.7)" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ display: "flex", width: 12, height: 12, borderRadius: 999, background: "#c8ff3d" }} />
            {person.name} · {person.location.label}
          </div>
          <div style={{ display: "flex" }}>{host}</div>
        </div>
      </div>
    ),
    { ...seo.ogSize, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" } },
  );
}
