import type { Metadata } from "next";

// Shared SEO helpers for the live site. The canonical host is www —
// the apex domain 308-redirects to www, so every canonical, OG url,
// and sitemap entry must use www.
export const SITE_URL = "https://www.webautomate.net";
// The real binary logo (served by the /logo.png route handler). Do NOT
// use /webautomate-logo.png — that file is base64 text on the deployed
// site, not a real image.
export const OG_IMAGE = `${SITE_URL}/logo.png`;

export function pageMeta({
  title,
  description,
  path,
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const img = image ?? OG_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Web Automate",
      type,
      images: [{ url: img, alt: "Web Automate" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img],
    },
  };
}

// Trim text to <= maxLen at a word boundary, for meta descriptions.
export function trimDescription(text: string, maxLen = 160): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).replace(/\s+\S*$/, "") + "…";
}

// Meta descriptions, one per page — every one is 150–160 characters
// (Google truncates longer ones, cutting off the call to action).
export const DESCRIPTIONS = {
  home: "Web Automate builds websites for local service businesses — with scheduling, AI chatbot, voice receptionist, and SEO built in. Frankfort, IL, serving the U.S.",
  website:
    "A complete custom website for your service business — mobile-first, fast-loading, and built to rank on Google, with on-page SEO built in from day one.",
  scheduling:
    "Customers book themselves online, any time of day — even at midnight. Every booking notifies you by email and phone, so no inquiry ever slips through.",
  chatbot:
    "An AI chatbot on your website that answers visitor questions 24/7, guides them to the right service, and books them straight into your scheduling system.",
  voice:
    "An AI voice receptionist that answers your calls during closed hours and whenever you're tied up on a job — so a missed call stops being a lost customer.",
  seo: "On-page SEO maximized for your service business: keyword-mapped pages for every service and every town you serve, so customers searching Google find you first.",
  portfolio:
    "Browse all 23 demo websites built for plumbers, roofers, HVAC, electricians, landscapers, dentists, and more — see what your business could look like.",
  industries:
    "Websites, scheduling, AI chatbots, voice receptionists, and SEO for plumbers, HVAC, roofers, electricians, cleaners, movers, dentists, and 51 other trades.",
  serviceArea:
    "Web Automate is based in Frankfort, IL and builds websites for service businesses in Chicago, the Chicago suburbs, and across the entire United States.",
  roi: "What are missed calls costing your business? Run your own numbers — job value, inquiries, missed share — and see what answering every call could be worth.",
  blog: "Plain-language posts about SEO, websites, and getting found on Google — the same thinking that goes into every Web Automate website we build for clients.",
  contact:
    "Reach Web Automate in Frankfort, IL — call, text, or email about a website, scheduling, chatbot, voice receptionist, or SEO. Every reply within 24 hours.",
} as const;
