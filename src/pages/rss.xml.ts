import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('writing')).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Dante Arcese',
    description: 'Writing about data, AI, software and whatever I’m working on.',
    site: context.site!,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.summary, pubDate: p.data.date, link: `/writing/${p.id}/` })),
  });
}
