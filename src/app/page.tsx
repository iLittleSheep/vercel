import Hero from "@/components/Hero";
import GlyphVoiceDetails from "@/components/GlyphVoiceDetails";
import FeatureSection, { type Feature } from "@/components/FeatureSection";
import Stats from "@/components/Stats";
import DarkCta from "@/components/DarkCta";
import ProductsShowcase from "@/components/ProductsShowcase";
import Reveal from "@/components/Reveal";

const features: Feature[] = [
  {
    id: "feature-focus",
    index: "Fig. 02",
    kicker: "Distraction-free",
    title: "A canvas that stays out of your way.",
    body: "No toolbars, no ribbons, no notifications. Paper keeps a single column of text in the center of the screen and removes everything that is not the sentence you are writing.",
    points: ["Zen mode", "Typewriter scroll", "Custom line height"],
    image: "/screenshots/paper.svg",
    imageAlt: "Focused writing canvas",
    figure: "Paper 1.0 — focused writing canvas",
    align: "left",
  },
  {
    id: "feature-sync",
    index: "Fig. 03",
    kicker: "Local-first",
    title: "Instant, even when the network is not.",
    body: "Every keystroke is saved to your device first. Paper syncs in the background when a connection exists, so your writing is never waiting on a spinner.",
    points: ["Offline by default", "End-to-end sync", "Zero latency saves"],
    image: "/screenshots/atlas.svg",
    imageAlt: "Local-first sync illustration",
    figure: "Paper sync — local first, always instant",
    align: "right",
  },
  {
    id: "feature-publish",
    index: "Fig. 04",
    kicker: "One-click publish",
    title: "From draft to a live page in seconds.",
    body: "Select a note, hit publish, and Paper generates a clean, shareable page with readable typography and a stable link. No configuration required.",
    points: ["Clean URLs", "Instant preview", "Unpublish anytime"],
    image: "/screenshots/seed.svg",
    imageAlt: "Publish flow preview",
    figure: "Paper publish — one click to a live page",
    align: "left",
  },
  {
    id: "feature-history",
    index: "Fig. 05",
    kicker: "Version history",
    title: "Every draft, quietly remembered.",
    body: "Paper keeps a continuous history of your document without interrupting your flow. Scroll back through time, restore a phrase, and keep writing.",
    points: ["Timeline scrubbing", "Restore in place", "No commit rituals"],
    image: "/screenshots/pulse.svg",
    imageAlt: "Version history timeline",
    figure: "Paper history — scrubbing through drafts",
    align: "right",
  },
  {
    id: "feature-search",
    index: "Fig. 06",
    kicker: "Search everything",
    title: "Find any thought in one keystroke.",
    body: "A command-style search bar indexes titles, headings, and full text across every note. Results appear as you type, ranked by recency and relevance.",
    points: ["Full-text index", "Keyboard-first", "Saved searches"],
    image: "/screenshots/paper.svg",
    imageAlt: "Full-text search interface",
    figure: "Paper search — find anything, instantly",
    align: "left",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <GlyphVoiceDetails />

      <section id="paper" className="scroll-mt-28 border-t border-line">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-20 md:pt-28">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-moss">
              02 · Paper
            </p>
            <h2 className="font-display mt-4 text-[clamp(28px,3.4vw,48px)] leading-[1.06] tracking-[-0.015em] text-inkdark">
              A calmer way to write. Everything you need, nothing you do not.
            </h2>
          </Reveal>
        </div>

        {features.map((feature) => (
          <FeatureSection key={feature.id} feature={feature} />
        ))}
      </section>

      <Stats />
      <DarkCta />
      <ProductsShowcase />
    </>
  );
}
