"use client";

import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { allPackages, regions } from "@/data/packages";
import { lengths, matches, onFilter, type Filter } from "@/lib/filters";
import { quickEnquiry, waLink } from "@/lib/whatsapp";
import PackageCard from "./PackageCard";
import { WhatsAppIcon } from "./icons";

export default function PackageExplorer() {
  const [f, setF] = useState<Filter>({ region: "all", length: "any" });
  useEffect(() => onFilter(setF), []);

  const shown = useMemo(() => allPackages.filter((p) => matches(p, f)), [f]);
  const count = (region: Filter["region"]) => allPackages.filter((p) => matches(p, { ...f, region })).length;

  const tabs = [{ id: "all" as const, label: "All India" }, ...regions.map((r) => ({ id: r.id, label: r.label }))];

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-ink/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Region" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {tabs.map((t) => {
            const on = f.region === t.id;
            const n = count(t.id);
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => setF((p) => ({ ...p, region: t.id }))}
                className={clsx(
                  "flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition",
                  on ? "bg-forest text-ivory" : "bg-white text-ink/70 ring-1 ring-ink/10 hover:text-ink hover:ring-ink/25",
                )}
              >
                {t.label}
                <span className={clsx("rounded-full px-1.5 text-[11px]", on ? "bg-gold text-forest-900" : "bg-ink/[0.06] text-ink/55")}>{n}</span>
              </button>
            );
          })}
        </div>
        <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0" aria-label="Trip length">
          {lengths.map((l) => (
            <button
              key={l.id}
              onClick={() => setF((p) => ({ ...p, length: l.id }))}
              aria-pressed={f.length === l.id}
              className={clsx(
                "shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold transition",
                f.length === l.id ? "bg-gold/20 text-gold-dark ring-1 ring-gold/50" : "text-ink/55 hover:text-ink",
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {allPackages.length} journeys
      </p>

      {shown.length ? (
        <div className="mt-6 flex flex-wrap justify-center gap-6 lg:gap-7">
          {shown.map((p, i) => (
            <div key={p.slug} className="flex w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-18.67px)]">
              <PackageCard pkg={p} index={i % 3} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[22px] bg-white p-10 text-center ring-1 ring-ink/[0.07]">
          <p className="font-display text-2xl text-ink">No ready-made trip for that combination yet.</p>
          <p className="mt-2 text-muted">Tell Roni where and how long, and we will plan it for your group.</p>
          <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" className="btn-wa mt-6">
            <WhatsAppIcon className="h-5 w-5" /> Plan a custom trip
          </a>
        </div>
      )}
    </div>
  );
}
