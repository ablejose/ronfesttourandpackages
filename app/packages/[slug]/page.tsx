import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BedDouble, Check, ChevronRight, Clock, Info, MapPin, Sparkles, UtensilsCrossed, X } from "lucide-react";
import { allPackages as packages, getPackage, regions } from "@/data/packages";
import { site } from "@/data/site";
import Bento from "@/components/Bento";
import Itinerary from "@/components/Itinerary";
import BookingPanel from "@/components/BookingPanel";
import MobileBookBar from "@/components/MobileBookBar";
import PackageCard from "@/components/PackageCard";
import { WhatsAppIcon } from "@/components/icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPackage(params.slug);
  if (!p) return {};
  const title = `${p.name} · ${p.duration} tour package`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/packages/${p.slug}/` },
    openGraph: { title: `${title} | ${site.name}`, description: p.summary, images: [{ url: p.hero }] },
  };
}


export default function PackagePage({ params }: { params: { slug: string } }) {
  const pkg = getPackage(params.slug);
  if (!pkg) notFound();
  // Same region first, then signature tours, then the rest: always three suggestions.
  const others = [
    ...packages.filter((p) => p.slug !== pkg.slug && p.region === pkg.region),
    ...packages.filter((p) => p.slug !== pkg.slug && p.region !== pkg.region && p.signature),
    ...packages.filter((p) => p.slug !== pkg.slug && p.region !== pkg.region && !p.signature),
  ].slice(0, 3);
  const subnav = [
    { id: "places", label: "Places" },
    { id: "overview", label: "Overview" },
    { id: "itinerary", label: "Itinerary" },
    ...(pkg.menu ? [{ id: "food", label: "Food" }] : []),
    { id: "inclusions", label: "Inclusions" },
  ];
  const regionLabel = regions.find((r) => r.id === pkg.region)?.label;

  const facts = [
    { icon: Clock, label: "Duration", value: pkg.duration },
    { icon: BedDouble, label: "Stay", value: pkg.stay },
    { icon: UtensilsCrossed, label: "Food", value: pkg.meals },
    { icon: MapPin, label: "Starts from", value: pkg.startsFrom },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[82svh] items-end overflow-hidden bg-forest-900 text-ivory">
        <Image src={pkg.hero} alt={pkg.name} fill priority sizes="100vw" className="-z-20 animate-kenburns object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,24,22,.6)_0%,rgba(8,24,22,.15)_40%,rgba(8,24,22,.92)_100%)]" />
        <div className="shell pb-14 pt-36 sm:pb-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-ivory/70">
            <Link href="/" className="hover:text-ivory">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/#packages" className="hover:text-ivory">Packages</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ivory/90">{regionLabel}</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-ivory">{pkg.name}</span>
          </nav>
          <p className="eyebrow mt-8 animate-fadeup !text-gold-light">
            {pkg.signature ? "Signature group tour" : regionLabel} · {pkg.duration} · {pkg.states}
          </p>
          <h1 className="mt-5 max-w-4xl animate-fadeup font-display text-[2.6rem] leading-[1.02] tracking-[-0.02em] [animation-delay:.1s] sm:text-7xl">
            {pkg.name}
          </h1>
          <p className="mt-5 flex animate-fadeup flex-wrap items-center gap-x-3 gap-y-1 text-lg text-ivory/90 [animation-delay:.2s]">
            {pkg.route.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span className="h-px w-8 bg-gold" />}
                {r}
              </span>
            ))}
          </p>
          <div className="mt-9 flex animate-fadeup flex-wrap gap-3 [animation-delay:.3s]">
            <a href="#booking" className="btn-gold">
              Book this trip
            </a>
            <a href={waLink(quickEnquiry(pkg))} target="_blank" rel="noopener" className="btn-ghost">
              <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="border-b border-ink/[0.07] bg-sand/60">
        <div className="shell grid grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }, i) => (
            <div
              key={label}
              className={`flex items-start gap-3 py-6 pr-4 ${i % 2 ? "border-l border-ink/[0.08] pl-5" : ""} ${i > 1 ? "border-t border-ink/[0.08] lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-5" : ""}`}
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
                <p className="mt-1 text-[15px] font-semibold leading-snug text-ink">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sub-nav */}
      <div className="sticky top-[64px] z-30 border-b border-ink/[0.07] bg-ivory/95 backdrop-blur-md">
        <nav className="shell no-scrollbar flex gap-7 overflow-x-auto" aria-label="On this page">
          {subnav.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 border-b-2 border-transparent py-4 text-[13px] font-semibold text-ink/65 transition hover:border-gold hover:text-ink">
              {s.label}
            </a>
          ))}
          <a href="#booking" className="ml-auto hidden shrink-0 py-4 text-[13px] font-bold text-forest-600 hover:text-forest lg:block">
            Book now →
          </a>
        </nav>
      </div>

      {/* Places */}
      <section id="places" className="bg-forest-800 py-16 text-ivory sm:py-20">
        <div className="shell">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between" data-reveal>
            <div>
              <p className="eyebrow !text-gold-light">The places</p>
              <h2 className="h-section mt-4 !text-ivory">{pkg.spots.length} stops you will see</h2>
            </div>
            <p className="max-w-sm text-sm text-ivory/65">Real photographs of each stop on this route.</p>
          </div>
          <Bento spots={pkg.spots} />
        </div>
      </section>

      {/* Main + booking */}
      <div className="shell grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_380px] lg:gap-14">
        <div className="min-w-0 space-y-20">
          <section id="overview">
            <p className="eyebrow">Overview</p>
            <p className="mt-5 font-display text-2xl leading-snug text-ink sm:text-[1.9rem]">{pkg.summary}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 text-[15px] font-medium text-ink ring-1 ring-ink/[0.07]">
                  <Sparkles className="h-4 w-4 shrink-0 text-gold-dark" /> {h}
                </li>
              ))}
            </ul>
            {!pkg.signature && (
              <p className="mt-6 flex gap-3 rounded-xl bg-gold/10 px-4 py-3.5 text-sm leading-relaxed text-ink/80 ring-1 ring-gold/30">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                <span>
                  <strong className="font-semibold text-ink">A sample itinerary.</strong> Dates, hotels, transport and
                  inclusions are tailored to your group and confirmed in your quote. Want to add a day or a place? Just ask.
                </span>
              </p>
            )}
            <p className="mt-6 text-sm text-muted">
              <span className="font-semibold text-ink">Best for:</span> {pkg.idealFor}. <span className="font-semibold text-ink">Schedule:</span> {pkg.rhythm}.
            </p>
          </section>

          <section id="itinerary">
            <p className="eyebrow">Itinerary</p>
            <h2 className="h-section mt-4 mb-10">{pkg.kind === "day" ? "Hour by hour" : "Day by day"}</h2>
            <Itinerary days={pkg.itinerary} />
          </section>

          {pkg.menu && (
          <section id="food">
            <p className="eyebrow">Food menu</p>
            <h2 className="h-section mt-4">What&apos;s on the table</h2>
            <div className="mt-10 grid overflow-hidden rounded-[22px] bg-ink/[0.08] ring-1 ring-ink/[0.08] sm:grid-cols-3" style={{ gap: 1 }}>
              {pkg.menu.map((m) => (
                <div key={m.meal} className="bg-white p-6">
                  <p className="font-display text-xl text-forest">{m.meal}</p>
                  {m.note && <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-dark">{m.note}</p>}
                  <ul className="mt-4 space-y-2 text-[15px] text-ink/80">
                    {m.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gold" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          )}

          <section id="inclusions">
            <p className="eyebrow">What&apos;s included</p>
            <h2 className="h-section mt-4">The package, in full</h2>
            <div className={`mt-10 grid gap-5 ${pkg.exclusions || pkg.facilities ? "md:grid-cols-2" : ""}`}>
              <div className="rounded-[22px] bg-forest p-7 text-ivory">
                <p className="font-display text-xl text-gold-light">Included</p>
                <ul className="mt-5 space-y-3">
                  {pkg.inclusions.map((x) => (
                    <li key={x} className="flex gap-3 text-[15px]">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
              {(pkg.exclusions || pkg.facilities) && (
                <div className="rounded-[22px] bg-white p-7 ring-1 ring-ink/[0.07]">
                  {pkg.facilities && (
                    <>
                      <p className="font-display text-xl text-ink">On the bus</p>
                      <ul className="mt-5 space-y-3">
                        {pkg.facilities.map((x) => (
                          <li key={x} className="flex gap-3 text-[15px] text-ink/85">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" /> {x}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {pkg.exclusions && (
                    <>
                      <p className="font-display text-xl text-ink">Not included</p>
                      <ul className="mt-5 space-y-3">
                        {pkg.exclusions.map((x) => (
                          <li key={x} className="flex gap-3 text-[15px] text-ink/70">
                            <X className="mt-0.5 h-5 w-5 shrink-0 text-ink/35" /> {x}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="lg:relative">
          <div className="lg:sticky lg:top-[136px]">
            <BookingPanel pkg={pkg} />
          </div>
        </aside>
      </div>

      {/* Other packages */}
      <section className="bg-sand/50 py-16 sm:py-24">
        <div className="shell">
          <p className="eyebrow">More journeys</p>
          <h2 className="h-section mt-4">You might also like</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {others.map((p, i) => (
              <PackageCard key={p.slug} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <MobileBookBar pkg={pkg} />
    </>
  );
}
