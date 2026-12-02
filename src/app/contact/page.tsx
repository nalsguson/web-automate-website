import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { DESCRIPTIONS, pageMeta } from "@/lib/seo";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = pageMeta({
  title: "Contact Web Automate — Frankfort, IL | Web Automate",
  description: DESCRIPTIONS.contact,
  path: "/contact",
});

// The ?service= preselection is read server-side and passed down as a
// prop — reading it with useSearchParams inside ContactClient would
// force the whole page to render client-side only, leaving the server
// HTML empty for crawlers.
export default function ContactPage({
  searchParams,
}: {
  searchParams: { service?: string | string[] };
}) {
  const serviceParam = searchParams?.service;
  const preselectedService =
    typeof serviceParam === "string" && SERVICES.some((s) => s.id === serviceParam)
      ? serviceParam
      : undefined;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ];
  return (
    <main>
      <section className="relative overflow-hidden border-b border-slate-800 bg-[#0d1526]/50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#2e6bff]/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 -top-16 h-96 w-96 rounded-full bg-[#14b8a6]/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 left-16 h-96 w-96 rounded-full bg-[#22c55e]/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
          />
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
          <ContactClient preselectedService={preselectedService} />
        </div>
      </section>
    </main>
  );
}
