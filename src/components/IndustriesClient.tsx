"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FREE_DEMO_HREF } from "@/lib/site";

// Industries — 9 groups, 51 industries, copied verbatim from the demo
// artifact's INDUSTRY_GROUPS (client/src/App.tsx): group titles, blurbs,
// emojis, names, and text paragraphs. Cards use the demo's card-glow
// hover (blue border + blue glow + lift); filtering is the demo's
// tokenised AND logic with industryWordMatch stem matching.
const INDUSTRY_GROUPS: {
  title: string;
  blurb: string;
  items: { emoji: string; name: string; text: string }[];
}[] = [
  {
    title: "Home services & the trades",
    blurb: "The emergency-call trades — where being found first and answering fast is the whole game.",
    items: [
      { emoji: "🔧", name: "Plumbing", text: "Homeowners search in a panic — “emergency plumber near me.” A fast site with online booking and an after-hours voice receptionist turns that panic into your job, not the next company's." },
      { emoji: "🌡️", name: "HVAC & Heating", text: "Seasonal rushes mean ringing phones you can't answer on a roof. Scheduling, a chatbot that books maintenance, and call coverage keep the calendar full in peak season and steady in slow months." },
      { emoji: "⚡", name: "Electrical", text: "From panel upgrades to emergency calls, electrical customers compare fast. Clear service pages and 24/7 booking make you the easy choice while competitors are still calling back." },
      { emoji: "🏠", name: "Roofing", text: "Storm damage sends a whole town to Google at once. Service pages for repair, replacement, and inspections — plus instant lead notifications — put you first in line when the phones light up." },
      { emoji: "🚪", name: "Garage Doors", text: "A broken garage door is an emergency people search for right now — the car is stuck and so are they. A fast site with online booking and after-hours call answering turns that search into your job." },
      { emoji: "🛠️", name: "Appliance Repair", text: "When the fridge or the washer dies, customers call the first repair company that answers. A page for every appliance, instant booking, and a chatbot that takes the details win the job." },
      { emoji: "☀️", name: "Solar", text: "Solar shoppers research hard before they buy. Educational service pages, an estimate-focused chatbot, and strong local SEO put you in the conversation early — and keep you there." },
      { emoji: "🧰", name: "Handyman", text: "Handymen live on small jobs booked fast. A clear services list, tap-to-book scheduling, and quick follow-up on every request turn one-off fixes into repeat customers." },
      { emoji: "🔑", name: "Locksmith", text: "Locked out means searching now and calling whoever answers first. A mobile-first site with tap-to-call and 24/7 coverage makes sure that first call is yours." },
      { emoji: "🐜", name: "Pest Control", text: "Nobody comparison-shops calmly with ants in the kitchen. Fast pages, fast answers, and same-week booking built into the site win the job while others are still in the inbox." },
    ],
  },
  {
    title: "Remodeling, construction & restoration",
    blurb: "Bigger projects, longer decisions — won by the business that shows the work and answers first.",
    items: [
      { emoji: "🔨", name: "Remodeling & Contracting", text: "Big projects start with research. Dedicated pages per service, a portfolio that proves the work, and a chatbot that books consultations keep your pipeline full between projects." },
      { emoji: "🛁", name: "Kitchen & Bath Remodeling", text: "Kitchens and baths are researched for weeks before anyone calls. Project pages, photo-forward design, and consultation booking keep you in front of homeowners while they decide." },
      { emoji: "🎨", name: "Painting", text: "Painters win jobs on trust and photos. A site that shows your work, answers questions by chat, and books estimates on the spot turns lookers into scheduled walkthroughs." },
      { emoji: "🪵", name: "Flooring & Epoxy", text: "Flooring customers compare finishes and prices online first. Gallery pages for every flooring type and easy estimate booking turn browsers into scheduled measurements." },
      { emoji: "🧱", name: "Drywall", text: "Drywall work is usually part of a bigger project — or a repair that can't wait. Clear repair and installation pages plus fast quote requests keep your crew booked." },
      { emoji: "🏗️", name: "Basement Finishing", text: "A finished basement is a big-ticket decision. Dedicated pages for layouts, bars, and home theaters — plus a chatbot that books consultations — fill your project pipeline." },
      { emoji: "💧", name: "Basement Waterproofing", text: "A wet basement sends homeowners straight to Google. Waterproofing pages built around the problem, with fast contact options, capture high-value jobs before mold makes it worse." },
      { emoji: "🏚️", name: "Foundation Repair", text: "Foundation problems scare homeowners — they hire whoever explains it best and answers first. Educational pages and instant lead alerts put you ahead of every competitor." },
      { emoji: "🌊", name: "Water Damage Restoration", text: "Water damage can't wait for business hours. Emergency-ready pages and an AI receptionist that answers at 2 AM turn someone else's disaster into your restoration job." },
      { emoji: "🚧", name: "Concrete & Driveways", text: "Driveways, patios, and walkways are quote-driven work. A page for every project type and photo galleries that prove the finish turn searches into estimate requests." },
      { emoji: "🛣️", name: "Asphalt Paving & Seal Coating", text: "Commercial lots and driveways are won on trust and response time. Pages for paving, patching, and seal coating — with fast quote follow-up — win the bid before others call back." },
    ],
  },
  {
    title: "Outdoor & property services",
    blurb: "Seasonal, recurring, route-based work — built on easy sign-up and never missing the season.",
    items: [
      { emoji: "🌿", name: "Landscaping", text: "Design, install, and maintenance work all starts with a search. Project galleries, a page for every offering, and online quote booking keep your crews scheduled all season." },
      { emoji: "🌱", name: "Lawn Care", text: "Recurring mowing and treatment plans live and die on easy booking. Online sign-up for service plans keeps routes full without a week of phone tag." },
      { emoji: "🌳", name: "Tree Service", text: "Tree work is urgent and high-value — a downed limb can't wait for a callback. Emergency-ready pages and after-hours call answering capture jobs worth thousands." },
      { emoji: "🪑", name: "Decks & Patios", text: "Decks and patios are summer projects booked in spring. Design galleries, per-material pages, and consultation booking get you quoting before the season fills up." },
      { emoji: "🏘️", name: "Gutters", text: "Gutter installs and guards are quick searches with quick decisions. Focused service pages and same-day quote follow-up turn one small job into a full route of work." },
      { emoji: "💦", name: "Pressure Washing", text: "Pressure washing sells on before-and-after photos. A photo-driven site with instant quote requests fills the calendar every spring — and every spring after." },
      { emoji: "❄️", name: "Snow Removal", text: "Snow customers sign contracts before the first storm. Seasonal service pages and easy online sign-up lock in routes while competitors are still mailing flyers." },
      { emoji: "🏊", name: "Pool Service", text: "Pool owners want a route service they never have to think about. Weekly-service pages, online sign-up, and repair booking keep your routes dense and your summers full." },
      { emoji: "🚛", name: "Junk Removal", text: "Junk removal is booked by whoever can come soonest. Online booking, clear service pages, and fast follow-up win the haul before the next company replies." },
    ],
  },
  {
    title: "Cleaning services",
    blurb: "Cleaning clients book whoever responds first — so the system responds instantly, every time.",
    items: [
      { emoji: "🧹", name: "House Cleaning", text: "Cleaning clients book whoever responds first. Instant online booking and automatic follow-up mean the quote request at 10 PM becomes a recurring client by morning." },
      { emoji: "🧼", name: "Carpet Cleaning", text: "Carpet and upholstery cleaning is booked on price and availability. Package pages, instant booking, and review-driven local SEO turn one cleaning into a recurring route." },
      { emoji: "🌬️", name: "Air Duct Cleaning", text: "Duct cleaning customers need convincing it's worth it. Educational pages, bundled-service offers, and easy booking turn a skeptical search into a scheduled job." },
      { emoji: "🪟", name: "Window Cleaning", text: "Window cleaning is seasonal, repeat business. Route-friendly online booking and re-booking reminders keep customers coming back every season instead of re-shopping." },
      { emoji: "🗑️", name: "Trash Can Cleaning", text: "A newer service most customers discover purely by searching. One clear page explaining the service, simple route sign-up, and recurring scheduling build the whole business." },
    ],
  },
  {
    title: "Auto services",
    blurb: "Booked from phones, by drivers who want it handled today.",
    items: [
      { emoji: "✨", name: "Auto & Mobile Detailing", text: "Detailing is booked on phones, by people scrolling photos. A mobile-first site with package pages and tap-to-book scheduling fills the week's slots without a single phone call." },
      { emoji: "🔩", name: "Mobile Mechanic", text: "A mobile mechanic's shop is the customer's driveway. Service-area pages, per-repair booking, and a chatbot that gathers the car's details before you roll save every trip." },
      { emoji: "🚗", name: "Windshield Repair", text: "A cracked windshield gets fixed by whoever is fastest to reach. Mobile service pages and tap-to-book repairs turn a quick search into a same-day job." },
    ],
  },
  {
    title: "Moving, events & transport",
    blurb: "Date-driven bookings — the site has to close the reservation before the date is gone.",
    items: [
      { emoji: "📦", name: "Movers", text: "Moves are booked weeks out by people comparing three quotes at once. Instant quote forms, a page for every move type, and fast follow-up make yours the quote that gets answered." },
      { emoji: "🎉", name: "Party Bus & Event Transport", text: "Party buses are booked for dates that fill fast. A site with real photos, a page for every occasion, and instant quote requests locks in the booking before the date is gone." },
      { emoji: "🚘", name: "Limo Service", text: "Limo clients book for weddings, proms, and airport runs — and they book on polish. An elegant site with per-occasion pages and easy reservations matches the service." },
    ],
  },
  {
    title: "Pet services",
    blurb: "Owners book people they trust with their animals — trust is built on the website first.",
    items: [
      { emoji: "🐕", name: "Dog Walking", text: "Dog owners book walkers they trust, on their phones, often mid-day. Service pages, recurring walk booking, and friendly follow-up fill your daily routes." },
      { emoji: "🐾", name: "Dog Training", text: "Training clients research programs and results before they call. Program pages, success-story content, and consultation booking turn curious owners into enrolled clients." },
    ],
  },
  {
    title: "Health, personal & appointment services",
    blurb: "Appointment-based businesses — the calendar is the business, so booking has to be effortless.",
    items: [
      { emoji: "🦷", name: "Dental & Local Clinics", text: "Patients search by service and insurance questions. Clear service pages, online appointment requests, and a chatbot that answers the basics reduce front-desk phone load." },
      { emoji: "💈", name: "Mobile Barber", text: "Barbers who go to the client live on repeat bookings. A sharp site with per-service pages and tap-to-book appointments keeps the chair — wherever it is — full." },
      { emoji: "💆", name: "Mobile Massage", text: "Massage clients book for relief and relaxation, usually from their phone. Service menus, instant booking, and gift-certificate pages turn searches into regulars." },
      { emoji: "🏋️", name: "Personal Training & Fitness", text: "Training clients commit to whoever motivates them first. Program pages, trainer bios, and free-session booking turn profile visits into paying clients." },
      { emoji: "📚", name: "Tutoring", text: "Parents search for tutors by subject and grade. Per-subject pages, tutor profiles, and easy trial-session booking turn anxious searches into enrolled students." },
      { emoji: "🖋️", name: "Tattoo Studios", text: "Tattoo clients choose an artist from their portfolio, then book. Artist galleries, style pages, and deposit-ready booking requests turn followers into appointments." },
    ],
  },
  {
    title: "Food & hospitality",
    blurb: "Decided on menus, photos, and reviews long before the phone ever rings.",
    items: [
      { emoji: "🥩", name: "Restaurants & Steakhouses", text: "Diners decide on menus, photos, and reviews before they ever call. A fast site with your full menu, reservations, and private-event pages fills tables instead of ringing phones." },
      { emoji: "☕", name: "Cafes & Breakfast Spots", text: "Cafes live on regulars and weekend crowds. Menu pages, hours that are always right, and party-room or catering inquiries turn a neighborhood spot into a destination." },
    ],
  },
];

