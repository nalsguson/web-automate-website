import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Web Automate — Frankfort, IL | Web Automate",
  description:
    "Questions about a website, online scheduling, an AI chatbot, an AI voice receptionist, or SEO for your service business? Reach out — Web Automate is based in Frankfort, IL, builds nationwide, and answers every request within 24 hours.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-slate-800 bg-[#0d1526]/50 px-4 py-16 sm:px-6 sm:py-20">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#2e6bff]/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 -top-16 h-96 w-96 rounded-full bg-[#14b8a6]/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 left-16 h-96 w-96 rounded-full bg-[#22c55e]/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl">
          <ContactClient />
        </div>
      </section>
    </main>
  );
}
