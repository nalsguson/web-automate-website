import type { Metadata } from "next";
import BlogClient from "@/components/BlogClient";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Blog | Web Automate",
  description:
    "How local service businesses get found on Google, turn searches into booked jobs, and why every service needs its own page. SEO and website advice from Web Automate.",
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
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">Blog</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Getting found on Google
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
          What actually works for local service businesses — ranking,
          service pages, and turning searches into booked jobs.
        </p>
      </div>
      <div className="mt-12">
        <BlogClient />
      </div>
    </main>
  );
}
