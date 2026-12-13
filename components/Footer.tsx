import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import { allPackages } from "@/data/packages";
import { InstagramIcon, Logo, WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

const packages = allPackages.slice(0, 8);

export default function Footer() {
  return (
    <footer className="relative bg-forest-900 text-ivory/80">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm font-display text-2xl italic leading-snug text-ivory">
            {site.tagline}. <span className="text-gold-light">{site.motto}</span>
          </p>
          <div className="mt-7 flex gap-3">
            <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-wa hover:ring-wa">
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-gold hover:text-forest-900 hover:ring-gold">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={site.phoneHref} aria-label="Call" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-white/15 transition hover:bg-gold hover:text-forest-900 hover:ring-gold">
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Packages</p>
          <ul className="mt-5 space-y-3">
            {packages.map((p) => (
              <li key={p.slug}>
                <Link href={`/packages/${p.slug}/`} className="group flex items-baseline justify-between gap-4 text-[15px] hover:text-ivory">
                  <span>{p.name}</span>
                  <span className="text-xs text-ivory/45 group-hover:text-gold-light">{p.duration}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#packages" className="text-[15px] font-semibold text-gold-light hover:text-gold">
                All {allPackages.length} packages →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Contact</p>
          <ul className="mt-5 space-y-4 text-[15px]">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 hover:text-ivory">
                <Phone className="h-4 w-4 text-gold" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.address.maps} target="_blank" rel="noopener" className="flex items-start gap-3 hover:text-ivory">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-gold" /> {site.hours}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <Link href="/credits/" className="hover:text-ivory">
            Photo credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
