"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BLOG_POSTS, readTimeMinutes, type BlogPost } from "@/lib/blog-posts";
import { FREE_DEMO_HREF } from "@/lib/site";

function PostBody({ post }: { post: BlogPost }) {
  return (
    <div className="mt-6 space-y-5 leading-relaxed text-slate-300">
      {post.body.map((b, i) => {
        if (b.type === "h2") {
          return (
            <h2 key={i} className="pt-2 text-2xl font-bold text-white">
              {b.text}
            </h2>
          );
        }
        if (b.type === "ul") {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6">
              {b.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{b.text}</p>;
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
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            className="card-glow overflow-hidden rounded-3xl border border-slate-800 bg-navy-850"
          >
            <button
              onClick={() => setOpenPost(post)}
              className="block w-full text-left"
              aria-label={`Read: ${post.title}`}
            >
              <img
                src={post.image}
                alt={post.imageAlt}
                width={2048}
                height={1152}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  {post.date} · {readTimeMinutes(post)} min read
                </p>
                <h2 className="mt-2 text-xl font-bold leading-snug text-white">
                  {post.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {post.excerpt}
                </p>
                <p className="mt-4 text-sm font-bold text-brand-teal">Read more →</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {openPost && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpenPost(null)}
        >
          <div
            className="my-8 w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-700 bg-navy-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={openPost.title}
          >
            <img
              src={openPost.image}
              alt={openPost.imageAlt}
              width={2048}
              height={1152}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  {openPost.date} · {readTimeMinutes(openPost)} min read
                </p>
                <button
                  onClick={() => setOpenPost(null)}
                  aria-label="Close article"
                  className="rounded-full bg-slate-800 px-3 py-1 text-white hover:bg-slate-700"
                >
                  ✕
                </button>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white">
                {openPost.title}
              </h2>
              <PostBody post={openPost} />
              <div className="mt-8 rounded-2xl border border-slate-700 bg-navy-850 p-5 text-center">
                <p className="font-bold text-white">
                  Want a website that does this for your business?
                </p>
                <Link
                  href={FREE_DEMO_HREF}
                  className="mt-3 inline-block rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-6 py-2.5 text-sm font-bold text-white"
                >
                  Request a Free Demo →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
