"use client";

import { useEffect, useRef, useState } from "react";

// Monthly Report — Example Business. The structure, classes, copy,
// emojis, and hover behaviours below are copied from the demo artifact
// (`web-automate`). The three 288px blue/emerald/teal glows live INSIDE
// this card; the section itself is plain (no background, no border).
const RECORDINGS = [
  {
    title: "New customer inquiry — kitchen remodel estimate",
    meta: "Oct 24, 2026 · 1:12 · 📞 (815) 555-0142 · Missed call — answered by AI",
    tags: ["New lead", "Estimate", "Kitchen remodel"],
    summary: "Caller asked for an estimate on a kitchen remodel and left their name and number. The AI receptionist answered, took their details, and offered the next available estimate slot — the lead went straight into your inbox.",
  },
  {
    title: "Quote request — water heater replacement",
    meta: "Oct 28, 2026 · 0:58 · 📞 (815) 555-0187 · Answered",
    tags: ["Quote", "Water heater"],
    summary: "A homeowner with a leaking water heater asked about replacement pricing. The call was answered live, and a quote visit was scheduled for the same week.",
  },
  {
    title: "Booking confirmation — drain cleaning",
    meta: "Nov 3, 2026 · 0:44 · 📞 (815) 555-0119 · Answered",
    tags: ["Booking", "Drain cleaning"],
    summary: "An existing customer confirmed a drain-cleaning appointment for Thursday morning. The AI confirmed the time, the address, and that the technician would call on arrival.",
  },
  {
    title: "After-hours call — emergency leak",
    meta: "Nov 9, 2026 · 1:05 · 📞 (815) 555-0163 · Missed call — answered by AI",
    tags: ["Emergency", "After hours"],
    summary: "An after-hours caller reported a leaking pipe under the kitchen sink. The AI receptionist took the address and contact details, flagged it as urgent, and the job was first on the schedule the next morning.",
  },
];

const ACTIVITY = [
  { date: "Nov 22, 2026", text: "New lead — drain cleaning, booked for Nov 24", dot: "bg-sky-400" },
  { date: "Nov 21, 2026", text: "Phone call — water heater quote, 4 min", dot: "bg-teal-300" },
  { date: "Nov 18, 2026", text: "Online booking — bathroom remodel estimate", dot: "bg-amber-300" },
  { date: "Nov 14, 2026", text: "New lead — kitchen remodel, from Google search", dot: "bg-emerald-400" },
];

const WAVE_BARS = [
  0.5, 0.9, 0.4, 1, 0.6, 0.85, 0.35, 0.95, 0.55, 0.75, 0.45, 1, 0.6, 0.8, 0.4,
  0.9, 0.5, 0.7,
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
            SAMPLE DATA — EXAMPLE ONLY
          </span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
            📅 Oct 24 – Nov 22, 2026
          </span>
          <span className="text-sm text-slate-400">compared with the prior month</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: "📈",
              label: "New leads this month",
              value: "37",
              delta: "▲ +12%",
              tile: "bg-blue-500/15 ring-blue-400/40",
              bar: "from-[#2e6bff] to-[#38bdf8]",
              hover: "hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-[0_16px_44px_-14px_rgba(46,107,255,0.55)]",
            },
            {
              icon: "📞",
              label: "Phone calls",
              value: "52",
              delta: "▲ +8%",
              tile: "bg-teal-400/15 ring-teal-300/40",
              bar: "from-[#14b8a6] to-[#2dd4bf]",
              hover: "hover:-translate-y-1 hover:border-teal-300/60 hover:shadow-[0_16px_44px_-14px_rgba(20,184,166,0.5)]",
            },
            {
              icon: "📅",
              label: "Online bookings",
              value: "21",
              delta: "▲ +15%",
              tile: "bg-emerald-400/15 ring-emerald-300/40",
              bar: "from-[#22c55e] to-[#4ade80]",
              hover: "hover:-translate-y-1 hover:border-emerald-300/60 hover:shadow-[0_16px_44px_-14px_rgba(34,197,94,0.5)]",
            },
          ].map((k) => (
            <div key={k.label} className={`relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 px-5 py-5 transition duration-300 ${k.hover}`}>
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${k.bar}`} aria-hidden="true" />
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ring-1 ${k.tile}`}>{k.icon}</span>
              <p className="mt-3 text-[13px] font-semibold text-slate-400">{k.label}</p>
              <p className="font-display mt-1.5 text-[40px] font-extrabold leading-none text-white">{k.value}</p>
              <p className="mt-2 flex items-center gap-2">
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-xs font-bold text-emerald-300">{k.delta}</span>
                <span className="text-xs text-slate-500">vs prior month</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-amber-300/25 bg-gradient-to-r from-amber-400/10 via-white/[0.03] to-emerald-400/10 px-5 py-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">⭐ Highlights this month</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            <li>⭐ Best lead month so far — 37 new leads, up 12% on last month.</li>
            <li>📞 52 phone calls handled — every missed call answered by the AI receptionist.</li>
            <li>📅 21 bookings came straight from the website, no phone tag.</li>
          </ul>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/30 p-5">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2e6bff] to-[#14b8a6]" aria-hidden="true" />
            <div className="flex items-center gap-3">
              <span className="text-xl" aria-hidden="true">📞</span>
              <h4 className="text-base font-bold text-white">Phone call recordings — sample</h4>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Every call is recorded, transcribed, and summarized automatically — here are four samples from this month.
            </p>
            <div className="mt-4 space-y-3">
              {RECORDINGS.map((r, i) => (
                <div key={r.title} className="rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition duration-300 hover:border-teal-300/30 hover:bg-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => togglePlay(i)}
                      className="grad-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] text-white shadow-[0_6px_18px_-6px_rgba(20,184,166,0.7)]"
                      aria-label={playing === i ? `Pause sample: ${r.title}` : `Play sample: ${r.title}`}
                    >
                      {playing === i ? "❚❚" : "▶"}
                    </button>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">{r.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{r.meta}</p>
                    </div>
                    <div className="ml-auto flex h-6 shrink-0 items-center gap-[3px]" aria-hidden="true">
                      {WAVE_BARS.map((f, j) => (
                        <span
                          key={j}
                          className={`w-[3px] rounded-full bg-gradient-to-t from-blue-500 via-teal-400 to-emerald-400 ${playing === i ? "wave-bar" : ""}`}
                          style={{ height: f * 20, animationDelay: `${j * 0.08}s` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5 pl-12">
                    {r.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-slate-300">{t}</span>
                    ))}
                  </div>
                  <p className="mt-2.5 pl-12 text-sm leading-relaxed text-slate-300">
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
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-lg ring-1 ring-amber-300/40" aria-hidden="true">⚡</span>
              <h4 className="text-base font-bold text-white">Recent activity</h4>
            </div>
            <ul className="relative mt-5 space-y-3 before:absolute before:bottom-1 before:left-[5px] before:top-1 before:w-px before:bg-gradient-to-b before:from-sky-400/50 before:via-teal-300/40 before:to-amber-300/50">
              {ACTIVITY.map((a) => (
                <li key={a.date} className="relative flex gap-3.5">
                  <span className={`relative z-10 mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full ring-4 ring-[#070b14] ${a.dot}`} aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">{a.date}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-200">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Sample data for illustration only — not real client results.
        </p>
      </div>
    </div>
  );
}
