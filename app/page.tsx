import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  GraduationCap,
  Map,
  MessageCircle,
  ShieldCheck,
  Coffee,
} from "lucide-react";
import Hero from "@/components/Hero";
import PackageExplorer from "@/components/PackageExplorer";
import TrustCompare from "@/components/TrustCompare";
import DestinationTabs from "@/components/DestinationTabs";
import Faq from "@/components/Faq";
import { WhatsAppIcon } from "@/components/icons";
import { allPackages } from "@/data/packages";
import { site } from "@/data/site";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

const trust = [
  { icon: Map, label: "Day-by-day plans, published upfront" },
  { icon: ShieldCheck, label: "Tolls, parking & permits included" },
  { icon: Compass, label: "Guide or coordinator on every trip" },
  { icon: MessageCircle, label: "Book on WhatsApp, 24 hours" },
  { icon: GraduationCap, label: "College, family & office groups" },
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
                {allPackages.length} journeys across India. <span className="italic text-forest-600">One trusted planner.</span>
              </h2>
            </div>
            <p data-reveal className="max-w-lg text-[15px] leading-relaxed text-muted lg:justify-self-end">
              Our signature group tours from Kerala, plus India&apos;s most-loved routes from Kashmir to the Andamans. Filter
              by region or trip length, open any package for the day-by-day plan, and book it on WhatsApp.
            </p>
          </div>

          <div className="mt-12">
            <PackageExplorer />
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

      {/* Why Roni: others vs us */}
      <section id="why" className="py-20 sm:py-28">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div data-reveal>
              <p className="eyebrow">Why groups choose Roni</p>
              <h2 className="h-section mt-5">
                Not just a bus and a hotel. <span className="italic text-forest-600">See the difference.</span>
              </h2>
            </div>
            <p data-reveal className="max-w-lg text-[15px] leading-relaxed text-muted lg:justify-self-end">
              Most trips go wrong in the small things: surprise charges, cold food, missed stops. Here is what changes when
              you travel with RONFEST.
            </p>
          </div>
          <TrustCompare />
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
