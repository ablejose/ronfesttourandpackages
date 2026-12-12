import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How do I book a package?",
    a: "Tap “Book on WhatsApp” on any package, or fill the short form on its page. Your group size, date and pickup point go straight to Roni on WhatsApp, and you get availability and the group rate in reply.",
  },
  {
    q: "Where do the trips start?",
    a: "The Kuttanad day trip leaves Adoor at 4:00 AM and is back by 8:00 PM. The multi-day tours start from your college or institution. For other pickup points, just ask on WhatsApp.",
  },
  {
    q: "Are these trips for colleges and schools?",
    a: "Yes. The Wayanad & Ooty tour includes separate rooms for faculty, and the Mysore & Coorg tour runs on a 49-seater air bus with push-back seats, a charging port at every seat and a drinking-water cooler.",
  },
  {
    q: "What is included in the price?",
    a: "Each package page lists its full inclusions: sightseeing, food, transport, tolls, permits and more. Activities outside the itinerary, personal expenses and shopping are not included.",
  },
  {
    q: "What food is served?",
    a: "Kerala breakfasts like appam, puttu and dosa, biriyani or Kerala meals at lunch, and porotta, ghee rice, alfaham and kebab at dinner. Every package page shows its exact menu.",
  },
  {
    q: "Can you plan a trip that is not listed here?",
    a: "Message Roni on WhatsApp with where you want to go, your dates and the size of your group.",
  },
];

export default function Faq() {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {faqs.map((f, i) => (
        <details key={f.q} className="group py-1" data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-xl text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full ring-1 ring-ink/15 transition group-open:rotate-45 group-open:bg-gold group-open:ring-gold">
              <Plus className="h-4 w-4" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
