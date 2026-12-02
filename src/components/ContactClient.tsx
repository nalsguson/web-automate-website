"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DemoForm from "@/components/DemoForm";
import { CONTACT, SERVICES } from "@/lib/services";

function ContactInner() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || undefined;
  const preselectedService = serviceParam && SERVICES.some((s) => s.id === serviceParam)
    ? serviceParam
    : undefined;

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        <span className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200">
          Replies within 24 hours
        </span>
        <span className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200">
          Text-friendly — reach out any time
        </span>
        <span className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200">
          Frankfort, IL · building nationwide
        </span>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-brand-blue to-brand-teal text-xl">📞</span>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            Call or Text us
          </p>
          <p className="mt-1">
            <span className="rounded-full bg-brand-blue/20 px-2.5 py-0.5 text-xs font-bold text-blue-300">
              Text preferred
            </span>
          </p>
          <a href={CONTACT.phoneHref} className="mt-2 block text-xl font-bold text-white hover:text-brand-teal">
            {CONTACT.phoneDisplay}
          </a>
          <a href={CONTACT.phoneHref} className="mt-1 block text-sm font-bold text-brand-teal">
            Tap to call or text
          </a>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            The fastest way to reach us — text any time, call during the day.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-brand-teal to-brand-green text-xl">✉️</span>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            Email us
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-2 block break-all text-xl font-bold text-white hover:text-brand-teal"
          >
            {CONTACT.email}
          </a>
          <a href={`mailto:${CONTACT.email}`} className="mt-1 block text-sm font-bold text-brand-teal">
            Tap to email
          </a>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Send over your project details and we&apos;ll get back to you.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-brand-green to-brand-teal text-xl">🌐</span>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            Website
          </p>
          <a
            href={CONTACT.websiteUrl}
            className="mt-2 block text-xl font-bold text-white hover:text-brand-teal"
          >
            {CONTACT.website}
          </a>
          <a href={CONTACT.websiteUrl} className="mt-1 block text-sm font-bold text-brand-teal">
            Visit the live site
          </a>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Our live site — services, portfolio, and the free demo request.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-xl">📍</span>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            Based in
          </p>
          <p className="mt-2 text-xl font-bold text-white">Frankfort, IL</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Building websites for service businesses across the entire United
            States — everything is done online, so your location is never a
            barrier.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 text-xl">⏱️</span>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            Response time
          </p>
          <p className="mt-2 text-xl font-bold text-white">Within 24 hours</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Every demo request and message gets an answer within one business
            day — usually much faster.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-navy-850 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green text-xl">💬</span>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            Chat with us
          </p>
          <p className="mt-1">
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
              Online now
            </span>
          </p>
          <p className="mt-2 text-xl font-bold text-white">AI chatbot, 24/7</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Prefer to ask a quick question first? The chatbot in the
            bottom-right corner of every page can answer questions about any
            of our services, any time.
          </p>
          <p className="mt-3 text-sm font-bold text-brand-teal">
            Look for the chat button, bottom-right →
          </p>
        </div>
      </div>

      <section
        id="contact-demo-form"
        className="mt-14 scroll-mt-24 rounded-[2rem] bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green p-[2px]"
      >
        <div className="rounded-[calc(2rem-2px)] bg-navy-900 px-6 py-10 sm:px-10">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
              Free demo
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Request your{" "}
              <span className="grad-text">free demo</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-400">
              Tell us about your business and we&apos;ll reach out within 24
              hours to discuss your project — no spam, no obligation.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <span className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200">
                <b className="text-white">1</b> Tell us about your business
              </span>
              <span className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200">
                <b className="text-white">2</b> We reply within 24 hours
              </span>
              <span className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200">
                <b className="text-white">3</b> We build your system
              </span>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-2xl">
            <DemoForm preselectedService={preselectedService} />
          </div>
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
