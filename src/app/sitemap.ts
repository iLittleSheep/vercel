import type { MetadataRoute } from "next";
import { articleMeta } from "@/content/articles/data";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: site.baseUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.baseUrl}/articles`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...articleMeta.map((article) => ({
      url: `${site.baseUrl}/articles/${article.slug}`,
      lastModified: new Date(article.dateISO),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
