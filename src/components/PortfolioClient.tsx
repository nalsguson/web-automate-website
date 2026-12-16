"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import DemoRolodex from "@/components/DemoRolodex";
import { ALL_23_DEMOS, type ExtraImages } from "@/lib/portfolio-demos";
import { DEMO_IMAGES } from "@/lib/portfolio-images";
import { DESKTOP_IMAGES } from "@/lib/portfolio-desktop-images";
import { EXTRA_IPHONE_IMAGES } from "@/lib/portfolio-extra-images";
import { EXTRA_DESKTOP_IMAGES } from "@/lib/portfolio-extra-desktop-images";
import { MAPLE_HOUSE_SHOT } from "@/lib/client-images";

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

/** Real client websites, shown on the Portfolio page's Our Clients tab
 *  as a grid of library-style cards — one card per client, each with a
 *  screenshot of the top of the client's live homepage (what a desktop
 *  visitor sees first), the business name, and a link out to the live
 *  site. Maple House Cafe is the first real client site: a breakfast,
 *  brunch & lunch café in Mokena, IL, live at maplehousecafe.net since
 *  Dec 10, 2026. The screenshot is an owned capture of that live
 *  homepage's top portion (header + hero), taken Dec 16, 2026.
 *  Copied exactly from the Web Automate demo's Our Clients card. */
const CLIENT_SITES: Array<{
  name: string;
  category: string;
  url: string;
  urlLabel: string;
  shot: string;
  shotAlt: string;
}> = [
  {
    name: "Maple House Cafe",
    category: "Breakfast, brunch & lunch café — Mokena, IL",
    url: "https://maplehousecafe.net/",
    urlLabel: "maplehousecafe.net",
    shot: MAPLE_HOUSE_SHOT,
    shotAlt:
      "The top of the Maple House Cafe homepage as a desktop visitor sees it: the café's header and navigation over a hero photo of pancakes and French toast, headlined “Breakfast, Brunch & Lunch in Mokena, IL”.",
  },
];

/** One client card in the Our Clients grid: a browser-window frame
 *  holding the homepage-top screenshot (cropped to the top, never
 *  stretched), then the business name, what it is and where, a Live
 *  badge, and a link to the real site. */
function ClientCard({ client }: { client: (typeof CLIENT_SITES)[number] }) {
  return (
    <article className="card-glow overflow-hidden rounded-2xl border border-slate-700 bg-[#0d1526] text-left shadow-xl shadow-black/30">
      <a
        href={client.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit the live ${client.name} website`}
        className="block"
      >
        <div className="flex h-9 items-center gap-2 border-b border-slate-700/70 bg-slate-900 px-4" aria-hidden="true">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f87171]/80" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#facc15]/80" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#22c55e]/80" />
          <span className="mx-auto flex h-5 w-full max-w-[220px] items-center justify-center truncate rounded-full bg-slate-800 px-3 text-[10px] font-medium text-slate-400">
            {client.urlLabel}
          </span>
          <span className="w-12 shrink-0" />
        </div>
        <div className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: "16 / 9" }}>
          <img
            src={client.shot}
            alt={client.shotAlt}
            className="absolute inset-0 h-full w-full object-cover object-top"
            loading="lazy"
            draggable={false}
          />
        </div>
      </a>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-extrabold leading-snug text-white">{client.name}{client.name === "Maple House Cafe" ? " 🥞" : ""}</h3>
          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#22c55e] px-2.5 py-1 text-[11px] font-bold text-white">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            Live
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{client.category}</p>
        <a
          href={client.url}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block text-sm font-bold text-[#6ea8ff] underline-offset-4 hover:underline"
        >
          Visit the live site →
        </a>
      </div>
    </article>
  );
}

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
          <div>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold">Our Clients</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                Real websites we've built for real businesses — live now. Tap a card to visit the site.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CLIENT_SITES.map((client) => (
                <ClientCard key={client.name} client={client} />
              ))}
            </div>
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
