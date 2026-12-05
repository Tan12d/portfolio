// Generative artworks, rendered by code (Python + numpy) into /public/gallery.
export type Artwork = { slug: string; title: string; technique: string; year: string; src: string };

const art = (slug: string, title: string, technique: string): Artwork => ({ slug, title, technique, year: "2026", src: `/gallery/${slug}.webp` });

export const gallery: Artwork[] = [
  art("flow-field", "Undertow", "Flow field, 1,400 particle paths"),
  art("bauhaus", "Workshop", "Bauhaus grid of primitive shapes"),
  art("phyllotaxis", "Sunflower Math", "Phyllotaxis, golden angle spiral"),
  art("truchet", "Crossings", "Truchet tiles with quarter arcs"),
  art("aurora", "Night Bloom", "Gaussian light fields with grain"),
  art("voronoi", "Shattered Field", "Voronoi cells from 60 seeds"),
  art("ridges", "Pulse Lines", "Stacked ridgelines"),
  art("circle-packing", "Seed Bank", "Random circle packing"),
  art("interference", "Two Stones", "Wave interference, thresholded"),
  art("halftone", "Signal", "Halftone from summed sine waves"),
  art("moire-rings", "Double Vision", "Moiré of two ring sets"),
  art("mountains", "Dusk Range", "Layered random walk ridges"),
];
