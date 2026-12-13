"use client";

import { useState } from "react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { allPackages, regions, type Region, type Spot } from "@/data/packages";
import { applyFilter } from "@/lib/filters";
import Bento from "./Bento";

/** Up to 7 spots per region, taking one from each package in turn so every route is represented. */
function spotsFor(region: Region): (Spot & { tag: string })[] {
  const pkgs = allPackages.filter((p) => p.region === region);
  const out: (Spot & { tag: string })[] = [];
  for (let i = 0; out.length < 7 && i < 4; i++) {
    for (const p of pkgs) {
      const s = p.spots[i];
      if (s && out.length < 7 && !out.some((o) => o.image === s.image)) out.push({ ...s, tag: p.duration });
    }
  }
  return out.length >= 7 ? out : out.slice(0, 4);
}

export default function DestinationTabs() {
  const [active, setActive] = useState<Region>("south");
  const region = regions.find((r) => r.id === active)!;

  function showPackages() {
    applyFilter({ region: active, length: "any" });
    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Destinations by region" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {regions.map((r) => (
            <button
              key={r.id}
              role="tab"
              aria-selected={r.id === active}
              onClick={() => setActive(r.id)}
              className={clsx(
                "shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition",
                r.id === active ? "bg-gold text-forest-900" : "bg-white/5 text-ivory/75 ring-1 ring-white/15 hover:text-ivory",
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={showPackages} className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light hover:text-gold">
          {region.label} packages <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-8" key={active} role="tabpanel">
        <Bento spots={spotsFor(active)} />
      </div>
    </div>
  );
}
