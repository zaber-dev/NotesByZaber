import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { AUTHOR, SITE } from "@/consts";
import { getAllArticles } from "@/utils/content";

export async function GET(context: APIContext) {
  const articles = await getAllArticles();

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    customData: `<language>en-us</language><managingEditor>${AUTHOR.email} (${AUTHOR.name})</managingEditor>`,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.date,
      link: `/articles/${article.id}`,
      categories: article.data.tags,
    })),
  });
}
