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

      <address className="grid gap-4 not-italic sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:-translate-y-1 hover:border-[#2e6bff]/80 hover:shadow-[0_12px_40px_-12px_rgba(46,107,255,0.65)]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#2e6bff] to-[#14b8a6]" aria-hidden="true" />
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#2e6bff] to-[#1e40d8] text-xl">📞</span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-blue-300">
            Call or Text us
          </p>
          <p className="mt-1">
            <span className="rounded-full bg-[#2e6bff]/20 px-2.5 py-0.5 text-xs font-bold text-blue-200">
              Text preferred
            </span>
          </p>
          <a href={CONTACT.phoneHref} className="mt-2 block text-[22px] font-extrabold text-white hover:text-blue-300">
            {CONTACT.phoneDisplay}
          </a>
          <a href={CONTACT.phoneHref} className="mt-1 block text-sm font-bold text-blue-300">
            Tap to call or text →
          </a>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            The fastest way to reach us — text any time, call during the day.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:-translate-y-1 hover:border-[#14b8a6]/80 hover:shadow-[0_12px_40px_-12px_rgba(20,184,166,0.6)]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#14b8a6] to-[#22c55e]" aria-hidden="true" />
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#14b8a6] to-[#0d9488] text-xl">✉️</span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-teal-300">
            Email us
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-2 block break-all text-[22px] font-extrabold text-white hover:text-teal-300"
          >
            {CONTACT.email}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="mt-1 block text-sm font-bold text-teal-300">
            Tap to email →
          </a>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Send over your project details and we&apos;ll get back to you.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:-translate-y-1 hover:border-[#22c55e]/80 hover:shadow-[0_12px_40px_-12px_rgba(34,197,94,0.6)]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#22c55e] to-[#14b8a6]" aria-hidden="true" />
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-xl">🌐</span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-green-300">
            Website
          </p>
          <a
            href={CONTACT.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 block text-[22px] font-extrabold text-white hover:text-green-300"
          >
            {CONTACT.website}
          </a>
          <a href={CONTACT.websiteUrl} target="_blank" rel="noreferrer" className="mt-1 block text-sm font-bold text-green-300">
            Visit the live site →
          </a>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Our live site — services, portfolio, and the free demo request.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:-translate-y-1 hover:border-[#f59e0b]/80 hover:shadow-[0_12px_40px_-12px_rgba(245,158,11,0.55)]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#f59e0b] to-[#22c55e]" aria-hidden="true" />
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#f59e0b] to-[#ea580c] text-xl">📍</span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-amber-300">
            Based in
          </p>
          <p className="mt-2 text-[22px] font-extrabold text-white">Frankfort, IL</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Building websites for service businesses across the entire United
            States — everything is done online, so your location is never a
            barrier.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1526] p-6 transition hover:-translate-y-1 hover:border-[#a855f7]/80 hover:shadow-[0_12px_40px_-12px_rgba(168,85,247,0.6)]">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#a855f7] to-[#2e6bff]" aria-hidden="true" />
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-[#a855f7] to-[#7c3aed] text-xl">⏱️</span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-purple-300">
            Response time
          </p>
          <p className="mt-2 text-[22px] font-extrabold text-white">Within 24 hours</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Every demo request and message gets an answer within one business
            day — usually much faster.
          </p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-[#14b8a6]/40 bg-gradient-to-br from-[#2e6bff]/20 via-[#14b8a6]/15 to-[#22c55e]/20 p-6 transition hover:-translate-y-1 hover:border-[#14b8a6]/80 hover:shadow-[0_12px_40px_-12px_rgba(20,184,166,0.6)]">
          <div className="grad-bg absolute inset-x-0 top-0 h-px" aria-hidden="true" />
          <span className="grad-bg flex h-12 w-12 items-center justify-center rounded-2xl">
            <RobotFace className="h-8 w-8" />
          </span>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-teal-300">
            Chat with us
          </p>
          <p className="mt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22c55e]/20 px-2.5 py-0.5 text-xs font-bold text-green-200">
              <span className="pulse-dot h-2 w-2 rounded-full bg-[#22c55e]" />
              Online now
            </span>
          </p>
          <p className="mt-2 text-[22px] font-extrabold text-white">AI chatbot, 24/7</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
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
