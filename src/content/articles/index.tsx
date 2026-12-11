import type { ComponentType } from "react";
import { articleMeta, type ArticleMeta } from "./data";
import HelloWorld from "./hello-world.mdx";
import CraftingAcalmHomepage from "./crafting-a-calm-homepage.mdx";

export type { ArticleMeta } from "./data";
export { articleMeta, getArticleMeta, getAdjacentArticleMeta } from "./data";

const components: Record<string, ComponentType> = {
  "hello-world": HelloWorld,
  "crafting-a-calm-homepage": CraftingAcalmHomepage,
};

export type Article = ArticleMeta & { Component: ComponentType };

export const articles: Article[] = articleMeta.map((meta) => ({
  ...meta,
  Component: components[meta.slug],
}));

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getAdjacentArticles(slug: string) {
  const index = articles.findIndex((a) => a.slug === slug);
  return {
    previous: index > 0 ? articles[index - 1] : undefined,
    next: index >= 0 && index < articles.length - 1 ? articles[index + 1] : undefined,
  };
}
