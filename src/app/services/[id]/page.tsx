import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, SERVICE_PAGES, type ServiceId } from "@/lib/services";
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

function CheckIcon({ className = "mt-0.5 h-[18px] w-[18px] shrink-0 text-emerald-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

// All five service pages share this one template — content on the LEFT,
// a box on the RIGHT holding the illustration, the blurb, and the
// "Request a Free Demo" button. Copied from the demo artifact's
// ServicePage. (The service title keeps the live site's larger size,
// as the user asked — text-4xl sm:text-5xl.)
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
    <main>
      <section className="border-b border-slate-800 bg-[#0d1526]/50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto w-full max-w-7xl">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
          <div className="mx-auto mb-12 mt-8 max-w-3xl text-center">
            <Link href="/" className="text-sm font-medium text-slate-300 underline-offset-4 hover:underline">
              ← Back to home
            </Link>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-[#14b8a6]">
              Services
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              {service.icon} {service.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">{service.tagline}</p>
          </div>

          <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 id="service-page-heading" className="sr-only">{service.title}</h2>
              {page.intro.map((p) => (
                <p key={p.slice(0, 24)} className="mb-4 text-base leading-relaxed text-slate-300">
                  {p}
                </p>
              ))}

              <h3 className="font-display mt-8 text-xl font-extrabold text-white">What&apos;s included</h3>
              <ul className="mt-4 space-y-2.5">
                {page.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[15px] text-slate-200">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="font-display mt-10 text-xl font-extrabold text-white">Common questions</h3>
              <div className="mt-4 space-y-4">
                {page.faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-white/10 bg-[#0d1526] p-5">
                    <p className="font-bold text-white">{f.q}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526]">
              <ServiceMock kind={service.id as ServiceId} />
              <div className="p-6">
                <p className="text-sm leading-relaxed text-slate-400">{service.body}</p>
                <Link
                  href={`/contact?service=${service.id}#contact-demo-form`}
                  className="grad-bg mt-5 block w-full rounded-full px-6 py-3.5 text-center text-base font-bold text-white"
                >
                  Request a Free Demo →
                </Link>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Free demo, no obligation. We reply within 24 hours.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6">
        <section className="mx-auto mt-16 max-w-5xl">
          <h3 className="font-display text-center text-xl font-extrabold text-white">The rest of the system</h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.id}
                href={`/services/${o.id}`}
                className="card-glow rounded-2xl border border-white/10 bg-[#0d1526] p-5 text-left"
              >
                <p className="font-bold text-white">{o.icon} {o.title}</p>
                <p className="mt-1 text-sm text-teal-300">{o.tagline}</p>
                <p className="mt-2 text-sm font-semibold text-slate-300">Learn more →</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
