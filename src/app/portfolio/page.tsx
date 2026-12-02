import type { Metadata } from "next";
import PortfolioClient from "@/components/PortfolioClient";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { DESCRIPTIONS, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Demo Websites | Web Automate",
  description: DESCRIPTIONS.portfolio,
  path: "/portfolio",
});

type Tab = "all" | "iphone" | "desktop" | "clients";

function tabFromParam(p: string | string[] | undefined): Tab {
  return p === "iphone" || p === "desktop" || p === "clients" ? p : "all";
}

// The page header is server-rendered (H1 + intro in the SSR HTML); the
// interactive tab/rolodex part lives in PortfolioClient, which receives
// the tab as a prop from the URL instead of reading useSearchParams —
// that hook would force the whole page to render client-side only.
export default function PortfolioPage({
  searchParams,
}: {
  searchParams: { tab?: string | string[] };
}) {
  const tab = tabFromParam(searchParams?.tab);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
  ];
  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Portfolio" }]} />
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Demo Websites
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
          Browse all twenty-three demo websites — real designs built for real
          trades. Every demo is a full website concept: find your trade and
          see what yours could look like.
        </p>
      </div>
      <PortfolioClient initialTab={tab} />
    </main>
  );
}
