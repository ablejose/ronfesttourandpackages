"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { packages } from "@/data/packages";
import { WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

const slides = [
  { pkg: "kuttanad-backwaters", image: "/images/hero-backwaters.webp", place: "Kuttanad, Kerala" },
  { pkg: "mysore-coorg", image: "/images/hero-mysore.webp", place: "Mysuru, Karnataka" },
  { pkg: "wayanad-ooty", image: "/images/hero-nilgiris.webp", place: "The Nilgiris, Tamil Nadu" },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [active]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-900 text-ivory">
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={clsx("absolute inset-0 -z-20 transition-opacity duration-[1600ms]", i === active ? "opacity-100" : "opacity-0")}
          aria-hidden={i !== active}
        >
          <Image
            src={s.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={clsx("object-cover", i === active && "animate-kenburns")}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,24,22,.55)_0%,rgba(8,24,22,.25)_35%,rgba(8,24,22,.55)_65%,rgba(8,24,22,.95)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_40%,rgba(8,24,22,.55),transparent_60%)]" />

      <div className="shell flex flex-1 flex-col justify-center pt-32 pb-10">
        <p className="eyebrow animate-fadeup !text-gold-light">Travel with Roni</p>
        <h1 className="mt-6 max-w-4xl animate-fadeup font-display text-[2.75rem] leading-[1.02] tracking-[-0.02em] [animation-delay:.12s] sm:text-7xl lg:text-[5.4rem]">
          Journeys across India, <em className="font-normal italic text-gold-light">handled end to end.</em>
        </h1>
        <p className="mt-6 max-w-xl animate-fadeup text-base leading-relaxed text-ivory/85 [animation-delay:.24s] sm:text-lg">
          All-inclusive group tours from Adoor: the bus, the guide, unlimited food, tolls and permits are all taken care of.
          You just bring the group.
        </p>
        <div className="mt-9 flex animate-fadeup flex-wrap gap-3 [animation-delay:.36s]">
          <Link href="#packages" className="btn-gold">
            Explore packages <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" className="btn-ghost">
            <WhatsAppIcon className="h-4 w-4" /> Plan on WhatsApp
          </a>
        </div>

        <p className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-ivory/70">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Now showing: {slides[active].place}
        </p>
      </div>

      {/* Package quick-pick */}
      <div className="relative border-t border-white/10 bg-forest-900/40 backdrop-blur-md">
        <div className="shell">
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory overflow-x-auto sm:mx-0 sm:grid sm:grid-cols-3">
            {slides.map((s, i) => {
              const p = packages.find((x) => x.slug === s.pkg)!;
              return (
                <Link
                  key={p.slug}
                  href={`/packages/${p.slug}/`}
                  onMouseEnter={() => setActive(i)}
                  className={clsx(
                    "group relative flex min-w-[82%] snap-start items-center gap-4 px-5 py-5 transition sm:min-w-0 sm:px-6",
                    i > 0 && "sm:border-l sm:border-white/10",
                  )}
                >
                  <span
                    className={clsx(
                      "absolute inset-x-0 top-0 h-[2px] origin-left bg-gold transition-transform duration-700",
                      i === active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-white/20">
                    <Image src={p.cover} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                      {p.duration} · {p.states}
                    </span>
                    <span className="mt-1 block font-display text-lg leading-tight text-ivory">{p.name}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ivory/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
