export type ArticleMeta = {
  slug: string;
  title: string;
  date: string;
  dateISO: string;
  excerpt: string;
  readingTime: string;
};

export const articleMeta: ArticleMeta[] = [
  {
    slug: "hello-world",
    title: "Hello, world",
    date: "December 1, 2026",
    dateISO: "2026-12-01",
    excerpt:
      "Why I started a quiet corner of the internet to share what I build and how I build it.",
    readingTime: "3 min read",
  },
  {
    slug: "crafting-a-calm-homepage",
    title: "Crafting a calm homepage",
    date: "November 20, 2026",
    dateISO: "2026-11-20",
    excerpt:
      "The typography, color, and motion decisions behind a landing page that whispers instead of shouts.",
    readingTime: "4 min read",
  },
];

export function getArticleMeta(slug: string): ArticleMeta | undefined {
  return articleMeta.find((a) => a.slug === slug);
}

export function getAdjacentArticleMeta(slug: string) {
  const index = articleMeta.findIndex((a) => a.slug === slug);
  return {
    previous: index > 0 ? articleMeta[index - 1] : undefined,
    next:
      index >= 0 && index < articleMeta.length - 1
        ? articleMeta[index + 1]
        : undefined,
  };
}
