import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  Compass,
  GraduationCap,
  Map,
  MessageCircle,
  ShieldCheck,
  UtensilsCrossed,
  Coffee,
  Fuel,
} from "lucide-react";
import Hero from "@/components/Hero";
import PackageCard from "@/components/PackageCard";
import CompareTable from "@/components/CompareTable";
import DestinationTabs from "@/components/DestinationTabs";
import Faq from "@/components/Faq";
import { WhatsAppIcon } from "@/components/icons";
import { packages } from "@/data/packages";
import { site } from "@/data/site";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

const trust = [
  { icon: UtensilsCrossed, label: "Unlimited food" },
  { icon: Compass, label: "Guide on every tour" },
  { icon: ShieldCheck, label: "Tolls, permits & bata included" },
  { icon: Bus, label: "49-seater air bus" },
  { icon: GraduationCap, label: "Built for institutions" },
];

const reasons = [
  {
    icon: UtensilsCrossed,
    title: "Food that keeps coming",
    text: "Kerala breakfasts, biriyani lunches and alfaham nights. Unlimited on the Wayanad & Ooty tour, with drinking water all day.",
  },
  {
    icon: ShieldCheck,
    title: "One price, everything in",
    text: "Bus, tax, toll, permit, parking, driver bata and entry tickets are part of the package. No collections on the road.",
  },
  {
    icon: Bus,
    title: "Coaches made for long nights",
    text: "49-seater air bus with push-back seats, a charging port at every seat and a drinking-water cooler on board.",
  },
  {
    icon: Compass,
    title: "A guide who knows the way",
    text: "An experienced tour guide travels with every group, so the day runs on time and nobody gets left behind.",
  },
  {
    icon: GraduationCap,
    title: "Ready for college tours",
    text: "Pickup from your campus and separate rooms for faculty, so teachers can relax as much as the students.",
  },
  {
    icon: Fuel,
    title: "Stops when you need them",
    text: "Planned breaks at petrol bunks and restaurants with clean washrooms, every few hours on the road.",
  },
];

const steps = [
  { icon: Map, title: "Pick your trip", text: "Compare routes, days, stays and menus, then open the package that fits your group." },
  { icon: MessageCircle, title: "Send it on WhatsApp", text: "One tap sends your group size, travel date and pickup point straight to Roni." },
  { icon: Coffee, title: "Confirm & travel", text: "Get availability and the group rate, confirm, and turn up. We handle the rest." },
];

