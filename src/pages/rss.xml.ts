import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "@/consts";
import { getAllArticles, getArticleUrl } from "@/utils/content";
import { getSiteConfig } from "@/utils/site";

export async function GET(context: APIContext) {
  const [articles, site] = await Promise.all([getAllArticles(), getSiteConfig()]);

  return rss({
    title: site.title,
    description: site.description,
    site: context.site ?? SITE.url,
    customData: `<language>en-us</language><managingEditor>${site.author.email} (${site.author.name})</managingEditor>`,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.date,
      link: getArticleUrl(article),
      categories: article.data.tags,
    })),
  });
}
