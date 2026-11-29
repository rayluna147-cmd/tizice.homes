import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../utils/site';

export async function GET(context: APIContext) {
  const articles = (await getCollection('articles'))
    .filter((a) => a.data.contentStatus === 'PUBLISHED')
    .sort((a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt));

  return rss({
    title: `${SITE.brand}｜${SITE.brandZh}`,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.url,
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: new Date(article.data.publishedAt),
      description: article.data.description,
      link: `/guides/${article.data.slug}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
