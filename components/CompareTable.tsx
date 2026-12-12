import Link from "next/link";
import { packages } from "@/data/packages";
import { WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

const rows: { label: string; get: (p: (typeof packages)[number]) => string }[] = [
  { label: "Duration", get: (p) => p.duration },
  { label: "Route", get: (p) => p.route.join(" → ") },
  { label: "How it runs", get: (p) => p.rhythm },
  { label: "Stay", get: (p) => p.stay },
  { label: "Food", get: (p) => p.meals },
  { label: "Starts from", get: (p) => p.startsFrom },
  { label: "Best for", get: (p) => p.idealFor },
];

export default function CompareTable() {
  return (
    <div data-reveal className="overflow-hidden rounded-[22px] bg-white ring-1 ring-ink/[0.07]">
      <div className="no-scrollbar overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-forest text-ivory">
              <th scope="col" className="sticky left-0 z-10 w-44 bg-forest px-6 py-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Compare
              </th>
              {packages.map((p) => (
                <th key={p.slug} scope="col" className="px-6 py-5 font-display text-lg font-normal">
                  <Link href={`/packages/${p.slug}/`} className="hover:text-gold-light">
                    {p.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.label} className={i % 2 ? "bg-ivory/60" : "bg-white"}>
                <th scope="row" className={`sticky left-0 z-10 px-6 py-4 text-[12px] font-semibold uppercase tracking-wider text-muted ${i % 2 ? "bg-[#fcfaf5]" : "bg-white"}`}>
                  {r.label}
                </th>
                {packages.map((p) => (
                  <td key={p.slug} className="px-6 py-4 align-top leading-snug text-ink/85">
                    {r.get(p)}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-ink/[0.06]">
              <th scope="row" className="sticky left-0 z-10 bg-white px-6 py-5" />
              {packages.map((p) => (
                <td key={p.slug} className="px-6 py-5">
                  <a href={waLink(quickEnquiry(p))} target="_blank" rel="noopener" className="btn-wa !py-2.5 !text-[13px]">
                    <WhatsAppIcon className="h-4 w-4" /> Book this trip
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
