import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Live: allow all crawlers, except the owner-only leads dashboard.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/leads" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
