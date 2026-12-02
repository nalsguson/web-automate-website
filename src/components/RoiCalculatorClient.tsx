"use client";

import { useState } from "react";
import Link from "next/link";
import { FREE_DEMO_HREF } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";

// ROI Calculator — layout, inputs, defaults, results, and disclaimer
// copied exactly from the demo artifact's RoiPage.
function money(n: number): string {
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

function jobs(n: number): string {
  return Number.isInteger(n) ? `${n}` : n.toFixed(1);
}

export default function RoiCalculatorClient() {
  const [jobValue, setJobValue] = useState(850);
  const [inquiries, setInquiries] = useState(40);
  const [missedPct, setMissedPct] = useState(30);
  const [closePct, setClosePct] = useState(40);

  const missed = (inquiries * missedPct) / 100;
  const recoveredJobs = (missed * closePct) / 100;
  const monthly = recoveredJobs * jobValue;
  const yearly = monthly * 12;

  return (
      <section className="border-b border-slate-800 bg-[#0d1526]/50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto w-full max-w-7xl">
          <h2 className="sr-only">Return on investment calculator</h2>
          <div className="mx-auto mb-12 mt-8 max-w-3xl text-center">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "ROI Calculator" },
              ]}
            />
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-[#14b8a6]">
              ROI Calculator
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              What are missed calls costing you?
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-300">
              Run your own numbers. Most service businesses miss more inquiries
              than they think — after hours, on jobs, on weekends. This shows what
              answering every one of them could be worth.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-2">
            <form
              className="rounded-2xl border border-white/10 bg-[#0d1526] p-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="roi-job-value" className="mb-1.5 block text-sm font-semibold text-white">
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
                    className="w-full rounded-xl border border-white/10 bg-[#131f38] px-4 py-3 text-[15px] text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="roi-inquiries" className="mb-1.5 block text-sm font-semibold text-white">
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
                    className="w-full rounded-xl border border-white/10 bg-[#131f38] px-4 py-3 text-[15px] text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="roi-missed" className="mb-1.5 block text-sm font-semibold text-white">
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
                    className="w-full accent-emerald-500"
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Calls after hours, while you&apos;re on a job, or that hit
                    voicemail and never call back.
                  </p>
                </div>
                <div>
                  <label htmlFor="roi-close" className="mb-1.5 block text-sm font-semibold text-white">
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
                    className="w-full accent-emerald-500"
                  />
                </div>
              </div>
            </form>

            <div aria-live="polite" className="rounded-2xl border border-white/10 bg-[#0d1526] p-6">
              <p className="text-sm text-slate-400">Inquiries slipping away each month</p>
              <p className="font-display mt-1 text-3xl font-extrabold text-white">{jobs(missed)}</p>
              <p className="mt-5 text-sm text-slate-400">Extra jobs if every one got answered</p>
              <p className="font-display mt-1 text-3xl font-extrabold text-white">
                {jobs(recoveredJobs)} <span className="text-base font-bold text-slate-400">/ month</span>
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-black/40 px-4 py-4 text-center">
                  <p className="grad-text font-display text-2xl font-extrabold">{money(monthly)}</p>
                  <p className="mt-1 text-xs text-slate-400">extra revenue / month</p>
                </div>
                <div className="rounded-xl bg-black/40 px-4 py-4 text-center">
                  <p className="grad-text font-display text-2xl font-extrabold">{money(yearly)}</p>
                  <p className="mt-1 text-xs text-slate-400">extra revenue / year</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-400">
                That&apos;s the math behind the system: a website that ranks,
                scheduling that books at midnight, a chatbot that answers
                instantly, and a voice receptionist for the calls you&apos;d miss.
                Even one recovered job a month changes the picture.
              </p>
              <Link
                href={FREE_DEMO_HREF}
                className="grad-bg mt-5 block w-full rounded-full px-6 py-3.5 text-center text-base font-bold text-white"
              >
                Request a Free Demo →
              </Link>
              <p className="mt-3 text-center text-xs text-slate-500">
                Estimate only, based on the numbers you entered — not a guarantee of results.
              </p>
            </div>
          </div>
        </div>
      </section>
  );
}
