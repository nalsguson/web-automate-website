import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { SITE_URL } from "@/lib/seo";

const BASE = SITE_URL;
const TODAY = new Date("2026-12-02");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: TODAY, changeFrequency: "weekly", priority: 1 },
    ...SERVICES.map((s) => ({
      url: `${BASE}/services/${s.id}`,
      lastModified: TODAY,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${BASE}/portfolio`, lastModified: TODAY, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/industries`, lastModified: TODAY, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/service-area`, lastModified: TODAY, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/roi-calculator`, lastModified: TODAY, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/blog`, lastModified: TODAY, changeFrequency: "weekly", priority: 0.8 },
    ...BLOG_POSTS.map((p) => ({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: TODAY,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${BASE}/contact`, lastModified: TODAY, changeFrequency: "monthly", priority: 0.9 },
  ];
  return pages;
}
