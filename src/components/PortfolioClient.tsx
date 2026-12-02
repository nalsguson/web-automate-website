"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import DemoRolodex from "@/components/DemoRolodex";
import { ALL_23_DEMOS, type ExtraImages } from "@/lib/portfolio-demos";
import { DEMO_IMAGES } from "@/lib/portfolio-images";
import { DESKTOP_IMAGES } from "@/lib/portfolio-desktop-images";
import { EXTRA_IPHONE_IMAGES } from "@/lib/portfolio-extra-images";
import { EXTRA_DESKTOP_IMAGES } from "@/lib/portfolio-extra-desktop-images";
import { FREE_DEMO_HREF } from "@/lib/site";

type Tab = "all" | "iphone" | "desktop" | "clients";

// The 13 screenshot demos ship with the page, like the demo — no lazy
// loading, no "Loading preview…" placeholders.
const EXTRAS: ExtraImages = {
  iphone: EXTRA_IPHONE_IMAGES,
  desktop: EXTRA_DESKTOP_IMAGES,
};

const TABS: { id: Tab; label: string }[] = [
  { id: "all", label: "All Templates" },
  { id: "iphone", label: "iPhone Templates" },
  { id: "desktop", label: "Desktop Templates" },
  { id: "clients", label: "Our Clients" },
];

// The tab comes from the server page as a prop (read from the URL
// server-side). It must NOT be read with useSearchParams here — that
// hook forces this whole subtree to render client-side only, leaving
// the server HTML empty for crawlers.
export default function PortfolioClient({ initialTab }: { initialTab: Tab }) {
  const router = useRouter();
  const pathname = usePathname();
  const [tab, setTab] = useState<Tab>(initialTab);
  const extras = EXTRAS;

  // Every tab lives in the URL (?tab=iphone, ?tab=desktop, ?tab=clients,
  // no param for All Templates). Nav clicks are client-side, so the page
  // does not remount — sync the tab whenever the URL changes, so the tab
  // the user pressed is the tab that shows.
  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  function selectTab(next: Tab) {
    setTab(next);
    router.replace(
      next === "all" ? pathname : `${pathname}?tab=${next}`,
      { scroll: false }
    );
  }

  return (
    <div>
      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => selectTab(t.id)}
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
              <DemoRolodex
                key={`iphone-${tab}`}
                demos={ALL_23_DEMOS}
                view="iphone"
                extras={extras}
                iphoneImages={DEMO_IMAGES}
                desktopImages={DESKTOP_IMAGES}
              />
            )}
            {(tab === "all" || tab === "desktop") && (
              <div className={tab === "all" ? "mt-14" : ""}>
                {tab === "all" && (
                  <h2 className="mb-8 text-center text-2xl font-bold text-white">
                    Desktop View
                  </h2>
                )}
                <DemoRolodex
                  key={`desktop-${tab}`}
                  demos={ALL_23_DEMOS}
                  view="desktop"
                  extras={extras}
                  iphoneImages={DEMO_IMAGES}
                  desktopImages={DESKTOP_IMAGES}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
