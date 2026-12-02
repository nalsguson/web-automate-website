import type { Metadata } from "next";
import IndustriesClient from "@/components/IndustriesClient";

export const metadata: Metadata = {
  title: "Industries | Web Automate",
  description:
    "Web Automate builds websites, scheduling, AI chatbots, voice receptionists, and SEO for plumbers, HVAC, roofers, electricians, cleaners, movers, dentists, and 51 service industries across the United States.",
};

export default function IndustriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
          Industries
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Built for service businesses
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
          If your customers find you on Google, call you in a hurry, and book
          you for a job — this system was built for your trade. Every industry
          below already has a demo website design in our portfolio, and every
          one gets the same system: a website that ranks, online scheduling,
          an AI chatbot, an AI voice receptionist, and SEO — built anywhere in
          the United States.
        </p>
      </div>
      <IndustriesClient />
    </main>
  );
}
