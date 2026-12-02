import { BLOG_POSTS } from "@/lib/blog-posts";

// Serves each blog post's hero image as a real binary file at
// /blog-images/<slug> — the images live in the repo as base64 data URIs
// (blog-images.ts), which snapshot pushes can carry, but crawlers and
// social previews need a real image URL. Used by the BlogPosting schema
// and the standalone post pages.
export function GET(_req: Request, { params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return new Response("Not found", { status: 404 });
  const match = post.image.match(/^data:(image\/[a-z]+);base64,(.+)$/);
  if (!match) return new Response("Not found", { status: 404 });
  const bytes = Buffer.from(match[2], "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": match[1],
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
