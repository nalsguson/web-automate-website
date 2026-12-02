"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FREE_DEMO_HREF } from "@/lib/site";

const INDUSTRY_GROUPS: { name: string; items: string[] }[] = [
  {
    name: "Home services & the trades",
    items: [
      "Plumbing", "HVAC & Heating", "Electrical", "Roofing", "Garage Doors",
      "Appliance Repair", "Solar", "Handyman", "Locksmith", "Pest Control",
    ],
  },
  {
    name: "Remodeling, construction & restoration",
    items: [
      "Remodeling & Contracting", "Kitchen & Bath Remodeling", "Painting",
      "Flooring & Epoxy", "Drywall", "Basement Finishing",
      "Basement Waterproofing", "Foundation Repair",
      "Water Damage Restoration", "Concrete & Driveways",
      "Asphalt Paving & Seal Coating",
    ],
  },
  {
    name: "Outdoor & property services",
    items: [
      "Landscaping", "Lawn Care", "Tree Service", "Decks & Patios", "Gutters",
      "Pressure Washing", "Snow Removal", "Pool Service", "Junk Removal",
    ],
  },
  {
    name: "Cleaning services",
    items: [
      "House Cleaning", "Carpet Cleaning", "Air Duct Cleaning",
      "Window Cleaning", "Trash Can Cleaning",
    ],
  },
  {
    name: "Auto services",
    items: ["Auto & Mobile Detailing", "Mobile Mechanic", "Windshield Repair"],
  },
  {
    name: "Moving, events & transport",
    items: ["Movers", "Party Bus & Event Transport", "Limo Service"],
  },
  {
    name: "Pet services",
    items: ["Dog Walking", "Dog Training"],
  },
  {
    name: "Health, personal & appointment services",
    items: [
      "Dental & Local Clinics", "Mobile Barber", "Mobile Massage",
      "Personal Training & Fitness", "Tutoring", "Tattoo Studios",
    ],
  },
  {
    name: "Food & hospitality",
    items: ["Restaurants & Steakhouses", "Cafes & Breakfast Spots"],
  },
];

const TOTAL = INDUSTRY_GROUPS.reduce((n, g) => n + g.items.length, 0);

function stem(word: string): string {
  let w = word.toLowerCase().replace(/[^a-z]/g, "");
  for (const suffix of ["ing", "ers", "er", "es", "s"]) {
    if (w.length > 4 && w.endsWith(suffix)) {
      w = w.slice(0, -suffix.length);
      break;
    }
  }
  return w;
}

function matches(industry: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const qStem = stem(q);
  return industry
    .split(/[\s&]+/)
    .some((token) => {
      const t = token.toLowerCase();
      const tStem = stem(token);
      return (
        t.startsWith(q) ||
        q.startsWith(t) ||
        tStem.startsWith(qStem) ||
        qStem.startsWith(tStem) ||
        (qStem.length >= 4 && tStem.slice(0, 4) === qStem.slice(0, 4))
      );
    });
}

export default function IndustriesClient() {
  const [query, setQuery] = useState("");

  const groups = useMemo(
    () =>
      INDUSTRY_GROUPS.map((g) => ({
        ...g,
        items: g.items.filter((item) => matches(item, query)),
      })).filter((g) => g.items.length > 0),
    [query]
  );
  const matchCount = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="mx-auto mt-8 max-w-xl">
        <label htmlFor="industry-search" className="block text-sm font-bold text-white">
          Find your industry
        </label>
        <input
          id="industry-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try “plumber”, “roofing”, “cafe”…"
          className="mt-2 w-full rounded-full border border-slate-600 bg-navy-850 px-5 py-3 text-white placeholder:text-slate-500 focus:border-brand-teal focus:outline-none"
        />
        <p className="mt-3 text-center text-sm text-slate-400">
          {query.trim()
            ? `${matchCount} of ${TOTAL} industries match “${query.trim()}”`
            : `Search all ${TOTAL} industries we build for.`}
        </p>
      </div>

      {groups.length === 0 ? (
        <p className="mt-12 text-center text-slate-400">
          No industries match that search — try another trade, or check the
          block below.
        </p>
      ) : (
        <div className="mt-10 space-y-10">
          {groups.map((g) => (
            <section key={g.name}>
              <h2 className="text-2xl font-bold text-white">{g.name}</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700 bg-navy-850 px-4 py-2 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <section className="mt-14 rounded-3xl border border-slate-700 bg-gradient-to-br from-[#0a1122] via-[#0d1a33] to-[#071410] p-8 text-center">
        <h2 className="text-2xl font-bold text-white">Don&apos;t see your trade?</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-300">
          If you run a service business and your customers search, call, and
          book — the system fits. The services stay the same; the pages are
          built around your customers.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={FREE_DEMO_HREF}
            className="rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-6 py-3 text-sm font-bold text-white"
          >
            Request a Free Demo →
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border border-slate-600 px-6 py-3 text-sm font-bold text-white hover:border-brand-teal"
          >
            See the demo designs
          </Link>
        </div>
      </section>
    </div>
  );
}
