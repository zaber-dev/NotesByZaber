import { AUTHOR, SITE } from "@/consts";
import type { Article } from "@/utils/content";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

export function personJsonLd() {
  return {
    "@type": "Person",
    name: AUTHOR.name,
    url: SITE.url,
    sameAs: [AUTHOR.github, AUTHOR.twitter, AUTHOR.website].filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.title,
    description: SITE.description,
    url: SITE.url,
    author: personJsonLd(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/articles?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function articleJsonLd(article: Article, readingMinutes: number) {
  const url = absoluteUrl(`/articles/${article.id}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.data.seo.title ?? article.data.title,
    description: article.data.seo.description ?? article.data.description,
    datePublished: article.data.date.toISOString(),
    dateModified: (article.data.updated ?? article.data.date).toISOString(),
    author: personJsonLd(),
    publisher: personJsonLd(),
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
