"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import DemoForm from "@/components/DemoForm";
import { RobotFace } from "@/components/Chatbot";
import { CONTACT, SERVICES } from "@/lib/services";

const STEPS = [
  "Tell us about your business",
  "We reply within 24 hours",
  "We build your system",
];

function PhoneIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function GlobeIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function MapPinIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ContactInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || undefined;
  const preselectedService = serviceParam && SERVICES.some((s) => s.id === serviceParam)
    ? serviceParam
    : undefined;

  return (
    <div>
      <Link href="/" className="text-sm font-semibold text-slate-400 hover:text-white">
        ← Back to home
      </Link>
      <div className="mb-10">
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">Contact</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Contact Web Automate — Frankfort, IL
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
          Questions about a website, online scheduling, an AI chatbot, an AI
          voice receptionist, or SEO for your service business? Reach out any
          way you like — we&apos;re based in Frankfort, Illinois, build for
          service businesses across the entire United States, and answer every
          request within 24 hours.
        </p>
      </div>

      <div className="-mt-6 mb-12 flex flex-wrap justify-center gap-2.5">
        <span className="flex items-center gap-2 rounded-full border border-[#22c55e]/40 bg-[#22c55e]/10 px-3.5 py-1.5 text-[13px] font-semibold text-green-200">
          <span className="pulse-dot h-2 w-2 rounded-full bg-[#22c55e]" />
          Replies within 24 hours
        </span>
        <span className="flex items-center gap-2 rounded-full border border-[#2e6bff]/40 bg-[#2e6bff]/10 px-3.5 py-1.5 text-[13px] font-semibold text-blue-200">
          <span className="h-2 w-2 rounded-full bg-[#2e6bff]" />
          Text-friendly — reach out any time
        </span>
        <span className="flex items-center gap-2 rounded-full border border-[#14b8a6]/40 bg-[#14b8a6]/10 px-3.5 py-1.5 text-[13px] font-semibold text-teal-200">
          <span className="h-2 w-2 rounded-full bg-[#14b8a6]" />
          Frankfort, IL · building nationwide
        </span>
      </div>

      {/* Info cards — copied from the demo artifact: 4px top bars, SVG
          icons, label row with inline chip, value, description, and the
          link pinned to the bottom of each card (flex-col + mt-auto). */}
      <address className="grid gap-4 not-italic sm:grid-cols-2 lg:grid-cols-3">
        <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#2e6bff]/80 hover:shadow-[0_18px_44px_-14px_rgba(46,107,255,0.65)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2e6bff] to-[#14b8a6]" aria-hidden="true" />
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2e6bff] to-[#1e40d8] text-white shadow-lg"><PhoneIcon /></span>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-300">
            Call or Text us
            <span className="rounded-full bg-[#2e6bff]/20 px-2 py-0.5 text-[11px] font-semibold normal-case tracking-normal text-blue-200">
              Text preferred
            </span>
          </p>
          <a href={CONTACT.phoneHref} className="font-display mt-1.5 text-[22px] font-extrabold leading-snug text-white underline-offset-4 hover:underline">
            {CONTACT.phoneDisplay}
          </a>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            The fastest way to reach us — text any time, call during the day.
          </p>
          <a href={CONTACT.phoneHref} className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-bold text-blue-300">
            Tap to call or text <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
        <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#14b8a6]/80 hover:shadow-[0_18px_44px_-14px_rgba(20,184,166,0.6)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#14b8a6] to-[#22c55e]" aria-hidden="true" />
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#14b8a6] to-[#0d9488] text-white shadow-lg"><MailIcon /></span>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-300">
            Email us
          </p>
          <a href={`mailto:${CONTACT.email}`} className="font-display mt-1.5 break-words text-[22px] font-extrabold leading-snug text-white underline-offset-4 hover:underline">
            {CONTACT.email}
          </a>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Send over your project details and we&apos;ll get back to you.
          </p>
          <a href={`mailto:${CONTACT.email}`} className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-bold text-teal-300">
            Tap to email <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
        <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#22c55e]/80 hover:shadow-[0_18px_44px_-14px_rgba(34,197,94,0.6)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#22c55e] to-[#14b8a6]" aria-hidden="true" />
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#22c55e] to-[#16a34a] text-white shadow-lg"><GlobeIcon /></span>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-green-300">
            Website
          </p>
          <a href={CONTACT.websiteUrl} target="_blank" rel="noreferrer" className="font-display mt-1.5 text-[22px] font-extrabold leading-snug text-white underline-offset-4 hover:underline">
            {CONTACT.website}
          </a>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Our live site — services, portfolio, and the free demo request.
          </p>
          <a href={CONTACT.websiteUrl} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-bold text-green-300">
            Visit the live site <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
        <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#f59e0b]/80 hover:shadow-[0_18px_44px_-14px_rgba(245,158,11,0.55)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#f59e0b] to-[#22c55e]" aria-hidden="true" />
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f59e0b] to-[#ea580c] text-white shadow-lg"><MapPinIcon /></span>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
            Based in
          </p>
          <p className="font-display mt-1.5 text-[22px] font-extrabold leading-snug text-white">Frankfort, IL</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Building websites for service businesses across the entire United
            States — everything is done online, so your location is never a
            barrier.
          </p>
        </div>
        <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#a855f7]/80 hover:shadow-[0_18px_44px_-14px_rgba(168,85,247,0.6)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#a855f7] to-[#2e6bff]" aria-hidden="true" />
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#a855f7] to-[#7c3aed] text-white shadow-lg"><ClockIcon /></span>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-purple-300">
            Response time
          </p>
          <p className="font-display mt-1.5 text-[22px] font-extrabold leading-snug text-white">Within 24 hours</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Every demo request and message gets an answer within one business
            day — usually much faster.
          </p>
        </div>
        <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#14b8a6]/40 bg-gradient-to-br from-[#2e6bff]/20 via-[#14b8a6]/15 to-[#22c55e]/20 p-6 transition duration-200 hover:-translate-y-1 hover:border-[#14b8a6]/80 hover:shadow-[0_18px_44px_-14px_rgba(20,184,166,0.6)]">
          <div className="grad-bg absolute inset-x-0 top-0 h-1" aria-hidden="true" />
          <span className="grad-bg inline-flex h-12 w-12 items-center justify-center rounded-2xl">
            <RobotFace className="h-8 w-8" />
          </span>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-teal-300">
            Chat with us
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22c55e]/20 px-2 py-0.5 text-[11px] font-semibold normal-case tracking-normal text-green-200">
              <span className="pulse-dot h-2 w-2 rounded-full bg-[#22c55e]" />
              Online now
            </span>
          </p>
          <p className="font-display mt-1.5 text-[22px] font-extrabold leading-snug text-white">AI chatbot, 24/7</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Prefer to ask a quick question first? The chatbot in the
            bottom-right corner of every page can answer questions about any
            of our services, any time.
          </p>
          <p className="mt-3 text-sm font-bold text-teal-300">
            Look for the chat button, bottom-right →
          </p>
        </div>
      </address>

      <section id="contact-demo-form" className="mx-auto mt-16 max-w-4xl scroll-mt-20">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-400">
            Free demo
          </p>
          <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Request your <span className="grad-text">free demo</span>
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Tell us about your business and we&apos;ll reach out within 24
            hours to discuss your project — no spam, no obligation.
          </p>
          <ol className="mt-6 flex flex-col items-center gap-2.5 min-[560px]:flex-row min-[560px]:justify-center">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-center gap-2.5">
                {i > 0 && (
                  <span className="hidden text-slate-500 min-[560px]:inline" aria-hidden="true">
                    →
                  </span>
                )}
                <span className="flex items-center rounded-full border border-white/10 bg-[#0d1526] py-2 pl-2 pr-4 text-[13px] font-semibold text-slate-200">
                  <span className="grad-bg mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold text-white">
                    {i + 1}
                  </span>
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grad-bg mt-8 rounded-[26px] p-[1.5px] shadow-[0_24px_60px_-20px_rgba(20,184,166,0.45)]">
          <DemoForm preselectedService={preselectedService} />
        </div>
      </section>
    </div>
  );
}

export default function ContactClient() {
  return (
    <Suspense>
      <ContactInner />
    </Suspense>
  );
}
