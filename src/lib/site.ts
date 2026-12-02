import { SERVICES } from "./services";

// Shared navigation for the whole live site — mirrors the demo website's
// nav order exactly: Home, Services, Our Clients, Portfolio, Industries,
// Service Area, ROI Calculator, Blog, Contact. The footer mirrors it too.
// Service labels are the demo's full service titles (not short names):
// the header dropdown, mobile menu, and footer services row all show
// the full title, matching the demo.
export const SERVICE_LINKS = SERVICES.map((s) => ({
  id: s.id,
  label: s.title,
  href: `/services/${s.id}`,
}));

export type NavItem = { label: string; href: string };

export const NAV_MAIN: NavItem[] = [
  { label: "Home", href: "/" },
  // Services is a dropdown (see Header), not a plain link.
  { label: "Our Clients", href: "/portfolio?tab=clients" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Service Area", href: "/service-area" },
  { label: "ROI Calculator", href: "/roi-calculator" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// Every Free Demo button on the site lands directly on the Contact page form.
export const FREE_DEMO_HREF = "/contact#contact-demo-form";
