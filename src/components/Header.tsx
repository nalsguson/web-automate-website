"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LOGO_DATA_URI } from "@/lib/logo";
import { CONTACT } from "@/lib/services";
import { SERVICE_LINKS, NAV_MAIN, FREE_DEMO_HREF } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  // Services dropdown: close on any outside click or Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    function onPointerDown(e: MouseEvent | TouchEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setServicesOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  // Mobile menu: close on outside tap or Escape; close on route change.
  useEffect(() => {
    if (!mobileOpen) return;
    function onPointerDown(e: MouseEvent | TouchEvent) {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const linkCls = (href: string) =>
    `hover:text-white ${pathname === href ? "font-bold text-white" : ""}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-navy-900/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Web Automate — home">
          <Image
            src={LOGO_DATA_URI}
            alt="Web Automate"
            width={190}
            height={20}
            priority
            unoptimized
            className="h-6 w-auto sm:h-7"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 text-sm text-slate-300 lg:flex" aria-label="Main navigation">
          <Link href="/" className={linkCls("/")}>Home</Link>
          <div className="relative" ref={servicesRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 hover:text-white ${
                pathname.startsWith("/services") ? "font-bold text-white" : ""
              }`}
            >
              Services <span className={`text-xs transition-transform ${servicesOpen ? "rotate-180" : ""}`}>▾</span>
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-700 bg-navy-850 shadow-2xl shadow-black/60">
                {SERVICE_LINKS.map((s) => (
                  <Link
                    key={s.id}
                    href={s.href}
                    onClick={() => setServicesOpen(false)}
                    className="block px-5 py-3 text-sm text-slate-200 hover:bg-slate-800 hover:text-white"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {NAV_MAIN.slice(1).map((n) => (
            <Link key={n.href} href={n.href} className={linkCls(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={FREE_DEMO_HREF}
            className="rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green px-3.5 py-2 text-xs font-bold text-white sm:px-4 sm:text-sm"
          >
            Free Demo
          </Link>
          {/* Mobile hamburger — phones only */}
          <div className="relative lg:hidden" ref={mobileRef}>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-700 text-white"
            >
              <span className={`block h-0.5 w-5 bg-white transition-transform ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-white transition-opacity ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-white transition-transform ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
            {mobileOpen && (
              <div className="absolute right-0 top-full z-50 mt-3 w-72 overflow-hidden rounded-2xl border border-slate-700 bg-navy-850 shadow-2xl shadow-black/60">
                <div className="max-h-[70vh] overflow-y-auto py-2">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="block px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    Home
                  </Link>
                  <p className="px-5 pb-1 pt-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                    Services
                  </p>
                  {SERVICE_LINKS.map((s) => (
                    <Link
                      key={s.id}
                      href={s.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-5 py-2.5 pl-8 text-sm text-slate-200 hover:bg-slate-800 hover:text-white"
                    >
                      {s.label}
                    </Link>
                  ))}
                  {NAV_MAIN.slice(1).map((n) => (
                    <Link
                      key={n.href}
                      href={n.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-5 py-3 text-sm text-slate-200 hover:bg-slate-800 hover:text-white"
                    >
                      {n.label}
                    </Link>
                  ))}
                  <div className="border-t border-slate-700 px-5 py-3 text-xs text-slate-400">
                    📞 <a href={CONTACT.phoneHref} className="text-white">{CONTACT.phoneDisplay}</a>
                    {" · "}
                    <a href={`mailto:${CONTACT.email}`} className="text-white">{CONTACT.email}</a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
