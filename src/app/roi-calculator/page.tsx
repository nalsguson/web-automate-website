import type { Metadata } from "next";
import RoiCalculatorClient from "@/components/RoiCalculatorClient";
import { breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { DESCRIPTIONS, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "ROI Calculator — What Missed Calls Cost You | Web Automate",
  description: DESCRIPTIONS.roi,
  path: "/roi-calculator",
});

export default function RoiCalculatorPage() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "ROI Calculator", href: "/roi-calculator" },
  ];
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
      <RoiCalculatorClient />
    </main>
  );
}
