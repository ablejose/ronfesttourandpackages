"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { allPackages, regions, type Region } from "@/data/packages";
import { WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";
import { lengths, type LengthId, applyFilter } from "@/lib/filters";

const slides: { pkg: string; image: string; place: string; state: string }[] = [
  { pkg: "golden-triangle", image: "/images/taj.webp", place: "Taj Mahal", state: "Agra, Uttar Pradesh" },
  { pkg: "kashmir", image: "/images/dal-lake.webp", place: "Dal Lake", state: "Srinagar, Kashmir" },
  { pkg: "kuttanad-backwaters", image: "/images/hero-backwaters.webp", place: "The Backwaters", state: "Alappuzha, Kerala" },
  { pkg: "ladakh", image: "/images/pangong.webp", place: "Pangong Tso", state: "Ladakh" },
  { pkg: "rajasthan", image: "/images/pichola.webp", place: "Lake Pichola", state: "Udaipur, Rajasthan" },
  { pkg: "mysore-coorg", image: "/images/hero-mysore.webp", place: "Mysuru Palace", state: "Mysuru, Karnataka" },
];

const DURATION = 7000;
const stateCount = new Set(allPackages.flatMap((p) => p.states.split(" · "))).size;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [region, setRegion] = useState<Region | "all">("all");
  const [length, setLength] = useState<LengthId>("any");

  const go = useCallback((d: number) => setActive((a) => (a + d + slides.length) % slides.length), []);

  useEffect(() => {
    const t = setTimeout(() => go(1), DURATION);
    return () => clearTimeout(t);
  }, [active, go]);

  const slide = slides[active];
  const pkg = allPackages.find((p) => p.slug === slide.pkg)!;

  function find(e: React.FormEvent) {
    e.preventDefault();
    applyFilter({ region, length });
    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-900 text-ivory">
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={clsx("absolute inset-0 -z-20 transition-opacity duration-[1800ms] ease-out", i === active ? "opacity-100" : "opacity-0")}
          aria-hidden={i !== active}
        >
          <Image
            src={s.image}
            alt={i === active ? `${s.place}, ${s.state}` : ""}
            fill
            priority={i === 0}
            sizes="100vw"
            className={clsx("object-cover", i === active && "animate-kenburns")}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,20,18,.88)_0%,rgba(6,20,18,.55)_42%,rgba(6,20,18,.08)_75%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-forest-900 to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-forest-900/70 to-transparent" />

      <div className="shell grid flex-1 items-center gap-10 pb-10 pt-32 lg:grid-cols-[1fr_300px] lg:pt-36">
        <div className="max-w-3xl">
          <p className="eyebrow animate-fadeup !text-gold-light">RONFEST Tour &amp; Packages · Travel with Roni</p>
          <h1 className="mt-6 animate-fadeup font-display text-[2.9rem] leading-[0.98] tracking-[-0.025em] [animation-delay:.1s] sm:text-7xl lg:text-[5.6rem]">
            Discover India,
            <br />
            <em className="font-light italic text-gold-light">the Roni way.</em>
          </h1>
          <p className="mt-6 max-w-xl animate-fadeup text-base leading-relaxed text-ivory/85 [animation-delay:.2s] sm:text-lg">
            From Kerala&apos;s backwaters to the lakes of Ladakh: hand-planned tours where transport, stays, food and
            sightseeing are all taken care of. Booked in one WhatsApp chat.
          </p>

          {/* Trip finder */}
          <form
            onSubmit={find}
            className="mt-9 grid animate-fadeup overflow-hidden rounded-2xl bg-ivory text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)] [animation-delay:.3s] sm:grid-cols-[1.2fr_1fr_auto]"
          >
            <label className="block px-5 py-3.5 sm:border-r sm:border-ink/10">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Where to</span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value as Region | "all")}
                className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-[15px] font-semibold focus:outline-none"
              >
                <option value="all">Anywhere in India</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}: {r.blurb}
                  </option>
                ))}
              </select>
            </label>
            <label className="block border-t border-ink/10 px-5 py-3.5 sm:border-t-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Trip length</span>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value as LengthId)}
                className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent text-[15px] font-semibold focus:outline-none"
              >
                {lengths.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>
            <div className="p-2">
              <button type="submit" className="btn-gold h-full w-full !rounded-xl !px-7">
                <Search className="h-4 w-4" /> Find trips
              </button>
            </div>
          </form>
          <p className="mt-4 animate-fadeup text-sm text-ivory/75 [animation-delay:.4s]">
            Know where you want to go?{" "}
            <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 font-semibold text-ivory underline decoration-gold/70 underline-offset-4 hover:decoration-gold">
              <WhatsAppIcon className="h-4 w-4 text-wa" /> Plan it with Roni
            </a>
          </p>
        </div>

        {/* Current destination card */}
        <div className="hidden self-end lg:block">
          <div className="rounded-2xl border border-white/15 bg-forest-900/45 p-6 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] text-ivory/60">
              <span>
                <span className="text-gold-light">{String(active + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}
              </span>
              <span className="flex gap-1">
                <button type="button" onClick={() => go(-1)} aria-label="Previous destination" className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next destination" className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-white/20 transition hover:bg-white/10">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </span>
            </div>
            <p key={slide.place} className="mt-5 animate-fadeup font-display text-3xl leading-tight">
              {slide.place}
            </p>
            <p className="mt-1 text-sm text-ivory/65">{slide.state}</p>
            <Link href={`/packages/${pkg.slug}/`} className="group mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">{pkg.duration} package</span>
                <span className="mt-0.5 block font-semibold">{pkg.name}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1 group-hover:text-gold" />
            </Link>
          </div>
        </div>
      </div>

      {/* Progress + stats */}
      <div className="shell pb-8">
        <div className="flex gap-2" role="tablist" aria-label="Destinations">
          {slides.map((s, i) => (
            <button
              key={s.place}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={s.place}
              onClick={() => setActive(i)}
              className="group relative h-8 flex-1 text-left"
            >
              <span className="absolute inset-x-0 top-0 h-[2px] overflow-hidden rounded bg-white/20">
                <span
                  key={i === active ? `on-${active}` : "off"}
                  className={clsx("block h-full bg-gold", i === active ? "animate-[progress_7s_linear_forwards]" : i < active ? "w-full" : "w-0")}
                />
              </span>
              <span className={clsx("mt-3 hidden truncate text-[11px] font-semibold uppercase tracking-[0.18em] transition sm:block", i === active ? "text-ivory" : "text-ivory/45 group-hover:text-ivory/80")}>
                {s.place}
              </span>
            </button>
          ))}
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-ivory sm:max-w-xl">
          {[
            [String(allPackages.length), "Curated journeys"],
            [String(stateCount), "States & UTs"],
            ["1–7", "Day trips to week-long tours"],
          ].map(([n, l]) => (
            <div key={l}>
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-3xl text-gold-light sm:text-4xl">{n}</dd>
              <dd className="mt-1 text-[11px] leading-snug text-ivory/60 sm:text-xs">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
