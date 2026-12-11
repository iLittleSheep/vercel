import { articleMeta } from "@/content/articles/data";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const items = articleMeta
    .map(
      (article) => `    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${site.baseUrl}/articles/${article.slug}</link>
      <guid isPermaLink="true">${site.baseUrl}/articles/${article.slug}</guid>
      <pubDate>${new Date(article.dateISO).toUTCString()}</pubDate>
      <description><![CDATA[${article.excerpt}]]></description>
    </item>`
    )
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${site.title}</title>
    <link>${site.baseUrl}</link>
    <description>${site.description}</description>
    <language>en</language>
    <atom:link href="${site.baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
