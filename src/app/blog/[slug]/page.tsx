import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, readTimeMinutes } from "@/lib/blog-posts";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import RichText from "@/components/RichText";
import { SITE_URL, pageMeta, trimDescription } from "@/lib/seo";
import { FREE_DEMO_HREF } from "@/lib/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return pageMeta({
    title: `${post.title} | Web Automate`,
    description: trimDescription(post.excerpt),
    path: `/blog/${post.slug}`,
    type: "article",
    image: `${SITE_URL}/blog-images/${post.slug}`,
  });
}

// Each blog post has its own page so it can rank and be linked to
// individually. The /blog cards still open the same post in a modal too.
export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const imageUrl = `${SITE_URL}/blog-images/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: imageUrl,
    datePublished: "2026-12-02",
    author: { "@type": "Organization", name: "Web Automate", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Web Automate", url: SITE_URL },
    mainEntityOfPage: postUrl,
  };
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <main>
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
        />
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          <time dateTime="2026-12-02">{post.date}</time>
          {" · "}
          {readTimeMinutes(post)} min read
          {" · Web Automate"}
        </p>
        <h1 className="font-display mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-base font-medium leading-relaxed text-slate-400">
          {post.excerpt}
        </p>
        <figure className="mt-6">
          <img
            src={imageUrl}
            alt={post.imageAlt}
            width={2048}
            height={1152}
            className="aspect-video w-full rounded-2xl border border-white/10 object-cover"
          />
        </figure>
        <div className="mt-6 space-y-5">
          {post.body.map((b, i) => {
            if (b.type === "h2") {
              return (
                <h2 key={i} className="font-display pt-3 text-xl font-extrabold leading-snug text-white">
                  {b.text}
                </h2>
              );
            }
            if (b.type === "ul") {
              return (
                <ul key={i} className="list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-300">
                  {b.items.map((item) => (
                    <li key={item.slice(0, 32)}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="whitespace-pre-wrap text-base leading-relaxed text-slate-300">
                <RichText text={b.text} />
              </p>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-[#0d1526] p-6 text-center">
          <p className="text-lg font-bold text-white">Want a website built like this?</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            Request a free demo and we&apos;ll show you what your business could look like.
          </p>
          <Link
            href={FREE_DEMO_HREF}
            className="grad-bg mt-4 inline-block rounded-full px-6 py-3 text-sm font-bold text-white"
          >
            Request a Free Demo →
          </Link>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-xl font-extrabold text-white">More from the blog</h2>
          <div className="mt-4 space-y-3">
            {others.map((o) => (
              <Link
                key={o.id}
                href={`/blog/${o.slug}`}
                className="card-glow block rounded-2xl border border-white/10 bg-[#0d1526] p-5"
              >
                <p className="font-bold text-white">{o.title}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {o.date} · {readTimeMinutes(o)} min read
                </p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
