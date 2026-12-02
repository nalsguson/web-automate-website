"use client";

import { useState } from "react";
import Link from "next/link";
import { FREE_DEMO_HREF } from "@/lib/site";

function money(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

function jobs(n: number): string {
  return Number.isInteger(n) ? `${n}` : n.toFixed(1);
}

export default function RoiCalculatorPage() {
  const [jobValue, setJobValue] = useState(850);
  const [inquiries, setInquiries] = useState(40);
  const [missedPct, setMissedPct] = useState(30);
  const [closePct, setClosePct] = useState(40);

  const missed = (inquiries * missedPct) / 100;
  const recoveredJobs = (missed * closePct) / 100;
  const monthly = recoveredJobs * jobValue;
  const yearly = monthly * 12;

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h2 className="sr-only">Return on investment calculator</h2>
      <Link href="/" className="text-sm font-semibold text-slate-400 hover:text-white">
        ← Back to home
      </Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
        ROI Calculator
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        What are missed calls costing you?
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
        Run your own numbers. Most service businesses miss more inquiries
        than they think — after hours, on jobs, on weekends. This shows what
        answering every one of them could be worth.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <form
          className="space-y-8 rounded-3xl border border-slate-800 bg-navy-850 p-6 sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label htmlFor="roi-job-value" className="block font-bold text-white">
              Average job value ($)
            </label>
            <input
              id="roi-job-value"
              type="number"
              min={0}
              max={1000000}
              step={10}
              value={jobValue}
              onChange={(e) => setJobValue(Math.max(0, Number(e.target.value) || 0))}
              className="mt-3 w-full rounded-xl border border-slate-600 bg-navy-900 px-4 py-3 text-white focus:border-brand-teal focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="roi-inquiries" className="block font-bold text-white">
              New inquiries per month (calls, forms, chats)
            </label>
            <input
              id="roi-inquiries"
              type="number"
              min={0}
              max={100000}
              step={1}
              value={inquiries}
              onChange={(e) => setInquiries(Math.max(0, Number(e.target.value) || 0))}
              className="mt-3 w-full rounded-xl border border-slate-600 bg-navy-900 px-4 py-3 text-white focus:border-brand-teal focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="roi-missed" className="block font-bold text-white">
              Share that go unanswered — {missedPct}%
            </label>
            <input
              id="roi-missed"
              type="range"
              min={0}
              max={90}
              step={1}
              value={missedPct}
              onChange={(e) => setMissedPct(Number(e.target.value))}
              className="mt-3 w-full accent-emerald-400"
            />
            <p className="mt-2 text-sm text-slate-400">
              Calls after hours, while you&apos;re on a job, or that hit
              voicemail and never call back.
            </p>
          </div>
          <div>
            <label htmlFor="roi-close" className="block font-bold text-white">
              Of the ones you do answer, how many become jobs? — {closePct}%
            </label>
            <input
              id="roi-close"
              type="range"
              min={0}
              max={100}
              step={1}
              value={closePct}
              onChange={(e) => setClosePct(Number(e.target.value))}
              className="mt-3 w-full accent-emerald-400"
            />
          </div>
        </form>

        <div aria-live="polite" className="rounded-3xl border border-slate-700 bg-gradient-to-br from-[#0a1122] via-[#0d1a33] to-[#071410] p-6 sm:p-8">
          <div className="space-y-6">
            <div>
              <p className="text-sm text-slate-400">Inquiries slipping away each month</p>
              <p className="mt-1 text-4xl font-extrabold text-white">{jobs(missed)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Extra jobs if every one got answered</p>
              <p className="mt-1 text-4xl font-extrabold text-white">
                {jobs(recoveredJobs)} <span className="text-lg text-slate-400">/ month</span>
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-400">extra revenue / month</p>
              <p className="grad-text mt-1 text-5xl font-extrabold">{money(monthly)}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">extra revenue / year</p>
              <p className="mt-1 text-4xl font-extrabold text-white">{money(yearly)}</p>
            </div>
          </div>
          <p className="mt-8 leading-relaxed text-slate-300">
            That&apos;s the math behind the system: a website that ranks,
            scheduling that books at midnight, a chatbot that answers
            instantly, and a voice receptionist for the calls you&apos;d miss.
            Even one recovered job a month changes the picture.
          </p>
          <Link
            href={FREE_DEMO_HREF}
            className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-6 py-3 text-sm font-bold text-white"
          >
            Request a Free Demo →
          </Link>
          <p className="mt-4 text-xs text-slate-500">
            Estimate only, based on the numbers you entered — not a guarantee
            of results.
          </p>
        </div>
      </div>
    </main>
  );
}
