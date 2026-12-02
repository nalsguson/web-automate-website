"use client";

import { useState } from "react";

const RECORDINGS = [
  {
    date: "Nov 21 · 6:42 PM",
    duration: "2:14",
    tag: "Booked",
    summary:
      "After-hours call about a water heater leaking in the basement. The caller was worried about water damage, so the receptionist booked the first appointment the next morning and texted the job details to the owner.",
  },
  {
    date: "Nov 20 · 11:05 AM",
    duration: "1:48",
    tag: "Booked",
    summary:
      "Caller found the business on Google and asked for a price on drain cleaning. The receptionist quoted the standard service call and booked a Thursday afternoon visit.",
  },
  {
    date: "Nov 19 · 3:27 PM",
    duration: "0:58",
    tag: "Message taken",
    summary:
      "Existing customer reporting a dripping kitchen faucet and asking whether it could wait. The receptionist explained the water-damage risk and booked a service visit for Friday.",
  },
  {
    date: "Nov 18 · 8:15 AM",
    duration: "1:22",
    tag: "Estimate booked",
    summary:
      "New customer asked about replacing a sump pump before a trip out of town. The receptionist booked a free estimate and sent the caller a confirmation text.",
  },
];

const WAVE_BARS = [0.5, 0.9, 0.4, 1, 0.6, 0.85, 0.35, 0.95, 0.55, 0.75, 0.45, 1, 0.6, 0.8];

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
        <div className="flex h-6 items-center gap-[2px]" aria-hidden="true">
          {WAVE_BARS.map((f, i) => (
            <span
              key={i}
              className={`w-1 rounded-full bg-gradient-to-t from-blue-500 to-emerald-400 ${playing ? "wave-bar" : ""}`}
              style={{ height: playing ? f * 22 : 6, animationDelay: `${i * 0.09}s` }}
            />
          ))}
        </div>
        <span className="text-sm font-bold text-white">{rec.date}</span>
        <span className="text-sm text-slate-400">⏱ {rec.duration}</span>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
          {rec.tag}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">
        <b className="text-white">Call summary:</b> {rec.summary}
      </p>
    </div>
  );
}

// The demo's sample monthly report dashboard — owner-only view, sample
// data only, clearly labelled. No visits, traffic chart, lead-source
// bars, keyword table, or AI automation panel (those were removed).
export default function SampleDashboard() {
  return (
    <div className="rounded-2xl border border-slate-700 bg-navy-850 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-bold text-white">Monthly Report — Example Business</h3>
          <p className="mt-1 text-slate-400">📅 Oct 24 – Nov 22, 2026 · compared with the prior month</p>
        </div>
        <span className="rounded-full bg-amber-500/15 px-4 py-1.5 text-xs font-bold text-amber-300">
          SAMPLE DATA — PREVIEW
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          ["New leads this month", "37", "▲ +12% vs prior month"],
          ["Phone calls", "52", "▲ +9% vs prior month"],
          ["Online bookings", "21", "▲ +16% vs prior month"],
        ].map(([label, value, delta]) => (
          <div key={label} className="rounded-xl border border-slate-700 bg-navy-900 p-4">
            <p className="text-3xl font-extrabold text-white">{value}</p>
            <p className="mt-1 text-sm text-slate-400">{label}</p>
            <p className="mt-1 text-xs font-semibold text-brand-green">{delta}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-5">
        <h4 className="font-bold text-amber-200">✨ This month&apos;s highlights</h4>
        <ul className="mt-3 space-y-2 text-sm text-slate-200">
          <li>🌙 14 after-hours calls answered — none of them missed</li>
          <li>⭐ New 5-star Google review received Nov 19</li>
          <li>🔥 Busiest day: Friday — 6 new leads in one day</li>
        </ul>
      </div>

      <div className="mt-6">
        <h4 className="font-bold text-white">Phone call recordings — sample</h4>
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

      <div className="mt-6 rounded-xl border border-slate-700 bg-navy-900 p-5">
        <h4 className="font-bold text-white">Recent activity — sample</h4>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          <li>📝 <b className="text-white">Nov 22</b> — New demo request from website form</li>
          <li>🤖 <b className="text-white">Nov 21</b> — Chatbot booked a water-heater repair</li>
          <li>📞 <b className="text-white">Nov 20</b> — Voice receptionist took an after-hours call</li>
          <li>⭐ <b className="text-white">Nov 19</b> — New Google review received (5 stars)</li>
        </ul>
      </div>

      <p className="mt-6 text-center text-xs text-slate-500">
        All figures on this page are sample data for illustration. They are not real client results.
      </p>
    </div>
  );
}
