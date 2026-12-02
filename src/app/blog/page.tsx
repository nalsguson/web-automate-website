import type { Metadata } from "next";
import Link from "next/link";
import BlogClient from "@/components/BlogClient";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog | Web Automate",
  description:
    "Plain-language posts about what actually helps a service business get found, get calls, and get booked — the same thinking that goes into every Web Automate build.",
};

export default function BlogPage() {
  const jsonLd = BLOG_POSTS.map((post) => ({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: "2026-12-02",
    author: { "@type": "Organization", name: "Web Automate", url: "https://webautomate.net" },
    publisher: { "@type": "Organization", name: "Web Automate", url: "https://webautomate.net" },
    mainEntityOfPage: "https://webautomate.net/blog",
  }));

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/" className="text-sm font-semibold text-slate-400 hover:text-white">
        ← Back to home
      </Link>
      <div className="mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">Blog</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Notes on SEO, websites &amp; getting found on Google
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
          Plain-language posts about what actually helps a service business
          get found, get calls, and get booked — the same thinking that goes
          into every Web Automate build.
        </p>
      </div>
      <div className="mt-12">
        <BlogClient />
      </div>
    </main>
  );
}
