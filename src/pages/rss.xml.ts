import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../posts';

export async function GET(context: APIContext) {
  return rss({
    title: 'apski',
    description: 'Thoughts about AI and how to navigate it.',
    site: context.site!,
    items: (await getPosts()).map(({ id, data }) => ({
      title: data.title, description: data.description, pubDate: data.date, link: `/blog/${id}/`,
    })),
  });
}