// True when a visitor's search word matches an industry word — exact,
// substring either way ("cafe" → "cafes"), or a shared stem of 4+
// letters, so the words people actually type find the trade: "plumber"
// → Plumbing, "dentist" → Dental, "electrician" → Electrical.
function industryWordMatch(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length >= 3 && b.includes(a)) return true;
  if (b.length >= 3 && a.includes(b)) return true;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i >= 4;
}

export default function IndustriesClient() {
  const [query, setQuery] = useState("");

  const tokens = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const searching = tokens.length > 0;

  const visibleGroups = useMemo(() => {
    return INDUSTRY_GROUPS.map((group) => ({
      ...group,
      items: searching
        ? group.items.filter((ind) => {
            const words = `${ind.name} ${group.title}`
              .toLowerCase()
              .split(/[^a-z0-9]+/)
              .filter(Boolean);
            return tokens.every((t) => words.some((w) => industryWordMatch(t, w)));
          })
        : group.items,
    })).filter((group) => group.items.length > 0);
  }, [query, searching, tokens]);
  const matchCount = visibleGroups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="mx-auto -mt-4 mb-4 w-full max-w-xl">
        <label htmlFor="industry-search" className="mb-2 block text-center text-sm font-semibold text-white">
          Find your industry
        </label>
        <div className="relative">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
          <input
            id="industry-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “plumber”, “roofing”, “cafe”…"
            className="w-full rounded-full border border-white/15 bg-[#131f38] py-3.5 pl-12 pr-12 text-[15px] text-white placeholder:text-slate-500 outline-none focus:border-teal-400"
          />
          {query !== "" && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          )}
        </div>
        <p className="mt-2.5 text-center text-sm text-slate-400" role="status">
          {!searching
            ? "Search all 51 industries we build for."
            : matchCount > 0
              ? `${matchCount} ${matchCount === 1 ? "industry" : "industries"} match${matchCount === 1 ? "es" : ""} “${query.trim()}”`
              : `No industry matches “${query.trim()}” — but that doesn't mean we can't build for you. See below.`}
        </p>
      </div>

      <div>
        {visibleGroups.map((group) => (
          <div key={group.title} className="mt-12 first:mt-0">
            <h3 className="font-display text-center text-xl font-extrabold text-white sm:text-2xl">{group.title}</h3>
            <p className="mx-auto mt-2 max-w-2xl text-center text-sm leading-relaxed text-slate-400">{group.blurb}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((ind) => (
                <article key={ind.name} className="card-glow rounded-2xl border border-white/10 bg-[#0d1526] p-6">
                  <span className="text-3xl" aria-hidden="true">{ind.emoji}</span>
                  <h4 className="mt-3 text-lg font-bold text-white">{ind.name}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{ind.text}</p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 max-w-2xl text-center">
        <p className="text-base leading-relaxed text-slate-300">
          Don&apos;t see your trade? If you run a service business and your
          customers search, call, and book — the system fits. The services
          stay the same; the pages are built around your customers.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 min-[420px]:flex-row">
          <Link
            href={FREE_DEMO_HREF}
            className="grad-bg rounded-full px-7 py-3.5 text-base font-bold text-white"
          >
            Request a Free Demo →
          </Link>
          <Link
            href="/portfolio"
            className="rounded-full border border-white/25 px-7 py-3.5 text-base font-semibold text-white"
          >
            See the demo designs
          </Link>
        </div>
      </div>
    </div>
  );
}
