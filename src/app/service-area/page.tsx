import type { Metadata } from "next";
import Link from "next/link";
import { FREE_DEMO_HREF } from "@/lib/site";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { DESCRIPTIONS, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Service Area | Web Automate",
  description: DESCRIPTIONS.serviceArea,
  path: "/service-area",
});

const SUBURBS = [
  "Mokena", "New Lenox", "Tinley Park", "Orland Park", "Joliet", "Homer Glen",
  "Lockport", "Lemont", "Manhattan", "Palos Heights", "Oak Forest", "Plainfield",
  "Bolingbrook", "Naperville", "Downers Grove", "Oak Lawn", "Schaumburg", "Aurora",
  "Shorewood", "Romeoville", "Matteson", "Homewood", "Flossmoor", "Crete",
  "Peotone", "Manteno", "Bourbonnais", "Kankakee",
];

function UsFlag({ className = "h-9 w-[54px]" }: { className?: string }) {
  // Verbatim copy of the demo's UsFlag (client/src/App.tsx): hand-drawn
  // SVG, viewBox 0 0 78 39, 13 stripes, navy canton, 30 stars in a 5x6
  // grid. The demo itself draws 30 stars, not the real flag's 50.
  const stripeH = 3;
  return (
    <svg
      viewBox="0 0 78 39"
      className={className}
      role="img"
      aria-label="United States flag"
    >
      <defs>
        <clipPath id="us-flag-clip">
          <rect width="78" height="39" rx="5" />
        </clipPath>
      </defs>
      <g clipPath="url(#us-flag-clip)">
        {Array.from({ length: 13 }, (_, i) => (
          <rect
            key={i}
            y={i * stripeH}
            width="78"
            height={stripeH}
            fill={i % 2 === 0 ? "#b22234" : "#ffffff"}
          />
        ))}
        <rect width="31.2" height={stripeH * 7} fill="#3c3b6e" />
        {Array.from({ length: 5 }, (_, r) =>
          Array.from({ length: 6 }, (_, c) => (
            <circle
              key={`${r}-${c}`}
              cx={3.2 + c * 5.1}
              cy={3 + r * 4}
              r="1.15"
              fill="#ffffff"
            />
          ))
        )}
      </g>
      <rect
        width="77"
        height="38"
        x="0.5"
        y="0.5"
        rx="5"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
      />
    </svg>
  );
}

export default function ServiceAreaPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Service Area", href: "/service-area" },
  ];
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Service Area" }]} />
      <h2 className="sr-only">Where Web Automate builds websites</h2>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
        Service Area
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Based in Frankfort, Illinois. Built for the whole country.
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
        Web Automate is based in Frankfort, IL — that&apos;s home, and it stays
        on every page. But a website doesn&apos;t need us in your driveway:
        everything we build is designed, delivered, and supported online, so
        we build for service businesses in Chicago, the suburbs, and every
        state in the U.S.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="text-3xl">🏠</span>
          <h2 className="mt-3 text-xl font-bold text-white">Frankfort, IL — home base</h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            This is where Web Automate lives. Local businesses here get the
            home-town advantage: we know the area, the suburbs around it, and
            how people here search.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="text-3xl">🏙️</span>
          <h2 className="mt-3 text-xl font-bold text-white">Chicago &amp; the suburbs</h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            Our local SEO targets Chicago and the suburbs around Frankfort —
            the searches your nearby customers actually type, mapped to pages
            built for them.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <UsFlag className="h-9 w-[54px] drop-shadow-[0_2px_6px_rgba(46,107,255,0.45)]" />
          <h2 className="mt-3 text-xl font-bold text-white">Anywhere in the United States</h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            Websites are built online — the demo, the build, the launch, the
            monthly report. Your business can be in any state; your SEO
            targets your town, not ours.
          </p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-2xl font-bold text-white">Chicago suburbs we build for</h2>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {SUBURBS.map((town) => (
            <span
              key={town}
              className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200"
            >
              {town}, IL
            </span>
          ))}
        </div>
        <p className="mt-6 leading-relaxed text-slate-400">
          In a different suburb — or a different state entirely? The list
          above is just home turf. If you run a service business anywhere in
          the U.S., we can build for you.
        </p>
      </section>

      <section className="mt-14 rounded-3xl border border-slate-800 bg-navy-850 p-8">
        <h2 className="text-2xl font-bold text-white">How building remotely works</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <p className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green text-sm font-bold text-white">1</p>
            <h3 className="mt-3 font-bold text-white">We talk</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              A call about your business, your services, and your town —
              wherever that town is.
            </p>
          </div>
          <div>
            <p className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green text-sm font-bold text-white">2</p>
            <h3 className="mt-3 font-bold text-white">We build online</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Your demo and your site are built and shared online, so you
              review everything from your own phone or computer.
            </p>
          </div>
          <div>
            <p className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green text-sm font-bold text-white">3</p>
            <h3 className="mt-3 font-bold text-white">You launch anywhere</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              Your site goes live targeting your customers in your market —
              and your monthly report shows the results.
            </p>
          </div>
        </div>
        <Link
          href={FREE_DEMO_HREF}
          className="mt-8 inline-block rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-6 py-3 text-sm font-bold text-white"
        >
          Request a Free Demo →
        </Link>
      </section>
    </main>
  );
}
