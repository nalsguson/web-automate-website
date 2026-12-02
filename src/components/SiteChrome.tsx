"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Site chrome (header + footer) for every public page. The owner-only
// /leads page stays bare — no public nav or footer links to it.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/leads" || pathname.startsWith("/leads/")) {
    return <>{children}</>;
  }
  return (
    <div className="min-h-screen bg-navy-900">
      <Header />
      {children}
      <Footer />
    </div>
  );
}
