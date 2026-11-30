import type { GetStaticPaths } from "astro";

import { publishedPosts } from "../../lib/posts";

// The same text as the page, for agents that want Markdown rather than HTML.
export const getStaticPaths = (async () => {
  const posts = await publishedPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

export const GET = ({
  props,
}: {
  props: { post: Awaited<ReturnType<typeof publishedPosts>>[number] };
}) =>
  new Response(`# ${props.post.data.title}\n\n${props.post.body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
