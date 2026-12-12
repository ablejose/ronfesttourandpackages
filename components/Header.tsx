"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import clsx from "clsx";
import { nav, site } from "@/data/site";
import { Logo, WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

export default function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/" || pathname.startsWith("/packages/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || !overHero || open;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "bg-forest-900/95 py-3 shadow-[0_8px_30px_-12px_rgba(0,0,0,.5)] backdrop-blur-md" : "bg-transparent py-5",
      )}
    >
      <div className="shell flex items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-[13px] font-medium tracking-wide text-ivory/80 transition hover:text-gold-light"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold text-ivory/90 transition hover:text-gold-light md:inline-flex"
          >
            <Phone className="h-4 w-4" /> {site.phoneDisplay}
          </a>
          <a
            href={waLink(quickEnquiry())}
            target="_blank"
            rel="noopener"
            className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" /> Book on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-ivory lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={clsx(
          "fixed inset-x-0 bottom-0 top-[68px] bg-forest-900 transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="shell flex h-full flex-col pt-8 pb-10" aria-label="Mobile">
          {nav.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-5 font-display text-3xl text-ivory"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {n.label}
            </Link>
          ))}
          <div className="mt-auto grid gap-3">
            <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" className="btn-wa w-full">
              <WhatsAppIcon className="h-5 w-5" /> Book on WhatsApp
            </a>
            <a href={site.phoneHref} className="btn-ghost w-full">
              <Phone className="h-4 w-4" /> Call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
