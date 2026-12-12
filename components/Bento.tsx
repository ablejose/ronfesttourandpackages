import Image from "next/image";
import clsx from "clsx";
import type { Spot } from "@/data/packages";

/**
 * Layouts that tile with no empty cells, picked by item count.
 * Mobile is a 2-col grid, desktop a 4-col grid; each class string spans cells for one item.
 */
const layouts: Record<number, string[]> = {
  4: [
    "col-span-2 row-span-2",
    "col-span-1 lg:col-span-2",
    "col-span-1",
    "col-span-2 lg:col-span-1",
  ],
  7: [
    "col-span-2 row-span-2",
    "col-span-1",
    "col-span-1",
    "col-span-1",
    "col-span-1",
    "col-span-1 lg:col-span-2",
    "col-span-1 lg:col-span-2",
  ],
};

export default function Bento({ spots, tag }: { spots: Spot[]; tag?: string }) {
  const layout = layouts[spots.length] ?? spots.map(() => "col-span-1");
  return (
    <div className="grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:auto-rows-[240px] lg:grid-cols-4 lg:gap-4">
      {spots.map((s, i) => (
        <figure
          key={s.name}
          data-reveal
          style={{ ["--d" as string]: `${i * 70}ms` }}
          className={clsx("group relative overflow-hidden rounded-2xl bg-forest-700", layout[i])}
        >
          <Image
            src={s.image}
            alt={`${s.name}, ${s.place}`}
            fill
            sizes={i === 0 ? "(min-width:1024px) 620px, 100vw" : "(min-width:1024px) 320px, 50vw"}
            className="object-cover transition duration-[1400ms] group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/20 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              {s.place}
              {tag ? ` · ${tag}` : ""}
            </p>
            <p className={clsx("mt-1 font-display text-ivory", i === 0 ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl")}>
              {s.name}
            </p>
            <p
              className={clsx(
                "mt-2 max-w-md text-[13px] leading-snug text-ivory/80",
                i === 0 ? "block" : "hidden transition duration-500 sm:block sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-24 sm:group-hover:opacity-100",
              )}
            >
              {s.fact}
            </p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
