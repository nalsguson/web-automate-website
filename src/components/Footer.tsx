import Link from "next/link";
import Image from "next/image";
import { LOGO_DATA_URI } from "@/lib/logo";
import { CONTACT } from "@/lib/services";
import { SERVICE_LINKS, NAV_MAIN, FREE_DEMO_HREF } from "@/lib/site";

// Footer mirrors the navigation bar exactly — same buttons, same order —
// plus a Services row linking each of the five service pages.
export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-navy-950 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6">
        <Link href="/" aria-label="Web Automate — home">
          <Image src={LOGO_DATA_URI} alt="Web Automate" width={190} height={20} unoptimized className="h-7 w-auto" />
        </Link>
        <p className="text-sm text-slate-400">Websites That Rank. Systems That Run Themselves.</p>
        <p className="text-sm text-slate-400">
          <a href={CONTACT.phoneHref} className="hover:text-white">{CONTACT.phoneDisplay}</a>
          {"  ·  "}
          <a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a>
          {"  ·  "}
          <a href={CONTACT.websiteUrl} className="hover:text-white">{CONTACT.website}</a>
          {"  ·  Frankfort, IL"}
        </p>
        <Link
          href={FREE_DEMO_HREF}
          className="rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-6 py-2.5 text-sm font-bold text-white"
        >
          Free Demo
        </Link>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-slate-400" aria-label="Footer navigation">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/#services" className="hover:text-white">Services</Link>
          {NAV_MAIN.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-white">
              {n.label}
            </Link>
          ))}
        </nav>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-slate-500" aria-label="Footer services">
          <span className="font-bold text-slate-400">Services:</span>
          {SERVICE_LINKS.map((s) => (
            <Link key={s.id} href={s.href} className="hover:text-white">
              {s.label}
            </Link>
          ))}
          <Link href="/#services" className="hover:text-white">
            All Services
          </Link>
        </nav>
        <p className="text-xs text-slate-500">© 2026 Web Automate. All rights reserved.</p>
      </div>
    </footer>
  );
}
