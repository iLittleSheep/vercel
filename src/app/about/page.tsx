import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "About 一只肥羊 — a programmer who likes writing code.",
};

export default function AboutPage() {
  return (
    <section className="px-4 pb-28 pt-40 md:pt-48">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-moss">
            Author
          </p>
          <h1 className="font-display mt-5 text-[clamp(40px,6vw,80px)] leading-[1.02] tracking-[-0.02em] text-inkdark">
            {site.author}
          </h1>
          <p className="mt-5 text-lg text-inksoft">I like writing programs.</p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 space-y-6 text-[17px] leading-[1.7] text-ink">
          <p>
            I build small, focused software — tools that do one thing calmly and
            well. Most of my time is spent between an editor, a terminal, and a
            browser tab that has been open for too long.
          </p>
          <p>
            This site is a home for the things I make and the notes I keep about
            making them. No feed, no metrics, no particular schedule.
          </p>
          <p>
            The name 一只肥羊 means &ldquo;one chubby sheep.&rdquo; It is a
            reminder to stay curious, a little stubborn, and unhurried.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="mt-12">
          <div className="flex flex-wrap gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-inkdark px-6 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              GitHub — iLittleSheep
            </a>
            <Link
              href="/articles"
              className="inline-flex items-center rounded-full border border-line bg-card px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-inksoft"
            >
              Read my articles
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
