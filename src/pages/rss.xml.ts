import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../posts';
import { TITLE, DESCRIPTION } from '../site';

export async function GET(context: APIContext) {
  return rss({
    title: TITLE,
    description: DESCRIPTION,
    site: context.site!,
    items: (await getPosts()).map(({ id, data, rendered }) => ({
      title: data.title, description: data.description, pubDate: data.date, link: `/blog/${id}/`, content: rendered?.html,
    })),
  });
}
