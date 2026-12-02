import type { Metadata } from "next";
import "./globals.css";
import Chatbot from "@/components/Chatbot";
import SiteChrome from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Web Automate | Websites That Rank. Systems That Run Themselves.",
  description:
    "Web Automate builds websites for local service businesses — with scheduling, an AI chatbot, an AI voice receptionist, and SEO built in — so you get found on Google and never miss a customer again. Based in Frankfort, IL, serving service businesses across the entire United States. Request a free demo.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Web Automate | Websites That Rank. Systems That Run Themselves.",
    description:
      "Websites, scheduling, AI chatbot, AI voice receptionist, and SEO — for local service businesses across the entire United States. Based in Frankfort, IL.",
    url: "https://webautomate.net",
    siteName: "Web Automate",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Automate | Websites That Rank. Systems That Run Themselves.",
    description:
      "Websites, scheduling, AI chatbot, AI voice receptionist, and SEO — for local service businesses across the entire United States. Based in Frankfort, IL.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Web Automate",
  description:
    "Website design, SEO, scheduling systems, AI chatbot, and AI voice receptionist services for local service-based businesses across the United States.",
  url: "https://webautomate.net",
  email: "infowebautomate@gmail.com",
  telephone: "+1-815-412-4915",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Frankfort",
    addressRegion: "IL",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Frankfort" },
    { "@type": "City", name: "Chicago" },
    { "@type": "Country", name: "United States" },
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&family=Nunito:wght@700;800;900&family=Playfair+Display:wght@500;600;700&family=Sora:wght@400;600;700;800&display=swap"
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
