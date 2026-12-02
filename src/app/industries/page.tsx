import type { Metadata } from "next";
import IndustriesClient from "@/components/IndustriesClient";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { DESCRIPTIONS, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Industries | Web Automate",
  description: DESCRIPTIONS.industries,
  path: "/industries",
});

// Page header copied from the demo artifact's PageHead (IndustriesPage).
export default function IndustriesPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Industries", href: "/industries" },
  ];
  return (
    <main>
      <section className="border-b border-slate-800 bg-[#0d1526]/50 px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="industries-heading">
        <div className="mx-auto w-full max-w-7xl">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
          />
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Industries" }]} />
          <div className="mx-auto mb-12 mt-8 max-w-3xl text-center">
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-[#14b8a6]">Industries</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Built for service businesses
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              If your customers find you on Google, call you in a hurry, and
              book you for a job — this system was built for your trade. Every
              industry below already has a demo website design in our
              portfolio, and every one gets the same system: a website that
              ranks, online scheduling, an AI chatbot, an AI voice
              receptionist, and SEO — built anywhere in the United States.
            </p>
          </div>
          <h2 id="industries-heading" className="sr-only">Industries we build for</h2>
          <IndustriesClient />
        </div>
      </section>
    </main>
  );
}
