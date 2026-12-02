import Link from "next/link";
import { SERVICES, CONTACT } from "@/lib/services";
import { FREE_DEMO_HREF } from "@/lib/site";
import DemoForm from "@/components/DemoForm";
import Portfolio from "@/components/Portfolio";
import ServiceMock from "@/components/ServiceMock";
import SampleDashboard from "@/components/SampleDashboard";
import type { ServiceId } from "@/lib/services";

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-teal">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-slate-300">{sub}</p>}
    </div>
  );
}

// Teal pill eyebrow used above the About, Results, and How headings —
// copied from the demo artifact.
function PillEyebrow({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-teal-300">
      <span className="h-1.5 w-1.5 rounded-full bg-teal-300" aria-hidden="true" />
      {children}
    </p>
  );
}

function ChartIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}

function CalendarIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// Why-it-works cards — per-card tile, top bar, and hover glow, copied
// from the demo artifact.
const WHY = [
  {
    icon: "🔍",
    title: "Built to be found",
    body: "Keyword-mapped service pages and local SEO, so customers searching for your service in your town can actually find you.",
    tile: "bg-blue-500/15 ring-blue-400/40",
    bar: "from-[#2e6bff] to-[#38bdf8]",
    hover: "hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_16px_44px_-14px_rgba(46,107,255,0.55)]",
  },
  {
    icon: "📅",
    title: "Built to book",
    body: "Scheduling on your site means a visitor can become a booking in minutes — any time of day, not just during office hours.",
    tile: "bg-teal-400/15 ring-teal-300/40",
    bar: "from-[#14b8a6] to-[#2dd4bf]",
    hover: "hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-[0_16px_44px_-14px_rgba(20,184,166,0.5)]",
  },
  {
    icon: "🤖",
    title: "Built to answer",
    body: "The chatbot and voice receptionist answer when you can't, so a missed call stops being a lost job.",
    tile: "bg-emerald-400/15 ring-emerald-300/40",
    bar: "from-[#22c55e] to-[#4ade80]",
    hover: "hover:-translate-y-1 hover:border-emerald-300/60 hover:shadow-[0_16px_44px_-14px_rgba(34,197,94,0.5)]",
  },
  {
    icon: "📊",
    title: "Built to be measured",
    body: "A monthly report shows your new leads, phone calls, and online bookings — plus a recording and an automatic summary of every call, so you can see what's happening, not guess.",
    tile: "bg-amber-400/15 ring-amber-300/40",
    bar: "from-[#f59e0b] to-[#fbbf24]",
    hover: "hover:-translate-y-1 hover:border-amber-300/60 hover:shadow-[0_16px_44px_-14px_rgba(245,158,11,0.5)]",
  },
];

// The three outcome cards under "What the system is built to do" — SVG
// stroke icons in coloured tiles, copied from the demo artifact.
const OUTCOMES = [
  {
    icon: ChartIcon,
    title: "More visibility",
    body: "Show up in Google Search and Maps for the services and towns you serve.",
    tile: "bg-blue-500/15 text-blue-300 ring-blue-400/40",
    bar: "from-[#2e6bff] to-[#38bdf8]",
    hover: "hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_16px_44px_-14px_rgba(46,107,255,0.55)]",
  },
  {
    icon: CalendarIcon,
    title: "More bookings",
    body: "Visitors can book online, chat, or call — and get an answer either way.",
    tile: "bg-teal-400/15 text-teal-300 ring-teal-300/40",
    bar: "from-[#14b8a6] to-[#2dd4bf]",
    hover: "hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-[0_16px_44px_-14px_rgba(20,184,166,0.5)]",
  },
  {
    icon: PhoneIcon,
    title: "Less missed business",
    body: "After-hours calls and chats are answered and captured instead of lost.",
    tile: "bg-emerald-400/15 text-emerald-300 ring-emerald-300/40",
    bar: "from-[#22c55e] to-[#4ade80]",
    hover: "hover:-translate-y-1 hover:border-emerald-300/60 hover:shadow-[0_16px_44px_-14px_rgba(34,197,94,0.5)]",
  },
];

// The four "From first call to live website" steps — per-step gradient
// number circles, shared blue card-glow hover, copied from the demo.
const STEPS = [
  {
    n: "1",
    title: "Request a free demo",
    body: "Fill out the form below. Tell us about your business and what you need.",
    chip: "from-[#2e6bff] to-[#38bdf8] shadow-[0_8px_24px_-6px_rgba(46,107,255,0.65)]",
  },
  {
    n: "2",
    title: "We reach out within 24 hours",
    body: "We talk through your project, your services, and your town.",
    chip: "from-[#1e9bd7] to-[#14b8a6] shadow-[0_8px_24px_-6px_rgba(20,155,200,0.6)]",
  },
  {
    n: "3",
    title: "We build your system",
    body: "Website, scheduling, chatbot, voice receptionist, and SEO — built around your business and your town.",
    chip: "from-[#14b8a6] to-[#1fae7a] shadow-[0_8px_24px_-6px_rgba(20,184,166,0.6)]",
  },
  {
    n: "4",
    title: "You go live and get booked",
    body: "Your site goes live, customers find you, and bookings start coming in.",
    chip: "from-[#1fae7a] to-[#22c55e] shadow-[0_8px_24px_-6px_rgba(34,197,94,0.6)]",
  },
];

