import { SITE } from "@/consts";
import type { Article } from "@/utils/content";
import { getSiteConfig } from "@/utils/site";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

export async function personJsonLd() {
  const { author } = await getSiteConfig();
  return {
    "@type": "Person",
    name: author.name,
    url: SITE.url,
    sameAs: [author.github, author.linkedin, author.website].filter(Boolean),
  };
}

export async function websiteJsonLd() {
  const site = await getSiteConfig();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.title,
    description: site.description,
    url: SITE.url,
    author: await personJsonLd(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/notes?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export async function articleJsonLd(article: Article, readingMinutes: number) {
  const url = absoluteUrl(`/notes/${article.id}`);
  const author = await personJsonLd();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.data.seo.title ?? article.data.title,
    description: article.data.seo.description ?? article.data.description,
    datePublished: article.data.date.toISOString(),
    dateModified: (article.data.updated ?? article.data.date).toISOString(),
    author,
    publisher: author,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: article.data.tags.join(", "),
    timeRequired: `PT${readingMinutes}M`,
    ...(article.data.series
      ? { isPartOf: { "@type": "CreativeWorkSeries", name: article.data.series.name } }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}
