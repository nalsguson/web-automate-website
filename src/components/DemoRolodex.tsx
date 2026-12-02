"use client";

import { useEffect, useRef, useState } from "react";
import { DEMO_CSS } from "@/lib/portfolio-demo-css";
import { DEMO_COMPONENTS } from "@/components/DemoSites";
import { demoLabel, type ExtraImages, type PortfolioDemo } from "@/lib/portfolio-demos";

const DESIGN_WIDTH = 360;

// Shared Rolodex for the home Portfolio (first 10) and the inner
// /portfolio page (all 23). Swipeable track with snap; compact pill
// controls underneath: previous/next arrows, a gradient progress bar,
// and an "N of total" counter. The 13 screenshot demos load their images
// lazily via the `extras` prop (the inner page fetches them on demand);
// until they arrive their slots show a placeholder with the demo name.
//
// Image data is supplied by the parent, never imported here, so the
// first-load bundle ships no demo-image data:
// - `iphoneImages`: the 10 hero photos for the JSX iPhone demos
//   (DemoSites renders a transparent placeholder until they arrive).
// - `desktopImages`: the 10 desktop screenshots, shown when the visitor
//   picks Desktop View. Until they arrive the slots show a placeholder.
export default function DemoRolodex({
  demos,
  view,
  extras,
  iphoneImages,
  desktopImages,
}: {
  demos: PortfolioDemo[];
  view: "iphone" | "desktop";
  extras?: ExtraImages | null;
  iphoneImages?: string[] | null;
  desktopImages?: string[] | null;
}) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  // While a pill jump is animating, ignore scroll events: the track can
  // only scroll as far as its max, so for the last cards the nearest-to-
  // center card is not the selected one — without this the counter snaps
  // back on far jumps.
  const animatingRef = useRef(false);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // The demo sites are designed at 360px wide (640px tall, exact 9:16);
  // scale them to the slot width.
  const [slotWidth, setSlotWidth] = useState(270);
  useEffect(() => {
    function measure() {
      const w = slotRefs.current[0]?.clientWidth;
      if (w) setSlotWidth(w);
    }
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [view]);
  const scale = slotWidth / DESIGN_WIDTH;

  // Reset to the first card when the view or the demo set changes.
  useEffect(() => {
    setIndex(0);
    trackRef.current?.scrollTo({ left: 0 });
  }, [view, demos]);

  function goTo(i: number) {
    const next = (i + demos.length) % demos.length;
    setIndex(next);
    const track = trackRef.current;
    const slot = track?.querySelectorAll<HTMLElement>("[data-slot]")[next];
    if (!track || !slot) return;
    const target = Math.max(
      0,
      Math.min(
        slot.offsetLeft - (track.clientWidth - slot.clientWidth) / 2,
        track.scrollWidth - track.clientWidth
      )
    );
    animatingRef.current = true;
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    const clearGuard = () => {
      animatingRef.current = false;
    };
    track.addEventListener("scrollend", clearGuard, { once: true });
    animTimerRef.current = setTimeout(clearGuard, 1500);
    track.scrollTo({ left: target, behavior: "smooth" });
  }

  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    if (animatingRef.current) return;
    const el = e.currentTarget;
    const center = el.scrollLeft + el.clientWidth / 2;
    const slots = el.querySelectorAll<HTMLElement>("[data-slot]");
    let best = 0;
    let bestDist = Infinity;
    slots.forEach((slot, i) => {
      const dist = Math.abs(slot.offsetLeft + slot.clientWidth / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    if (best !== index) setIndex(best);
  }

  return (
    <div>
      <style>{DEMO_CSS}</style>
      <style>{`.portfolio-track{scrollbar-width:thin;scrollbar-color:#334155 transparent;}
.portfolio-track::-webkit-scrollbar{height:6px}
.portfolio-track::-webkit-scrollbar-thumb{background:#334155;border-radius:99px}
.portfolio-track::-webkit-scrollbar-track{background:transparent}`}</style>

      {view === "iphone" ? (
        <div
          ref={trackRef}
          className="portfolio-track flex snap-x snap-proximity gap-5 overflow-x-auto pb-2"
          onScroll={handleScroll}
        >
          {demos.map((demo, i) => {
            const JsxDemo = demo.jsx ? DEMO_COMPONENTS[demo.num - 1] : null;
            const iphoneSrc =
              demo.extraIndex !== null ? extras?.iphone[demo.extraIndex] ?? null : null;
            return (
              <div
                key={demo.name}
                data-slot
                ref={(el) => {
                  slotRefs.current[i] = el;
                }}
                className="w-[270px] shrink-0 snap-center"
              >
                <article
                  className={`relative w-full overflow-hidden rounded-[24px] border ${
                    i === index
                      ? "border-[#38bdf8] shadow-[0_0_0_1px_#38bdf8,0_18px_36px_rgba(0,0,0,0.4)]"
                      : "border-white/[0.16] shadow-[0_18px_36px_rgba(0,0,0,0.4)]"
                  }`}
                  style={{ aspectRatio: "9 / 16", background: "#000" }}
                >
                  {JsxDemo ? (
                    <div
                      className="demo-slot absolute inset-0 overflow-hidden"
                      style={{ pointerEvents: "none" }}
                      aria-hidden="true"
                    >
                      <div
                        style={{
                          width: DESIGN_WIDTH,
                          transform: `scale(${scale})`,
                          transformOrigin: "top left",
                        }}
                      >
                        <JsxDemo
                          img={
                            iphoneImages ? iphoneImages[demo.num - 1] ?? null : null
                          }
                        />
                      </div>
                    </div>
                  ) : iphoneSrc ? (
                    <img
                      src={iphoneSrc}
                      alt={`${demo.name} — iPhone demo screenshot`}
                      width={270}
                      height={480}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-850 p-4 text-center">
                      <span className="text-2xl">📱</span>
                      <span className="text-sm font-bold text-white">{demo.name}</span>
                      <span className="text-xs text-slate-400">Loading preview…</span>
                    </div>
                  )}
                </article>
                <div className="flex items-baseline justify-between gap-2 px-1 pt-2.5">
                  <b className="whitespace-nowrap font-['Sora',sans-serif] text-[12.5px] text-slate-100">
                    {demoLabel(demo)}
                  </b>
                  <span className="text-right text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-slate-400">
                    {demo.theme}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div
          ref={trackRef}
          className="portfolio-track flex snap-x snap-proximity gap-5 overflow-x-auto pb-2"
          onScroll={handleScroll}
        >
          {demos.map((demo, i) => {
            const desktopSrc =
              desktopImages?.[demo.num - 1] ??
              demo.desktopImage ??
              (demo.extraIndex !== null ? extras?.desktop[demo.extraIndex] ?? null : null);
            return (
            <div
              key={demo.name}
              data-slot
              ref={(el) => {
                slotRefs.current[i] = el;
              }}
              className="w-[min(680px,86vw)] shrink-0 snap-center"
            >
              <article
                aria-label={`${demo.name} — desktop demo website preview`}
                className={`relative w-full overflow-hidden rounded-[20px] border bg-[#0b1220] shadow-xl shadow-black/40 ${
                  i === index ? "border-[#38bdf8]" : "border-slate-700"
                }`}
              >
                <div className="flex h-9 items-center gap-2 border-b border-slate-700/70 bg-slate-900 px-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#facc15]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/80" />
                  <span className="mx-auto h-5 w-1/2 max-w-xs rounded-full bg-slate-800" />
                  <span className="w-12" />
                </div>
                <div className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: "16 / 10" }}>
                  {desktopSrc ? (
                    <img
                      src={desktopSrc}
                      alt={`${demo.name} — desktop demo screenshot`}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-850 p-4 text-center">
                      <span className="text-2xl">🖥️</span>
                      <span className="text-sm font-bold text-white">{demo.name}</span>
                      <span className="text-xs text-slate-400">Loading preview…</span>
                    </div>
                  )}
                </div>
              </article>
              <p className="mt-2.5 text-center text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Demo only
              </p>
            </div>
            );
          })}
        </div>
      )}

      {/* Compact pill controls: arrows + gradient progress bar + counter */}
      <div className="mt-6 flex items-center justify-center">
        <div className="flex items-center gap-3 rounded-full border border-slate-700 bg-slate-800/60 px-3 py-2">
          <button
            onClick={() => goTo(index - 1)}
            aria-label="Previous project"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 text-base text-white hover:border-brand-teal"
          >
            ←
          </button>
          <div
            className="h-2 w-28 overflow-hidden rounded-full bg-slate-700 sm:w-44"
            role="progressbar"
            aria-valuenow={index + 1}
            aria-valuemin={1}
            aria-valuemax={demos.length}
            aria-label={`Project ${index + 1} of ${demos.length}`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green transition-all"
              style={{ width: `${((index + 1) / demos.length) * 100}%` }}
            />
          </div>
          <button
            onClick={() => goTo(index + 1)}
            aria-label="Next project"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 text-base text-white hover:border-brand-teal"
          >
            →
          </button>
          <span className="pr-1 text-sm text-slate-300">
            {index + 1} of {demos.length}
          </span>
        </div>
      </div>
    </div>
  );
}
