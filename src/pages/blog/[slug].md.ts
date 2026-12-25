import type { APIRoute, InferGetStaticPropsType } from 'astro';
import { getPosts } from '../../posts';

export const getStaticPaths = async () =>
  (await getPosts()).map((post) => ({ params: { slug: post.id }, props: { post } }));

/** Plain Markdown copy of each post, for LLMs and agents. */
export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props: { post }, site }) =>
  new Response(
    `# ${post.data.title}

> ${post.data.description}

By apski, ${post.data.date.toISOString().slice(0, 10)}. Canonical: ${new URL(`/blog/${post.id}/`, site)}

${post.body}
`,
    { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } },
  );
