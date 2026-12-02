import type { Metadata } from "next";
import LeadsClient from "@/components/LeadsClient";

// Owner-only dashboard: never indexed, never in the sitemap or nav.
export const metadata: Metadata = {
  title: "Leads — Owner Only | Web Automate",
  robots: { index: false, follow: false },
};

export default function LeadsPage() {
  return <LeadsClient />;
}
