import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, SERVICE_PAGES, type ServiceId } from "@/lib/services";
import { FREE_DEMO_HREF } from "@/lib/site";
import ServiceMock from "@/components/ServiceMock";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ id: s.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const service = SERVICES.find((s) => s.id === params.id);
  if (!service) return {};
  return {
    title: `${service.title} | Web Automate`,
    description: `${service.tagline} ${service.body}`,
  };
}

export default function ServicePage({ params }: { params: { id: string } }) {
  const service = SERVICES.find((s) => s.id === params.id);
  if (!service) notFound();
  const page = SERVICE_PAGES[service.id as ServiceId];
  const others = SERVICES.filter((s) => s.id !== service.id);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Link href="/" className="text-sm font-semibold text-slate-400 hover:text-white">
        ← Back to home
      </Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
        Services
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        {service.icon} {service.title}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-slate-300">{service.tagline}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          {page.intro.map((p) => (
            <p key={p.slice(0, 24)} className="mb-5 leading-relaxed text-slate-300">
              {p}
            </p>
          ))}

          <div className="overflow-hidden rounded-2xl border border-slate-700">
            <ServiceMock kind={service.id as ServiceId} />
          </div>

          <h2 className="mt-12 text-2xl font-bold text-white">What&apos;s included</h2>
          <ul className="mt-5 space-y-3">
            {page.includes.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-slate-300">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green text-xs font-bold text-white">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-bold text-white">Common questions</h2>
          <div className="mt-5 space-y-4">
            {page.faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-slate-800 bg-navy-850 p-5">
                <p className="font-bold text-white">{f.q}</p>
                <p className="mt-2 leading-relaxed text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="rounded-3xl border border-slate-700 bg-navy-850 p-6 lg:sticky lg:top-24">
            <p className="leading-relaxed text-slate-300">{service.body}</p>
            <Link
              href={`/contact?service=${service.id}#contact-demo-form`}
              className="mt-6 block rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-6 py-3 text-center text-sm font-bold text-white"
            >
              Request a Free Demo →
            </Link>
            <p className="mt-3 text-center text-xs text-slate-500">
              Free demo, no obligation. We reply within 24 hours.
            </p>
          </div>
        </aside>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-white">The rest of the system</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <Link
              key={o.id}
              href={`/services/${o.id}`}
              className="card-glow block rounded-3xl border border-slate-800 bg-navy-850 p-6"
            >
              <span className="text-2xl">{o.icon}</span>
              <p className="mt-3 font-bold text-white">{o.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{o.tagline}</p>
              <p className="mt-4 text-sm font-bold text-brand-teal">Learn more →</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
