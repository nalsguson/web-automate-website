"use client";

import { useEffect, useRef, useState } from "react";

// Monthly Report — Example Business. Header, KPI cards, highlights band,
// call recordings, recent activity, and footer disclaimer copied exactly
// from the demo dashboard (screenshot): same copy, emojis, tag colors,
// date formats, and layout. The three 288px blue/emerald/teal glows live
// INSIDE this card; the section itself is plain (no background, no border).
const RECORDINGS = [
  {
    date: "Nov 21 · 6:42 PM",
    duration: "2:14",
    tag: "Booked",
    tagClass: "bg-emerald-400/15 text-emerald-300 ring-emerald-300/30",
    summary:
      "After-hours call about a water heater leaking in the basement. The caller was worried about water damage, so the receptionist booked the first appointment the next morning and texted the job details to the owner.",
  },
  {
    date: "Nov 20 · 11:05 AM",
    duration: "1:48",
    tag: "Booked",
    tagClass: "bg-emerald-400/15 text-emerald-300 ring-emerald-300/30",
    summary:
      "Caller found the business on Google and asked for a price on drain cleaning. The receptionist quoted the standard service call and booked a Thursday afternoon visit.",
  },
  {
    date: "Nov 19 · 3:27 PM",
    duration: "0:58",
    tag: "Message taken",
    tagClass: "bg-sky-400/15 text-sky-300 ring-sky-300/30",
    summary:
      "Existing customer reporting a dripping kitchen faucet and asking whether it could wait. The receptionist explained the water-damage risk and booked a service visit for Friday.",
  },
  {
    date: "Nov 18 · 8:15 AM",
    duration: "1:22",
    tag: "Estimate booked",
    tagClass: "bg-amber-400/15 text-amber-300 ring-amber-300/30",
    summary:
      "New customer asked about replacing a sump pump before a trip out of town. The receptionist booked a free estimate and sent the caller a confirmation text.",
  },
];

const ACTIVITY = [
  { date: "NOV 22", icon: "📄", text: "New demo request from website form", dot: "bg-sky-400" },
  { date: "NOV 21", icon: "🤖", text: "Chatbot booked a water-heater repair", dot: "bg-teal-300" },
  { date: "NOV 20", icon: "📞", text: "Voice receptionist took an after-hours call", dot: "bg-emerald-400" },
  { date: "NOV 19", icon: "⭐", text: "New Google review received (5 stars)", dot: "bg-amber-300" },
];

const WAVE_BARS = [
  0.5, 0.9, 0.4, 1, 0.6, 0.85, 0.35, 0.95, 0.55, 0.75, 0.45, 1, 0.6, 0.8, 0.4,
  0.9, 0.5, 0.7,
];

const KPIS = [
  {
    icon: "🎯",
    label: "New leads this month",
    value: "37",
    valueColor: "text-sky-400",
    delta: "▲ +12%",
    tile: "bg-white/5 ring-white/10",
    bar: "from-[#2e6bff] to-[#38bdf8]",
    hover:
      "hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_16px_44px_-14px_rgba(46,107,255,0.55)]",
  },
  {
    icon: "📞",
    label: "Phone calls",
    value: "52",
    valueColor: "text-teal-400",
    delta: "▲ +9%",
    tile: "bg-white/5 ring-white/10",
    bar: "from-[#14b8a6] to-[#2dd4bf]",
    hover:
      "hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-[0_16px_44px_-14px_rgba(20,184,166,0.5)]",
  },
  {
    icon: "📅",
    label: "Online bookings",
    value: "21",
    valueColor: "text-green-400",
    delta: "▲ +16%",
    tile: "bg-white/5 ring-white/10",
    bar: "from-[#22c55e] to-[#4ade80]",
    hover:
      "hover:-translate-y-1 hover:border-emerald-300/60 hover:shadow-[0_16px_44px_-14px_rgba(34,197,94,0.5)]",
  },
];

