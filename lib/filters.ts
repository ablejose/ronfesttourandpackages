import type { Region, TourPackage } from "@/data/packages";

export const lengths = [
  { id: "any", label: "Any length" },
  { id: "short", label: "Up to 3 days" },
  { id: "mid", label: "4–5 days" },
  { id: "long", label: "6–7 days" },
] as const;

export type LengthId = (typeof lengths)[number]["id"];
export type Filter = { region: Region | "all"; length: LengthId };

export function matches(p: TourPackage, f: Filter) {
  if (f.region !== "all" && p.region !== f.region) return false;
  if (f.length === "short") return p.days <= 3;
  if (f.length === "mid") return p.days >= 4 && p.days <= 5;
  if (f.length === "long") return p.days >= 6;
  return true;
}

const EVENT = "ronfest:filter";

/** The hero's trip finder lives far from the package grid; a window event connects them. */
export function applyFilter(f: Filter) {
  window.dispatchEvent(new CustomEvent<Filter>(EVENT, { detail: f }));
}

export function onFilter(cb: (f: Filter) => void) {
  const h = (e: Event) => cb((e as CustomEvent<Filter>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
