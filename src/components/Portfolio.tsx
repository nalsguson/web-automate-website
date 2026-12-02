"use client";

import { useState } from "react";
import DemoRolodex from "@/components/DemoRolodex";
import { FIRST_TEN_DEMOS } from "@/lib/portfolio-demos";

// Home page portfolio: the first ten demo sites, with the iPhone /
// Desktop toggle copied from the demo website. iPhone stays the default.
export default function Portfolio() {
  const [view, setView] = useState<"iphone" | "desktop">("iphone");

  return (
    <div>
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
      <DemoRolodex key={view} demos={FIRST_TEN_DEMOS} view={view} />
    </div>
  );
}