export default function SampleDashboard() {
  const [playing, setPlaying] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function togglePlay(i: number) {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (playing === i) {
      setPlaying(null);
      return;
    }
    setPlaying(i);
    timerRef.current = setTimeout(() => setPlaying(null), 8000);
  }

  return (
    <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a1120]/95 shadow-[0_30px_80px_-20px_rgba(46,107,255,0.45)]">
      <div className="grad-bg absolute inset-x-0 top-0 z-10 h-1.5" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" aria-hidden="true" />

      <div className="relative p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-display text-2xl font-extrabold text-white sm:text-[28px]">
            Monthly Report — <span className="grad-text">Example Business</span>
          </h3>
          <span className="rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-bold tracking-wide text-amber-300 ring-1 ring-amber-300/40">
            SAMPLE DATA — PREVIEW
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
            📅 Oct 24 – Nov 22, 2026
          </span>
          <span className="text-sm text-slate-400">compared with the prior month</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {KPIS.map((k) => (
            <div
              key={k.label}
              className={`relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 px-5 py-5 transition duration-300 ${k.hover}`}
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${k.bar}`} aria-hidden="true" />
              <div className="flex items-start justify-between gap-3">
                <p className="text-[13px] font-semibold text-slate-400">{k.label}</p>
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ring-1 ${k.tile}`}>
                  {k.icon}
                </span>
              </div>
              <p className={`font-display mt-1.5 text-[40px] font-extrabold leading-none ${k.valueColor}`}>{k.value}</p>
              <p className="mt-2 flex items-center gap-2">
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-xs font-bold text-emerald-300">{k.delta}</span>
                <span className="text-xs text-slate-500">vs prior month</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-amber-300/25 bg-gradient-to-r from-amber-400/10 via-white/[0.03] to-emerald-400/10 px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">✨ This month&apos;s highlights</p>
          <div className="mt-3 grid gap-3 text-sm leading-relaxed text-slate-200 sm:grid-cols-3">
            <p>🌙 14 after-hours calls answered — none of them missed</p>
            <p>⭐ New 5-star Google review received Nov 19</p>
            <p>🔥 Busiest day: Friday — 6 new leads in one day</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-5">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2e6bff] to-[#14b8a6]" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/15 text-lg ring-1 ring-teal-300/40" aria-hidden="true">
                📞
              </span>
              <h4 className="text-base font-bold text-white">Phone call recordings — sample</h4>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Every call your AI receptionist answers is recorded — and each one comes with an automatic summary of what the
              call was about, so you never have to listen back to know what happened.
            </p>
            <div className="mt-4 space-y-3">
              {RECORDINGS.map((r, i) => (
                <div
                  key={r.date}
                  className="rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition duration-300 hover:border-teal-300/30 hover:bg-white/[0.05]"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => togglePlay(i)}
                      className="grad-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] text-white shadow-[0_6px_18px_-6px_rgba(20,184,166,0.7)]"
                      aria-label={playing === i ? `Pause sample: ${r.date}` : `Play sample: ${r.date}`}
                    >
                      {playing === i ? "❚❚" : "▶"}
                    </button>
                    <p className="shrink-0 text-sm font-bold text-white">{r.date}</p>
                    <span className="shrink-0 rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                      🕐 {r.duration}
                    </span>
                    <div className="flex h-6 items-center gap-[3px]" aria-hidden="true">
                      {WAVE_BARS.map((f, j) => (
                        <span
                          key={j}
                          className={`w-[3px] rounded-full bg-gradient-to-t from-blue-500 via-teal-400 to-emerald-400 ${playing === i ? "wave-bar" : ""}`}
                          style={{ height: f * 20, animationDelay: `${j * 0.08}s` }}
                        />
                      ))}
                    </div>
                    <span className={`ml-auto shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1 ${r.tagClass}`}>
                      {r.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    <span className="font-semibold text-teal-300">Call summary: </span>
                    {r.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-5">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#14b8a6] to-[#22c55e]" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-lg ring-1 ring-amber-300/40" aria-hidden="true">
                ⚡
              </span>
              <h4 className="text-base font-bold text-white">Recent activity — sample</h4>
            </div>
            <ul className="relative mt-5 space-y-3 before:absolute before:bottom-1 before:left-[5px] before:top-1 before:w-px before:bg-gradient-to-b before:from-sky-400/50 before:via-teal-300/40 before:to-amber-300/50">
              {ACTIVITY.map((a) => (
                <li key={a.date} className="relative flex gap-3.5">
                  <span
                    className={`relative z-10 mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full ring-4 ring-[#070b14] ${a.dot}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">{a.date}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-200">
                      {a.icon} {a.text}
                    </p>
                  </div>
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
