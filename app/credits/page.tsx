import type { Metadata } from "next";
import Image from "next/image";
import credits from "@/data/photo-credits.json";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Photographers and licences for the destination photos used on this site.",
  robots: { index: false },
};

const clean = (a: string) => a.replace(/^This Photo was taken by\s*/i, "").replace(/\.$/, "");

export default function Credits() {
  return (
    <section className="shell pb-24 pt-36">
      <p className="eyebrow">Photo credits</p>
      <h1 className="h-section mt-5">The photographers behind these views</h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
        Destination photos come from Wikimedia Commons and are used under the licences listed below. Images were resized
        and compressed for the web.
      </p>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {credits.map((c) => (
          <li key={c.file} className="flex gap-4 rounded-2xl bg-white p-3 ring-1 ring-ink/[0.07]">
            <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
              <Image src={c.file} alt={c.caption} fill sizes="96px" className="object-cover" />
            </span>
            <span className="min-w-0 text-[13px] leading-snug">
              <span className="block font-semibold text-ink">{c.caption}</span>
              <span className="mt-1 block text-muted">
                {clean(c.author)} · {c.license}
              </span>
              <a href={c.source} target="_blank" rel="noopener" className="mt-1 block truncate text-forest-600 underline-offset-2 hover:underline">
                View on Wikimedia Commons
              </a>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
