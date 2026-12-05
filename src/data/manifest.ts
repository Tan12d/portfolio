/**
 * /manifest: a public record of goals, dreams, values and wishlist, updated as I grow.
 * Add an item to a section's list; set `done: true` when it comes true (it gets a tick and a strike-through).
 */
export type Wish = { title: string; done?: boolean };

export type WishGroup = { id: string; emoji: string; title: string; blurb: string; items: Wish[] };

export const manifest: WishGroup[] = [
  {
    id: "bucket",
    emoji: "🎯",
    title: "Bucket List",
    blurb: "Things I want to accomplish in my lifetime",
    items: [
      { title: "Build a viral open-source project ⭐" },
      { title: "Speak at a tech conference 🎤" },
      { title: "Launch a SaaS product 🚀" },
      { title: "Contribute to a major open-source project" },
      { title: "Build something with WebGL/Three.js shaders", done: true },
      { title: "Write 50 blog posts ✍️" },
      { title: "Reach 1000 GitHub followers" },
      { title: "Build a mobile app 📱" },
    ],
  },
  {
    id: "wishlist",
    emoji: "✨",
    title: "Wishlist",
    blurb: "Gear and tools I'd love to have",
    items: [
      { title: "MacBook Pro M4 💻" },
      { title: "Mechanical keyboard ⌨️" },
      { title: "4K ultrawide monitor 🖥️" },
      { title: "Standing desk 🧍" },
      { title: "Sony WH-1000XM5 headphones 🎧", done: true },
      { title: "iPad Pro for sketching 🎨" },
    ],
  },
  {
    id: "learning",
    emoji: "📚",
    title: "Learning",
    blurb: "Skills and topics I'm exploring",
    items: [
      { title: "WebGL & GLSL Shaders 🌈" },
      { title: "Rust programming language 🦀" },
      { title: "Three.js & React Three Fiber" },
    ],
  },
  {
    id: "values",
    emoji: "💡",
    title: "Values",
    blurb: "Principles I code and live by",
    items: [
      { title: "Ship early, iterate fast 🚀", done: true },
      { title: "Write code for humans, not just computers", done: true },
      { title: "Design is not decoration — it is communication", done: true },
    ],
  },
];
