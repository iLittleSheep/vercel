"use client";

import { getArticle } from "@/content/articles";

export default function ArticleContent({ slug }: { slug: string }) {
  const article = getArticle(slug);
  if (!article) return null;

  const Content = article.Component;
  return <Content />;
}
