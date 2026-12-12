import { site } from "@/data/site";
import type { TourPackage } from "@/data/packages";

/** Any text → a wa.me deep link that opens a chat with RONFEST, message pre-filled. */
export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type BookingForm = {
  name: string;
  date: string; // yyyy-mm-dd from <input type="date">, may be empty
  travellers: number;
  pickup: string; // institution / pickup town
  notes: string;
};

/** Short enquiry used by "Book on WhatsApp" buttons that have no form behind them. */
export function quickEnquiry(pkg?: TourPackage) {
  if (!pkg) return `Hi Roni, I'd like to plan a trip with RONFEST Tour & Packages.`;
  return `Hi Roni, I'm interested in the ${pkg.name} (${pkg.duration}) package. Please share availability and the group rate.`;
}

const fmtDate = (iso: string) =>
  iso
    ? new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "";

/**
 * The booking message RONFEST receives on WhatsApp when someone sends the form
 * on a package page.
 */
export function buildBookingMessage(pkg: TourPackage, f: BookingForm): string {
  const lines = [
    `*Booking enquiry: ${pkg.name}*`,
    `${pkg.duration} · ${pkg.route.join(" → ")}`,
    ``,
    `Name: ${f.name.trim()}`,
    `Travellers: ${f.travellers}`,
    f.date ? `Preferred date: ${fmtDate(f.date)}` : `Preferred date: flexible`,
    f.pickup.trim() ? `Pickup / institution: ${f.pickup.trim()}` : "",
    f.notes.trim() ? `Notes: ${f.notes.trim()}` : "",
    ``,
    `Please confirm availability and the group rate.`,
  ];
  return lines.filter((l, i, a) => l !== "" || (a[i - 1] !== "" && i > 0)).join("\n");
}
