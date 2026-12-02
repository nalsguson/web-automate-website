"use client";

import { useEffect, useRef, useState } from "react";
import DemoRolodex from "@/components/DemoRolodex";
import { FIRST_TEN_DEMOS, loadDesktopImages } from "@/lib/portfolio-demos";

// Home page portfolio: the first ten demo sites, with the iPhone /
// Desktop toggle copied from the demo website. iPhone stays the default.
//
// Speed: the demo-image data (~3.7 MB of base64) is NOT in the first
// paint. The iPhone hero photos load when this section approaches the
// viewport; the desktop screenshots load only when the visitor picks
// Desktop View. Until then the slots show placeholders — the demo names
// and labels still render server-side, so nothing changes for SEO.
export default function Portfolio() {
  const [view, setView] = useState<"iphone" | "desktop">("iphone");
  const [iphoneImages, setIphoneImages] = useState<string[] | null>(null);
  const [desktopImages, setDesktopImages] = useState<string[] | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Load the iPhone hero photos once the section is near the viewport.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      import("@/lib/portfolio-images").then((m) =>
        setIphoneImages(m.DEMO_IMAGES)
      );
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          import("@/lib/portfolio-images").then((m) =>
            setIphoneImages(m.DEMO_IMAGES)
          );
          io.disconnect();
        }
      },
      { rootMargin: "600px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Load the desktop screenshots only when Desktop View is picked.
  useEffect(() => {
    if (view === "desktop" && !desktopImages) {
      loadDesktopImages().then(setDesktopImages);
    }
  }, [view, desktopImages]);

  return (
    <div ref={sectionRef}>
      <div className="mb-8 flex justify-center">
        <div className="inline-flex gap-1 rounded-full border border-slate-700 bg-slate-800/60 p-1">
          <button
            onClick={() => setView("iphone")}
            className={`rounded-full px-5 py-2 text-sm font-bold ${
              view === "iphone"
                ? "bg-gradient-to-r from-brand-blue to-brand-green text-white"
                : "text-slate-300 hover:text-white"
            }`}
          >
            📱 iPhone View
          </button>
          <button
            onClick={() => setView("desktop")}
            className={`rounded-full px-5 py-2 text-sm font-bold ${
              view === "desktop"
                ? "bg-gradient-to-r from-brand-blue to-brand-green text-white"
                : "text-slate-300 hover:text-white"
            }`}
          >
            🖥️ Desktop View
          </button>
        </div>
      </div>
      <DemoRolodex
        key={view}
        demos={FIRST_TEN_DEMOS}
        view={view}
        iphoneImages={iphoneImages}
        desktopImages={desktopImages}
      />
    </div>
  );
}
