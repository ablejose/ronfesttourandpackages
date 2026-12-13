import { Check, Clock, FileText, MapPin, MessageCircle, ShieldCheck, X } from "lucide-react";
import { site } from "@/data/site";
import { WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

/** "Others vs us": every RONFEST claim here comes from a published package inclusion or the business listing. */
const rows = [
  {
    topic: "The price",
    others: "A low base price, then tolls, parking and permits collected on the road",
    us: "One quote that already covers bus, tax, tolls, parking, permits and driver bata",
  },
  {
    topic: "The plan",
    others: "“Sightseeing included” with no real schedule",
    us: "Day-by-day itinerary, stops and full menu published before you book",
  },
  {
    topic: "Food",
    others: "Fixed plates, or meals left to you",
    us: "Kerala breakfasts to alfaham dinners planned for every day. Unlimited on our signature tours",
  },
  {
    topic: "On the road",
    others: "Just a driver, and stops when it suits the bus",
    us: "A tour guide with the group, and planned washroom stops at petrol bunks and restaurants",
  },
  {
    topic: "The bus",
    others: "Whatever coach is free that day",
    us: "49-seater air bus with push-back seats, a charging port at every seat and a water cooler",
  },
  {
    topic: "College groups",
    others: "The same package as everyone else",
    us: "Pickup from your campus and separate rooms for faculty",
  },
  {
    topic: "Booking",
    others: "Forms, calls and waiting for a callback",
    us: "One WhatsApp chat with Roni. Open every day, 24 hours",
  },
];

const proof = [
  { icon: MapPin, title: "A real office", text: "Mundappally, Adoor", href: site.address.maps },
  { icon: Clock, title: "Always reachable", text: site.hours },
  { icon: FileText, title: "Nothing hidden", text: "Inclusions & exclusions listed on every package" },
  { icon: ShieldCheck, title: "No advance to enquire", text: "Nothing is charged until you confirm" },
];

export default function TrustCompare() {
  return (
    <div>
      <div data-reveal className="overflow-hidden rounded-[26px] ring-1 ring-ink/[0.08]">
        {/* Column heads */}
        <div className="grid grid-cols-2 lg:grid-cols-[200px_1fr_1fr]">
          <div className="hidden bg-sand/70 lg:block" />
          <div className="bg-sand/70 px-5 py-5 sm:px-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">What you often get</p>
            <p className="mt-1 font-display text-xl text-ink/60 sm:text-2xl">A typical tour operator</p>
          </div>
          <div className="relative bg-forest px-5 py-5 text-ivory sm:px-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">What you get</p>
            <p className="mt-1 font-display text-xl sm:text-2xl">Travelling with RONFEST</p>
          </div>
        </div>

        {rows.map((r, i) => (
          <div key={r.topic} className="grid grid-cols-2 border-t border-ink/[0.07] lg:grid-cols-[200px_1fr_1fr]">
            <p className="col-span-2 bg-white px-5 pt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dark sm:px-7 lg:col-span-1 lg:py-6">
              {r.topic}
            </p>
            <p className={`flex gap-3 px-5 py-4 text-[14px] leading-snug text-ink/55 sm:px-7 lg:py-6 ${i % 2 ? "bg-white" : "bg-white"}`}>
              <X className="mt-0.5 h-4 w-4 shrink-0 text-ink/30" /> {r.others}
            </p>
            <p className="flex gap-3 bg-forest/[0.04] px-5 py-4 text-[14px] font-semibold leading-snug text-ink sm:px-7 lg:py-6">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold text-forest-900">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {r.us}
            </p>
          </div>
        ))}

        <div className="grid border-t border-ink/[0.07] bg-forest text-ivory lg:grid-cols-[200px_1fr_1fr]">
          <div className="hidden lg:block" />
          <p className="flex items-center gap-3 px-5 py-5 text-sm text-ivory/75 sm:px-7">
            <MessageCircle className="h-4 w-4 shrink-0 text-gold" /> Ask Roni anything before you decide.
          </p>
          <div className="px-5 pb-5 sm:px-7 lg:py-4">
            <a href={waLink(quickEnquiry())} target="_blank" rel="noopener" className="btn-wa w-full sm:w-auto">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <ul className="mt-6 grid gap-px overflow-hidden rounded-[22px] bg-ink/[0.08] ring-1 ring-ink/[0.08] sm:grid-cols-2 lg:grid-cols-4">
        {proof.map(({ icon: Icon, title, text, href }, i) => {
          const body = (
            <>
              <Icon className="h-5 w-5 shrink-0 text-gold-dark" />
              <span>
                <span className="block text-[14px] font-bold text-ink">{title}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-muted">{text}</span>
              </span>
            </>
          );
          return (
            <li key={title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="bg-ivory">
              {href ? (
                <a href={href} target="_blank" rel="noopener" className="flex h-full gap-3 p-5 transition hover:bg-white">
                  {body}
                </a>
              ) : (
                <div className="flex h-full gap-3 p-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
