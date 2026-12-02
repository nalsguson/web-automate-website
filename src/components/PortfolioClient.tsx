"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import DemoRolodex from "@/components/DemoRolodex";
import { ALL_23_DEMOS, loadExtraImages, type ExtraImages } from "@/lib/portfolio-demos";
import { FREE_DEMO_HREF } from "@/lib/site";

type Tab = "all" | "iphone" | "desktop" | "clients";

const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "All Templates" },
  { id: "iphone", label: "iPhone Templates" },
  { id: "desktop", label: "Desktop Templates" },
  { id: "clients", label: "Our Clients" },
];

function PortfolioInner() {
  const searchParams = useSearchParams();
  const initialTab: Tab = searchParams.get("tab") === "clients" ? "clients" : "all";
  const [tab, setTab] = useState<Tab>(initialTab);
  // The 13 screenshot demos load on demand, so the home page never ships
  // their ~5 MB of images in its first-load bundle.
  const [extras, setExtras] = useState<ExtraImages | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadExtraImages()
      .then((e) => {
        if (!cancelled) setExtras(e);
      })
      .catch(() => {
        // Extra screenshots stay unloaded; their slots keep placeholders
        // instead of crashing the page (e.g. a chunk failing to load).
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Demo Websites
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
          Browse all twenty-three demo websites — real designs built for real
          trades. Every demo is a full website concept: find your trade and
          see what yours could look like.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold ${
              tab === t.id
                ? "bg-gradient-to-r from-brand-blue to-brand-green text-white"
                : "border border-slate-700 bg-slate-800/60 text-slate-300 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {tab === "clients" ? (
          <div className="rounded-3xl border border-slate-800 bg-navy-850 px-6 py-16 text-center">
            <p className="text-2xl font-bold text-white">No clients yet</p>
            <p className="mx-auto mt-3 max-w-md text-slate-400">
              Our first client sites will show up here as soon as they go
              live. Until then, every design below is a demo built for a
              real trade.
            </p>
            <Link
              href={FREE_DEMO_HREF}
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-6 py-3 text-sm font-bold text-white"
            >
              Get Your Free Demo
            </Link>
          </div>
        ) : (
          <>
            {(tab === "all" || tab === "iphone") && (
              <DemoRolodex key={`iphone-${tab}`} demos={ALL_23_DEMOS} view="iphone" extras={extras} />
            )}
            {(tab === "all" || tab === "desktop") && (
              <div className={tab === "all" ? "mt-14" : ""}>
                {tab === "all" && (
                  <h2 className="mb-8 text-center text-2xl font-bold text-white">
                    Desktop View
                  </h2>
                )}
                <DemoRolodex key={`desktop-${tab}`} demos={ALL_23_DEMOS} view="desktop" extras={extras} />
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default function PortfolioClient() {
  return (
    <Suspense>
      <PortfolioInner />
    </Suspense>
  );
}
