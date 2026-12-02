import { EXTRA_DEMOS } from "./portfolio-extra-meta";
import { SLOT_LABELS, SLOT_NAMES } from "@/components/DemoSites";

export type PortfolioDemo = {
  num: number; // demo number in the 55-demo portfolio (1–55)
  name: string;
  niche: string;
  theme: string;
  // First ten are JSX replicas (iphoneImage null, desktopImage set).
  // The other thirteen are screenshots, loaded lazily (see loadExtraImages)
  // so the home page doesn't ship them in its first-load bundle.
  jsx: boolean;
  desktopImage: string | null;
  extraIndex: number | null;
};

export type ExtraImages = { iphone: string[]; desktop: string[] };

// The 13 extra demo screenshots (demos 13, 14, 16, 17, 19, 26, 30, 35,
// 38, 42, 47, 48, 54) are ~5 MB of data URIs. They load on demand —
// only the inner /portfolio page needs them; the home page never does.
export async function loadExtraImages(): Promise<ExtraImages> {
  const [iphone, desktop] = await Promise.all([
    import("./portfolio-extra-images"),
    import("./portfolio-extra-desktop-images"),
  ]);
  return { iphone: iphone.EXTRA_IPHONE_IMAGES, desktop: desktop.EXTRA_DESKTOP_IMAGES };
}

// The 10 desktop screenshots (~2.9 MB of data URIs) load on demand too —
// only when the visitor switches to Desktop View — so the home page
// doesn't ship them in its first-load bundle. Callers pass the loaded
// array to DemoRolodex as `desktopImages`.
export async function loadDesktopImages(): Promise<string[]> {
  const { DESKTOP_IMAGES } = await import("./portfolio-desktop-images");
  return DESKTOP_IMAGES;
}

export const FIRST_TEN_DEMOS: PortfolioDemo[] = SLOT_NAMES.map((name, i) => ({
  num: i + 1,
  name,
  niche: SLOT_LABELS[i][0].replace(/^\d+ — /, ""),
  theme: SLOT_LABELS[i][1],
  jsx: true,
  // Desktop screenshot loads on demand (see loadDesktopImages) — null
  // until the caller fetches it and passes it via DemoRolodex's
  // `desktopImages` prop.
  desktopImage: null,
  extraIndex: null,
}));

export const EXTRA_DEMO_LIST: PortfolioDemo[] = EXTRA_DEMOS.map((d, i) => ({
  num: d.num,
  name: d.name,
  niche: d.niche,
  theme: d.theme,
  jsx: false,
  desktopImage: null,
  extraIndex: i,
}));

// The inner Portfolio page Rolodex: first ten + #13, #14, #16, #17, #19,
// #26, #30, #35, #38, #42, #47, #48, #54 — twenty-three demos total.
export const ALL_23_DEMOS: PortfolioDemo[] = [...FIRST_TEN_DEMOS, ...EXTRA_DEMO_LIST];

export function demoLabel(d: PortfolioDemo): string {
  return `${String(d.num).padStart(2, "0")} — ${d.niche}`;
}
