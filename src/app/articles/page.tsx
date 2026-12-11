import type { Metadata } from "next";
import Link from "next/link";
import { articleMeta } from "@/content/articles/data";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Articles",
  description: "Notes on software, design, and building small useful things.",
};

export default function ArticlesPage() {
  return (
    <section className="px-4 pb-28 pt-40 md:pt-48">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-moss">
            Articles
          </p>
          <h1 className="font-display mt-5 text-[clamp(40px,6vw,80px)] leading-[1.02] tracking-[-0.02em] text-inkdark">
            Notes and small essays.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-inksoft">
            Occasional writing about software, design, and the decisions in
            between.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-col divide-y divide-line border-y border-line">
          {articleMeta.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.06}>
              <Link
                href={`/articles/${article.slug}`}
                className="group flex flex-col gap-3 py-8 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <h2 className="font-display text-2xl leading-tight text-inkdark transition-colors group-hover:text-moss md:text-3xl">
                    {article.title}
                  </h2>
                  <p className="mt-3 max-w-[60ch] text-[16px] leading-[1.7] text-inksoft">
                    {article.excerpt}
                  </p>
                </div>
                <div className="shrink-0 text-sm text-inksoft">
                  <time dateTime={article.dateISO} className="font-mono text-xs">
                    {article.date}
                  </time>
                  <p className="mt-1 text-xs">{article.readingTime}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