const menu = [
  { meal: "Breakfast", items: ["Appam & curry", "Puttu & kadala", "Idly", "Dosa", "Poori", "Egg curry"] },
  { meal: "Lunch", items: ["Chicken biriyani", "Kerala meals", "Fish curry"] },
  { meal: "Dinner", items: ["Porotta", "Chappathi", "Ghee rice", "Alfaham", "Kebab", "Ice cream"] },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section className="border-b border-ink/[0.07] bg-sand/60">
        <div className="shell no-scrollbar flex gap-8 overflow-x-auto py-5 lg:justify-between">
          {trust.map(({ icon: Icon, label }) => (
            <p key={label} className="flex shrink-0 items-center gap-2.5 text-[13px] font-semibold text-ink/80">
              <Icon className="h-[18px] w-[18px] text-gold-dark" /> {label}
            </p>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-20 sm:py-28">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div data-reveal>
              <p className="eyebrow">Signature packages</p>
              <h2 className="h-section mt-5">
                Choose your journey. <span className="italic text-forest-600">We plan every hour of it.</span>
              </h2>
            </div>
            <p data-reveal className="max-w-lg text-[15px] leading-relaxed text-muted lg:justify-self-end">
              From a single day on the Kuttanad backwaters to four days across the Western Ghats. Every package includes
              transport, food and sightseeing. Open one for the hour-by-hour plan and full menu.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {packages.map((p, i) => (
              <PackageCard key={p.slug} pkg={p} index={i} />
            ))}
          </div>

          <div className="mt-20">
            <div className="mb-6 flex items-end justify-between gap-4" data-reveal>
              <h3 className="font-display text-2xl text-ink sm:text-3xl">Compare at a glance</h3>
              <p className="text-sm text-muted sm:hidden">Swipe →</p>
            </div>
            <CompareTable />
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="relative bg-forest-800 py-20 text-ivory sm:py-28">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div data-reveal>
              <p className="eyebrow !text-gold-light">Where we go</p>
              <h2 className="h-section mt-5 !text-ivory">Every stop, exactly as you will see it.</h2>
            </div>
            <p data-reveal className="max-w-lg text-[15px] leading-relaxed text-ivory/70 lg:justify-self-end">
              Caves carved before history, a palace lit by thousands of bulbs, rice fields below sea level. Pick a route to
              see the places on it.
            </p>
          </div>
          <DestinationTabs />
        </div>
      </section>

      {/* Why Roni */}
      <section id="why" className="py-20 sm:py-28">
        <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div data-reveal className="relative min-h-[420px] overflow-hidden rounded-[26px] lg:min-h-0">
            <Image src="/images/tea-estate.webp" alt="Tea estates in the Nilgiris" fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
              <p className="font-display text-3xl italic leading-tight text-ivory sm:text-4xl">“Travel with Roni.”</p>
              <p className="mt-3 max-w-xs text-sm text-ivory/75">
                A promise that the bus is on time, the food is hot and every person in the group gets home happy.
              </p>
            </div>
          </div>

          <div>
            <div data-reveal>
              <p className="eyebrow">Why travel with Roni</p>
              <h2 className="h-section mt-5">The details are what make a trip.</h2>
            </div>
            <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] bg-ink/[0.08] ring-1 ring-ink/[0.08] sm:grid-cols-2">
              {reasons.map(({ icon: Icon, title, text }, i) => (
                <div key={title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="bg-ivory p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-gold">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-ink">{title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Food band */}
      <section className="grain relative overflow-hidden bg-forest-900 py-20 text-ivory sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div data-reveal>
            <p className="eyebrow !text-gold-light">On the menu</p>
            <h2 className="h-section mt-5 !text-ivory">
              Unlimited food. <span className="italic text-gold-light">Kerala flavours</span> on the road.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ivory/70">
              A taste of what is served across our tours. Each package page lists its own full menu, meal by meal.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[22px] bg-white/10 sm:grid-cols-3">
            {menu.map((m, i) => (
              <div key={m.meal} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }} className="bg-forest-900 p-7">
                <p className="font-display text-2xl text-gold-light">{m.meal}</p>
                <ul className="mt-5 space-y-2.5 text-[15px] text-ivory/85">
                  {m.items.map((it) => (
                    <li key={it} className="flex items-center gap-3">
                      <span className="h-1 w-1 rounded-full bg-gold" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to book */}
      <section id="book" className="bg-sand/50 py-20 sm:py-28">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="eyebrow justify-center">How to book</p>
            <h2 className="h-section mt-5">Booked in three messages, not three meetings.</h2>
          </div>
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ ["--d" as string]: `${i * 110}ms` }} className="relative rounded-[22px] bg-ivory p-8 ring-1 ring-ink/[0.06]">
                <span className="font-display text-6xl leading-none text-gold/35">0{i + 1}</span>
                <span className="absolute right-8 top-8 grid h-11 w-11 place-items-center rounded-full bg-forest text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-2xl text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap justify-center gap-3" data-reveal>
            <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" className="btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> Start on WhatsApp
            </a>
            <a href={site.phoneHref} className="btn-line">
              Or call {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal>
            <p className="eyebrow">Good to know</p>
            <h2 className="h-section mt-5">Questions groups ask before they book.</h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Anything else? Roni answers on WhatsApp, any time of day.
            </p>
          </div>
          <Faq />
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative isolate overflow-hidden">
        <Image src="/images/sunset.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900/95 via-forest-900/75 to-forest-900/30" />
        <div className="shell py-24 text-ivory sm:py-32">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow !text-gold-light">{site.motto}</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:text-6xl">
              Your group&apos;s next story starts with one message.
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" className="btn-wa">
                <WhatsAppIcon className="h-5 w-5" /> Book on WhatsApp
              </a>
              <Link href="#packages" className="btn-ghost">
                View packages <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
