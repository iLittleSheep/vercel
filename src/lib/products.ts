export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  accent: string;
  accentSoft: string;
  /** Static screenshot. GlyphVoice uses the live demo component instead. */
  screenshot?: string;
  href: string;
  figure: string;
};

export const flagship = {
  slug: "glyphvoice",
  name: "GlyphVoice",
  tagline: "Dictation that reads the page first.",
  description:
    "GlyphVoice is context-aware dictation for Mac. It reads what is on your screen, locks onto the technical terms, and corrects misheard words with a local model. Nothing leaves your machine.",
  figure: "GlyphVoice — context-aware dictation for Mac",
};

export const products: Product[] = [
  {
    slug: "glyphvoice",
    name: "GlyphVoice",
    tagline: flagship.tagline,
    description: flagship.description,
    features: [
      "Reads the page you are looking at",
      "Locks onto technical terms and proper nouns",
      "Speech recognition on the Neural Engine",
      "Corrections from a local LLM on the GPU",
    ],
    accent: "#0A84FF",
    accentSoft: "#DCE7F5",
    href: "#glyphvoice",
    figure: flagship.figure,
  },
  {
    slug: "paper",
    name: "Paper",
    tagline: "A calmer way to write, plan, and publish.",
    description:
      "A focused writing workspace for notes, drafts, and long-form. Distraction-free by default, beautiful when it counts.",
    features: [
      "Focused editor with minimal chrome",
      "Local-first and instant by default",
      "Publish to the web in one click",
      "Version history that stays out of the way",
    ],
    accent: "#4F7A48",
    accentSoft: "#DCE5D5",
    screenshot: "/screenshots/paper.svg",
    href: "#get-paper",
    figure: "Paper 1.0 — the focused writing canvas",
  },
  {
    slug: "atlas",
    name: "Atlas",
    tagline: "A team wiki that writes itself.",
    description:
      "A quiet home for your team's knowledge. Atlas links pages as you type and keeps search one keystroke away.",
    features: [
      "Bidirectional links and backlinks",
      "Blazing full-text search",
      "Granular sharing and permissions",
      "Markdown-first with rich previews",
    ],
    accent: "#7A8FA8",
    accentSoft: "#DDE5ED",
    screenshot: "/screenshots/atlas.svg",
    href: "#atlas",
    figure: "Atlas 2.4 — linked notes for teams",
  },
  {
    slug: "pulse",
    name: "Pulse",
    tagline: "Product analytics without the noise.",
    description:
      "A lean analytics dashboard that surfaces the few numbers that matter, then gets out of your way.",
    features: [
      "Realtime event streams",
      "Funnels and retention in one view",
      "Privacy-friendly by design",
      "Alerts when metrics move",
    ],
    accent: "#A86F4F",
    accentSoft: "#EADDD3",
    screenshot: "/screenshots/pulse.svg",
    href: "#pulse",
    figure: "Pulse 3.1 — one dashboard, zero noise",
  },
  {
    slug: "seed",
    name: "Seed",
    tagline: "A project planner for small teams.",
    description:
      "Seed turns scattered ideas into a clear plan. Roadmaps, tasks, and progress in a single calm timeline.",
    features: [
      "Drag-and-drop roadmaps",
      "Milestones and dependencies",
      "Weekly progress summaries",
      "Keyboard-first task capture",
    ],
    accent: "#4F7A48",
    accentSoft: "#DCE5D5",
    screenshot: "/screenshots/seed.svg",
    href: "#seed",
    figure: "Seed 0.9 — plan small, ship often",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
