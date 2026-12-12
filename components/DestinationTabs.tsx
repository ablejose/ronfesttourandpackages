"use client";

import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { packages } from "@/data/packages";
import Bento from "./Bento";

export default function DestinationTabs() {
  const [active, setActive] = useState(packages[0].slug);
  const pkg = packages.find((p) => p.slug === active)!;

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Destinations by package" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {packages.map((p) => (
            <button
              key={p.slug}
              role="tab"
              aria-selected={p.slug === active}
              onClick={() => setActive(p.slug)}
              className={clsx(
                "shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition",
                p.slug === active ? "bg-gold text-forest-900" : "bg-white/5 text-ivory/75 ring-1 ring-white/15 hover:text-ivory",
              )}
            >
              {p.route.join(" & ")}
            </button>
          ))}
        </div>
        <Link
          href={`/packages/${pkg.slug}/`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light hover:text-gold"
        >
          See the {pkg.duration.toLowerCase()} itinerary <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-8" key={pkg.slug} role="tabpanel">
        <Bento spots={pkg.spots} />
      </div>
    </div>
  );
}