// Home page section order — exactly the demo's: Hero → Services →
// Portfolio → Sample Dashboard → About + Why → Results + How It Works →
// Contact (free demo form) → Footer.
export default function Home() {
  return (
    <div>
      {/* ---------- Hero ---------- */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,107,255,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(20,184,166,0.18),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <p className="inline-block rounded-full border border-brand-teal/40 bg-brand-teal/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-teal">
              Based in Frankfort, IL · Building for businesses nationwide
            </p>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              <span className="bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green bg-clip-text text-transparent">
                Websites That Rank.
              </span>{" "}
              <br />
              <span className="bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green bg-clip-text text-transparent">
                Systems That Run Themselves.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              We build websites for service businesses — with online
              scheduling, an AI chatbot, an AI voice receptionist, and SEO
              built in — so you get found on Google and never miss a customer
              again. We&apos;re based in Frankfort, Illinois, and everything
              is built and delivered online, so we work with businesses across
              the entire United States.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href="#services" className="rounded-full border border-slate-500 px-7 py-3.5 font-bold text-white hover:border-white">
                See Our Services
              </a>
              <Link href={FREE_DEMO_HREF} className="rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-7 py-3.5 font-bold text-white shadow-lg shadow-brand-blue/30">
                Request a Free Demo →
              </Link>
            </div>
            <p className="mt-5 text-sm text-slate-400">
              📞 <a href={CONTACT.phoneHref} className="text-white hover:underline">{CONTACT.phoneDisplay}</a>
              {"  ·  ✉️ "}
              <a href={`mailto:${CONTACT.email}`} className="text-white hover:underline">{CONTACT.email}</a>
            </p>
          </div>

          {/* Hero sample dashboard preview — copied from the demo artifact:
              max-w-3xl, 3 stats only, no visits. */}
          <div className="relative mx-auto mt-12 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0a1120]/95 p-5 text-left shadow-[0_30px_80px_-20px_rgba(46,107,255,0.35)] sm:p-6">
            <div className="grad-bg absolute inset-x-0 top-0 h-1" aria-hidden="true" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[15px] font-bold text-white">Sample Dashboard — Preview</p>
              <span className="rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-bold tracking-wide text-amber-300">SAMPLE DATA — PREVIEW</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
              {[
                ["37", "New leads this month", "from-[#2e6bff] to-[#38bdf8]", "text-sky-300"],
                ["52", "Phone calls", "from-[#14b8a6] to-[#2dd4bf]", "text-teal-300"],
                ["21", "Online bookings", "from-[#22c55e] to-[#4ade80]", "text-emerald-300"],
              ].map(([value, label, bar, numCls]) => (
                <div key={label} className="relative overflow-hidden rounded-xl bg-black/40 px-3 py-4 text-center">
                  <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${bar}`} aria-hidden="true" />
                  <p className={`font-display text-[26px] font-extrabold leading-none ${numCls}`}>{value}</p>
                  <p className="mt-1.5 text-xs text-slate-400">{label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">
              Example only — this is what your monthly report could look like. Not real client results.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6">
        <SectionHead
          eyebrow="What we do"
          title="Five services. One system that works for you."
          sub="Everything a local service business needs to get found, get calls, and get booked — built to work together."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.id} className="card-glow flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] transition">
              <ServiceMock kind={s.id as ServiceId} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold leading-snug text-white"><span className="mr-2">{s.icon}</span>{s.title}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-teal">{s.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{s.body}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2"><span className="text-emerald-400">✓</span>{b}</li>
                  ))}
                </ul>
                <Link href={`/services/${s.id}`} className="mt-5 text-sm font-bold text-brand-teal hover:text-white">
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Portfolio ---------- */}
      <section id="portfolio" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6">
        <SectionHead
          eyebrow="Portfolio"
          title="Building Websites That Drive Results"
          sub="Demo website designs we've built to show what's possible — one for every kind of service business, in iPhone and desktop views. Real client websites will join them here as projects launch."
        />
        <Portfolio />
        <div className="mt-10 text-center">
          <Link href="/portfolio" className="inline-block rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-7 py-3.5 font-bold text-white">
            View Full Portfolio
          </Link>
        </div>
      </section>

      {/* ---------- Sample Dashboard ---------- */}
      <section id="dashboard" className="scroll-mt-20 px-4 py-14 sm:px-6">
        <div className="mx-auto w-full max-w-6xl">
          <SampleDashboard />
        </div>
      </section>

      {/* ---------- About + Why (merged) ---------- */}
      <section id="about" className="relative scroll-mt-20 overflow-hidden px-4 py-14 sm:px-6">
        <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <PillEyebrow>About · Why Web Automate</PillEyebrow>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight text-white sm:text-[40px]">
              Built for the businesses <span className="grad-text">Google forgets.</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Most local service businesses are great at their trade and
              invisible online. No website, or a thin one nobody finds. No
              online booking. Missed calls after hours. Web Automate exists to
              fix that — a website that ranks, and systems that answer, book,
              and follow up even when you&apos;re on a job.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              We&apos;re based in Frankfort, IL, and we build for service
              businesses like plumbers, electricians, HVAC, painters, cleaners,
              and contractors — plus every other trade on our Industries page
              — the businesses that keep a town running. One system: a website,
              scheduling, an AI chatbot, an AI voice receptionist, and SEO,
              working together. And because everything happens online — the
              demo, the build, the launch, the monthly report — we build for
              service businesses across the Chicago suburbs and the entire
              United States, with your SEO always aimed at your town and your
              customers, never ours.
            </p>
          </div>
          <div id="why" className="mt-12 scroll-mt-24">
            <h3 className="font-display text-center text-2xl font-extrabold text-white sm:text-3xl">Why it works</h3>
            <div className="grad-bg mx-auto mt-3 h-1 w-16 rounded-full" aria-hidden="true" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHY.map((w) => (
                <article key={w.title} className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-5 transition duration-200 ${w.hover}`}>
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${w.bar}`} aria-hidden="true" />
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-[22px] ring-1 ${w.tile}`}>{w.icon}</span>
                  <h4 className="mt-3 text-base font-bold text-white">{w.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{w.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Results + How It Works (merged) ---------- */}
      <section id="results" className="relative scroll-mt-20 overflow-hidden bg-[#070b14] px-4 py-12 sm:px-6">
        <div className="grad-bg absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <PillEyebrow>Results</PillEyebrow>
            <h2 className="font-display mx-auto mt-4 text-center text-3xl font-extrabold leading-tight text-white sm:text-[40px]">
              What the <span className="grad-text">system</span> is built to do
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              No inflated promises. Here&apos;s what a finished Web Automate system is designed to deliver for a local service business.
            </p>
          </div>
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
            {OUTCOMES.map((o) => (
              <div key={o.title} className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-5 transition duration-200 ${o.hover}`}>
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${o.bar}`} aria-hidden="true" />
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${o.tile}`}>
                  <o.icon />
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{o.body}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-teal-400/25 bg-teal-400/[0.06] p-5 text-center">
            <p className="text-sm leading-relaxed text-slate-300">
              We don&apos;t guarantee a #1 ranking — nobody honest can. The
              system is built to give your business the best possible shot at
              ranking, and to turn the traffic you do get into real bookings.
            </p>
          </div>
          <div id="how" className="relative mt-6 scroll-mt-24 pt-6">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" aria-hidden="true" />
            <div className="mx-auto mb-8 max-w-3xl text-center">
              <PillEyebrow>How it works</PillEyebrow>
              <h3 className="font-display mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                From first call to <span className="grad-text">live website</span>
              </h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <article key={s.n} className="card-glow rounded-2xl border border-white/10 bg-[#0d1526] p-5">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br font-display text-base font-extrabold text-white ${s.chip}`}>{s.n}</span>
                  <h4 className="mt-3 text-base font-bold text-white">{s.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Contact / Demo form ---------- */}
      <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 sm:px-6">
        <SectionHead
          eyebrow="Free demo"
          title="Request your free demo"
          sub="Tell us about your business. We'll reach out within 24 hours to discuss your project — no spam, no obligation."
        />
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-5 rounded-2xl border border-slate-700 bg-navy-850 p-6">
              <div>
                <p className="text-sm font-semibold text-slate-400">Call or Text us <span className="ml-1 rounded-full bg-brand-teal/15 px-2 py-0.5 text-xs font-semibold text-brand-teal">Text preferred</span></p>
                <a href={CONTACT.phoneHref} className="text-xl font-bold text-white hover:underline">{CONTACT.phoneDisplay}</a>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-400">Email us</p>
                <a href={`mailto:${CONTACT.email}`} className="text-xl font-bold text-white hover:underline">{CONTACT.email}</a>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-400">Website</p>
                <a href={CONTACT.websiteUrl} className="text-xl font-bold text-white hover:underline">{CONTACT.website}</a>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-400">Based in</p>
                <p className="text-xl font-bold text-white">{CONTACT.location}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  Building websites for service businesses across the entire
                  United States — everything is done online, so your location
                  is never a barrier.
                </p>
              </div>
              <p className="border-t border-slate-700 pt-4 text-sm leading-relaxed text-slate-300">
                Prefer to talk first? Call or email — or ask the chatbot in the
                bottom-right corner about any of our services.
              </p>
            </div>
          </div>
          <div className="lg:col-span-3">
            <DemoForm />
          </div>
        </div>
      </section>
    </div>
  );
}
