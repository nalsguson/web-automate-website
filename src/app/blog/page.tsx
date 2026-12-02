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
    <main>
      <section className="border-b border-slate-800 bg-[#0d1526]/50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto w-full max-w-7xl">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <div className="mx-auto mb-12 mt-8 max-w-3xl text-center">
            <Link href="/" className="text-sm font-medium text-slate-300 underline-offset-4 hover:underline">
              ← Back to home
            </Link>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-[#14b8a6]">Blog</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Notes on SEO, websites &amp; getting found on Google
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Plain-language posts about what actually helps a service business
              get found, get calls, and get booked — the same thinking that goes
              into every Web Automate build.
            </p>
          </div>
          <BlogClient />
        </div>
      </section>
    </main>
  );
}
