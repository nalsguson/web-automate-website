"use client";

import { useState } from "react";

const RECORDINGS = [
  {
    date: "Nov 21 · 6:42 PM",
    duration: "2:14",
    tag: "Booked",
    tagCls: "bg-emerald-500/15 text-emerald-300",
    summary:
      "After-hours call about a water heater leaking in the basement. The caller was worried about water damage, so the receptionist booked the first appointment the next morning and texted the job details to the owner.",
  },
  {
    date: "Nov 20 · 11:05 AM",
    duration: "1:48",
    tag: "Booked",
    tagCls: "bg-emerald-500/15 text-emerald-300",
    summary:
      "Caller found the business on Google and asked for a price on drain cleaning. The receptionist quoted the standard service call and booked a Thursday afternoon visit.",
  },
  {
    date: "Nov 19 · 3:27 PM",
    duration: "0:58",
    tag: "Message taken",
    tagCls: "bg-sky-500/15 text-sky-300",
    summary:
      "Existing customer reporting a dripping kitchen faucet and asking whether it could wait. The receptionist explained the water-damage risk and booked a service visit for Friday.",
  },
  {
    date: "Nov 18 · 8:15 AM",
    duration: "1:22",
    tag: "Estimate booked",
    tagCls: "bg-amber-500/15 text-amber-300",
    summary:
      "New customer asked about replacing a sump pump before a trip out of town. The receptionist booked a free estimate and sent the caller a confirmation text.",
  },
];

const WAVE_BARS = [
  0.5, 0.9, 0.4, 1, 0.6, 0.85, 0.35, 0.95, 0.55, 0.75, 0.45, 1,
  0.6, 0.8, 0.5, 0.9, 0.4, 1, 0.6, 0.85, 0.35, 0.95, 0.55, 0.75,
];

const KPIS = [
  {
    label: "New leads this month",
    value: "37",
    delta: "+12%",
    icon: "🎯",
    bar: "from-blue-500 to-sky-400",
    numCls: "text-sky-300",
  },
  {
    label: "Phone calls",
    value: "52",
    delta: "+9%",
    icon: "📞",
    bar: "from-teal-500 to-teal-400",
    numCls: "text-teal-300",
  },
  {
    label: "Online bookings",
    value: "21",
    delta: "+16%",
    icon: "📅",
    bar: "from-emerald-500 to-green-400",
    numCls: "text-emerald-300",
  },
];

const ACTIVITY = [
  { date: "Nov 22", icon: "📝", dot: "bg-sky-400", text: "New demo request from website form" },
  { date: "Nov 21", icon: "🤖", dot: "bg-teal-400", text: "Chatbot booked a water-heater repair" },
  { date: "Nov 20", icon: "📞", dot: "bg-amber-400", text: "Voice receptionist took an after-hours call" },
  { date: "Nov 19", icon: "⭐", dot: "bg-amber-400", text: "New Google review received (5 stars)" },
];

function Recording({ rec }: { rec: (typeof RECORDINGS)[number] }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="rounded-xl border border-slate-700 bg-navy-900 p-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pause call recording" : "Play call recording"}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-brand-blue to-brand-green text-sm text-white"
        >
          {playing ? "⏸" : "▶"}
        </button>
        <span className="text-sm font-bold text-white">{rec.date}</span>
        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
          ⏱ {rec.duration}
        </span>
        <div className="flex h-6 items-center gap-[2px]" aria-hidden="true">
          {WAVE_BARS.map((f, i) => (
            <span
              key={i}
              className={`w-1 rounded-full bg-gradient-to-t from-blue-500 via-teal-400 to-emerald-400 ${playing ? "wave-bar" : ""}`}
              style={{ height: playing ? f * 22 : 6, animationDelay: `${i * 0.09}s` }}
            />
          ))}
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${rec.tagCls}`}>
          {rec.tag}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        <b className="text-teal-300">Call summary:</b> {rec.summary}
      </p>
    </div>
  );
}

// The demo's sample monthly report dashboard — owner-only view, sample
// data only, clearly labelled. No visits, traffic chart, lead-source
// bars, keyword table, or AI automation panel (those were removed).
export default function SampleDashboard() {
  return (
    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-slate-700 bg-[#0a1120]/95 p-6 sm:p-8">
      <div className="grad-bg absolute inset-x-0 top-0 h-[1.5px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-16 -top-10 h-48 w-48 rounded-full bg-teal-500/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" aria-hidden="true" />

      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-2xl font-bold text-white">
              Monthly Report —{" "}
              <span className="grad-text">Example Business</span>
            </h3>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
              <span className="rounded-full border border-slate-700 bg-navy-900 px-3 py-1 font-semibold text-slate-200">
                📅 Oct 24 – Nov 22, 2026
              </span>
              compared with the prior month
            </p>
          </div>
          <span className="rounded-full bg-amber-500/15 px-4 py-1.5 text-xs font-bold text-amber-300 ring-1 ring-amber-500/50">
            SAMPLE DATA — PREVIEW
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {KPIS.map((kpi) => (
            <div key={kpi.label} className="overflow-hidden rounded-2xl bg-black/30">
              <div className={`h-1 bg-gradient-to-r ${kpi.bar}`} aria-hidden="true" />
              <div className="p-4">
                <span className="text-2xl">{kpi.icon}</span>
                <p className={`mt-2 text-[40px] font-extrabold leading-none ${kpi.numCls}`}>
                  {kpi.value}
                </p>
                <p className="mt-2 text-sm text-slate-400">{kpi.label}</p>
                <p className="mt-2 text-xs text-slate-400">
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-300">
                    ▲ {kpi.delta}
                  </span>{" "}
                  vs prior month
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-white/5 to-emerald-500/15 p-5">
          <h4 className="text-xs font-bold uppercase tracking-widest text-amber-300">
            ✨ This month&apos;s highlights
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            <li>🌙 14 after-hours calls answered — none of them missed</li>
            <li>⭐ New 5-star Google review received Nov 19</li>
            <li>🔥 Busiest day: Friday — 6 new leads in one day</li>
          </ul>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">📞</span>
              <h4 className="font-bold text-white">Phone call recordings — sample</h4>
            </div>
            <p className="mt-1 text-sm text-slate-400">
              Every call your AI receptionist answers is recorded — and each one
              comes with an automatic summary of what the call was about, so you
              never have to listen back to know what happened.
            </p>
            <div className="mt-4 space-y-3">
              {RECORDINGS.map((rec) => (
                <Recording key={rec.date} rec={rec} />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-700 bg-navy-900 p-5">
            <div className="flex items-center gap-2">
              <span className="text-xl">⚡</span>
              <h4 className="font-bold text-white">Recent activity — sample</h4>
            </div>
            <ul className="relative mt-4 space-y-4">
              <span
                className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-sky-400 via-teal-400 to-amber-400"
                aria-hidden="true"
              />
              {ACTIVITY.map((a) => (
                <li key={a.date} className="relative flex gap-3 text-sm text-slate-300">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${a.dot} relative z-10`} />
                  <span>
                    {a.icon}{" "}
                    <b className="text-white">{a.date}</b> — {a.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          All figures on this page are sample data for illustration. They are not real client results.
        </p>
      </div>
    </div>
  );
}
