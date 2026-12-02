import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Demo Websites | Web Automate",
  description:
    "Browse all twenty-three Web Automate demo websites — real website designs built for plumbers, roofers, HVAC, electricians, landscapers, dentists, and more. See what your business could look like.",
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
