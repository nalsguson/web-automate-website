import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Web Automate — Frankfort, IL | Web Automate",
  description:
    "Questions about a website, online scheduling, an AI chatbot, an AI voice receptionist, or SEO for your service business? Reach out — Web Automate is based in Frankfort, IL, builds nationwide, and answers every request within 24 hours.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">Contact</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
        Contact Web Automate — Frankfort, IL
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
        Questions about a website, online scheduling, an AI chatbot, an AI
        voice receptionist, or SEO for your service business? Reach out any
        way you like — we&apos;re based in Frankfort, Illinois, build for
        service businesses across the entire United States, and answer every
        request within 24 hours.
      </p>
      <div className="mt-10">
        <ContactClient />
      </div>
    </main>
  );
}
