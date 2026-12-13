import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { regions, type TourPackage } from "@/data/packages";
import { WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

export default function PackageCard({ pkg, index = 0 }: { pkg: TourPackage; index?: number }) {
  const href = `/packages/${pkg.slug}/`;
  return (
    <article
      data-reveal
      style={{ ["--d" as string]: `${index * 110}ms` }}
      className="group flex w-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_1px_0_rgba(20,32,30,.06),0_24px_60px_-30px_rgba(14,38,34,.35)] ring-1 ring-ink/[0.06] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-35px_rgba(14,38,34,.55)]"
    >
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden" aria-label={`${pkg.name} details`}>
        <Image
          src={pkg.cover}
          alt={pkg.name}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-[1200ms] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-forest">
          {pkg.duration}
        </span>
        {pkg.signature ? (
          <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest-900">
            Signature group tour
          </span>
        ) : (
          <span className="absolute right-4 top-4 rounded-full bg-forest-900/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gold-light backdrop-blur">
            {regions.find((r) => r.id === pkg.region)?.label}
          </span>
        )}
        <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-medium text-ivory">
          <MapPin className="h-4 w-4 text-gold" /> {pkg.route.join(" → ")}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">{pkg.states}</p>
        <h3 className="mt-2 font-display text-[1.7rem] leading-tight text-ink">
          <Link href={href} className="hover:text-forest-600">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-3 flex items-start gap-2 text-[13px] leading-snug text-muted">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" /> {pkg.rhythm}
        </p>
        <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-ink/75">{pkg.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {pkg.highlights.slice(0, 4).map((h) => (
            <li key={h} className="chip bg-sand/70 text-ink/80">
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto grid grid-cols-[1fr_auto] gap-2 pt-7">
          <Link href={href} className="btn-dark">
            View itinerary <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={waLink(quickEnquiry(pkg))}
            target="_blank"
            rel="noopener"
            className="btn-wa !px-4"
            aria-label={`Book ${pkg.name} on WhatsApp`}
          >
            <WhatsAppIcon className="h-5 w-5" /> <span className="hidden sm:inline">Book</span>
          </a>
        </div>
      </div>
    </article>
  );
}
