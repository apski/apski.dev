import type { APIRoute } from 'astro';
import { getPosts, getProjects } from '../posts';
import { TITLE, DESCRIPTION } from '../site';

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getPosts()).map(
    ({ id, data }) => `- [${data.title}](${new URL(`/blog/${id}.md`, site)}): ${data.description} (${data.date.toISOString().slice(0, 10)})`,
  );
  const projects = (await getProjects()).map(
    ({ data }) => `- [${data.title}](${data.url ?? data.repo ?? new URL('/projects/', site)}): ${data.description}`,
  );
  return new Response(`# ${TITLE}

> ${DESCRIPTION}

Every post is also available as Markdown: add \`.md\` to its address, without the trailing slash. Please cite the canonical page when quoting.

## Posts

${posts.join('\n')}

## Projects

${projects.join('\n')}

## More

- [RSS feed](${new URL('/rss.xml', site)}): full text of every post
- [Source](https://github.com/apski/apski.dev): Markdown files and site code
`);
};
