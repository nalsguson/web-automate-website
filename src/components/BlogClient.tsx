"use client";

import { useEffect, useState } from "react";
import { BLOG_POSTS, readTimeMinutes, type BlogPost } from "@/lib/blog-posts";
import RichText from "@/components/RichText";

// Blog cards + reading modal — copied from the demo artifact's BlogPage.
// NOTE: the hero images here are regenerations, not the demo's exact
// JPGs — the demo's JPGs live only in artifact storage and cannot be
// copied by this repo; the user has authorized a screenshot capture
// (parent browser) to replace them with the exact images.
function PostBody({ post }: { post: BlogPost }) {
  return (
    <div className="mt-6 space-y-5">
      {post.body.map((b, i) => {
        if (b.type === "h2") {
          return (
            <h4 key={i} className="font-display pt-3 text-xl font-extrabold leading-snug text-white">
              {b.text}
            </h4>
          );
        }
        if (b.type === "ul") {
          return (
            <p key={i} className="whitespace-pre-wrap text-base leading-relaxed text-slate-300">
              <RichText text={b.items.join("\n")} />
            </p>
          );
        }
        return (
          <p key={i} className="whitespace-pre-wrap text-base leading-relaxed text-slate-300">
            <RichText text={b.text} />
          </p>
        );
      })}
    </div>
  );
}

export default function BlogClient() {
  const [openPost, setOpenPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!openPost) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenPost(null);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openPost]);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="card-glow flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526]"
          >
            <button
              onClick={() => setOpenPost(post)}
              className="block w-full"
              aria-label={`Read post: ${post.title}`}
            >
              <img
                src={post.image}
                alt={post.imageAlt}
                width={2048}
                height={1152}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
            </button>
            <div className="flex flex-1 flex-col p-6">
              <p className="flex flex-wrap items-center gap-x-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <time dateTime="2026-12-02">{post.date}</time>
                <span aria-hidden="true">·</span>
                <span>{readTimeMinutes(post)} min read</span>
              </p>
              <h3 className="mt-2 text-lg font-bold leading-snug text-white">
                <button
                  onClick={() => setOpenPost(post)}
                  className="text-left transition-colors hover:text-teal-200"
                >
                  {post.title}
                </button>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                {post.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setOpenPost(post)}
                  className="text-sm font-bold text-teal-300 underline-offset-4 hover:underline"
                >
                  Read post →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {openPost && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
          <button
            aria-label="Close article"
            className="absolute inset-0 h-full w-full cursor-default bg-black/70 backdrop-blur-sm"
            onClick={() => setOpenPost(null)}
          />
          <div
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#0d1526] shadow-2xl shadow-black/60 sm:rounded-3xl"
            role="dialog"
            aria-modal="true"
            aria-label={openPost.title}
          >
            <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#2e6bff] via-[#14b8a6] to-[#22c55e]" aria-hidden="true" />
            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <time dateTime="2026-12-02">{openPost.date}</time>
                  {" · "}
                  {readTimeMinutes(openPost)} min read
                  {" · Web Automate"}
                </p>
                <button
                  onClick={() => setOpenPost(null)}
                  aria-label="Close article"
                  className="rounded-full bg-slate-800 px-3 py-1 text-white hover:bg-slate-700"
                >
                  ✕
                </button>
              </div>
              <h3 className="font-display mt-3 text-3xl font-extrabold leading-tight text-white">
                {openPost.title}
              </h3>
              <p className="mt-3 text-base font-medium leading-relaxed text-slate-400">
                {openPost.excerpt}
              </p>
              <figure className="mt-6">
                <img
                  src={openPost.image}
                  alt={openPost.imageAlt}
                  width={2048}
                  height={1152}
                  className="aspect-video w-full rounded-2xl border border-white/10 object-cover"
                />
              </figure>
              <PostBody post={openPost} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
