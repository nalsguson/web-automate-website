import type { Metadata } from "next";
import "./globals.css";
import Chatbot from "@/components/Chatbot";
import SiteChrome from "@/components/SiteChrome";
import { DESCRIPTIONS, OG_IMAGE, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  other: {
    "msvalidate.01": "9978854C6845B7B87055664D750FE54C",
    "p:domain_verify": "0d5baa397bd61075954dd863c73da88b",
  },
  title: "Web Automate | Websites That Rank. Systems That Run Themselves.",
  description: DESCRIPTIONS.home,
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.png", shortcut: "/favicon.ico" },
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Web Automate | Websites That Rank. Systems That Run Themselves.",
    description: DESCRIPTIONS.home,
    url: SITE_URL,
    siteName: "Web Automate",
    type: "website",
    images: [{ url: OG_IMAGE, width: 736, height: 103, alt: "Web Automate" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Automate | Websites That Rank. Systems That Run Themselves.",
    description: DESCRIPTIONS.home,
    images: [OG_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Web Automate",
  description:
    "Website design, SEO, scheduling systems, AI chatbot, and AI voice receptionist services for local service-based businesses across the United States.",
  url: SITE_URL,
  image: OG_IMAGE,
  logo: OG_IMAGE,
  email: "infowebautomate@gmail.com",
  telephone: "+1-815-412-4915",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Frankfort",
    addressRegion: "IL",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.5012,
    longitude: -87.885,
  },
  // The site answers 24/7 (AI chatbot) and replies within 24 hours.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: [
    { "@type": "City", name: "Frankfort" },
    { "@type": "City", name: "Chicago" },
    { "@type": "Country", name: "United States" },
  ],
  sameAs: [
    "https://www.brownbook.net/business/56482528/web-automate",
    "https://webautomate9.wordpress.com/",
    "https://www.tumblr.com/webautomateil",
    "https://about.me/webautomate",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-815-412-4915",
    email: "infowebautomate@gmail.com",
    contactType: "sales",
    areaServed: "US",
    availableLanguage: "English",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-7ZKDFEBL08" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-7ZKDFEBL08');`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Fonts actually used: Manrope (body), Nunito (headings via
            font-display), Sora (demo labels). Bebas Neue, Fraunces and
            Playfair Display were requested but never used anywhere, so
            they were dropped. Nunito stays — it IS the heading font;
            removing it would visibly change the design. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Nunito:wght@700;800;900&family=Sora:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#070b14] text-slate-100">
        <SiteChrome>{children}</SiteChrome>
        <Chatbot />
      </body>
    </html>
  );
}
