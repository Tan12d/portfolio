import type { MetadataRoute } from "next";
import { person } from "@/config/person";

/** /manifest.webmanifest: name, icons and colours for installs and app-like previews. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name} · ${person.jobTitle}`,
    short_name: person.name,
    description: person.shortBio,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "en",
    categories: ["developer", "portfolio", "technology"],
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/brand/td-monogram.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
