import Image from "next/image";
import { BedDouble, Bus, Camera, Flag, PartyPopper, UtensilsCrossed } from "lucide-react";
import clsx from "clsx";
import type { Day, StopKind } from "@/data/packages";

const icons: Record<StopKind, typeof Bus> = {
  travel: Bus,
  meal: UtensilsCrossed,
  sight: Camera,
  stay: BedDouble,
  fun: PartyPopper,
  arrive: Flag,
};

export default function Itinerary({ days }: { days: Day[] }) {
  return (
    <ol className="relative">
      {days.map((d, di) => (
        <li key={d.label} className="relative grid grid-cols-[48px_1fr] gap-x-5 pb-12 last:pb-0 sm:grid-cols-[64px_1fr] sm:gap-x-7" data-reveal>
          {di < days.length - 1 && (
            <span className="absolute bottom-0 left-[31px] top-14 hidden w-px sm:block bg-gradient-to-b from-gold/70 to-gold/10 sm:left-[31px]" aria-hidden />
          )}
          <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-center font-display text-[11px] leading-tight text-gold-light ring-4 ring-ivory sm:h-16 sm:w-16 sm:text-sm">
            {d.label.split(" ").map((w) => (
              <span key={w} className="block">
                {w}
              </span>
            ))}
          </span>

          <div className="min-w-0 self-center sm:self-start sm:pt-3">
            <h3 className="font-display text-2xl text-ink sm:text-[1.75rem]">{d.title}</h3>
            {d.place && <p className="mt-1 text-sm font-medium text-gold-dark">{d.place}</p>}
          </div>

          <div className="col-span-2 min-w-0 sm:col-span-1 sm:col-start-2">

            {d.image && (
              <div className="relative mt-5 aspect-[16/7] overflow-hidden rounded-2xl">
                <Image src={d.image} alt={d.title} fill sizes="(min-width:1024px) 680px, 100vw" className="object-cover" />
              </div>
            )}

            <ul className={clsx("mt-5 overflow-hidden rounded-2xl bg-white ring-1 ring-ink/[0.07]", "divide-y divide-ink/[0.06]")}>
              {d.stops.map((s, i) => {
                const Icon = icons[s.kind];
                const isSight = s.kind === "sight" || s.kind === "fun";
                return (
                  <li key={i} className="flex items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5">
                    {s.time && (
                      <span className="w-[62px] shrink-0 text-[12px] sm:w-[68px] font-bold tabular-nums tracking-wide text-forest-600">{s.time}</span>
                    )}
                    <span
                      className={clsx(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full",
                        isSight ? "bg-gold/15 text-gold-dark" : "bg-ink/[0.05] text-ink/55",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className={clsx("text-[15px] leading-snug", isSight ? "font-semibold text-ink" : "text-ink/75")}>{s.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
