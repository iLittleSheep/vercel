import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  articleMeta,
  getAdjacentArticleMeta,
  getArticleMeta,
} from "@/content/articles/data";
import { site } from "@/lib/site";
import Reveal from "@/components/Reveal";
import ArticleContent from "@/components/ArticleContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articleMeta.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleMeta(slug);
  if (!article) return { title: "Not found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.dateISO,
      authors: [site.author],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleMeta(slug);

  if (!article) {
    notFound();
  }

  const { previous, next } = getAdjacentArticleMeta(slug);

  return (
    <article className="px-4 pb-28 pt-40 md:pt-48">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <Link
            href="/articles"
            className="font-mono text-xs uppercase tracking-[0.18em] text-inksoft hover:text-ink"
          >
            ← Articles
          </Link>

          <header className="mt-8">
            <h1 className="font-display text-[clamp(38px,5.4vw,72px)] leading-[1.04] tracking-[-0.02em] text-inkdark">
              {article.title}
            </h1>
            <div className="mt-6 flex items-center gap-3 text-sm text-inksoft">
              <time dateTime={article.dateISO}>{article.date}</time>
              <span aria-hidden>·</span>
              <span>{article.readingTime}</span>
              <span aria-hidden>·</span>
              <span>{site.author}</span>
            </div>
          </header>
        </Reveal>

        <Reveal delay={0.08} className="prose-article mt-12">
          <ArticleContent slug={slug} />
        </Reveal>

        <nav className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {previous ? (
            <Link
              href={`/articles/${previous.slug}`}
              className="group rounded-xl border border-line bg-card p-5 transition-colors hover:border-inksoft"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-inksoft">
                Previous
              </span>
              <span className="mt-2 block font-display text-xl text-inkdark group-hover:text-moss">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}

          {next ? (
            <Link
              href={`/articles/${next.slug}`}
              className="group rounded-xl border border-line bg-card p-5 text-right transition-colors hover:border-inksoft"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-inksoft">
                Next
              </span>
              <span className="mt-2 block font-display text-xl text-inkdark group-hover:text-moss">
                {next.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
