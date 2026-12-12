"use client";

import { useState } from "react";
import { Minus, Phone, Plus } from "lucide-react";
import type { TourPackage } from "@/data/packages";
import { site } from "@/data/site";
import { buildBookingMessage, waLink, type BookingForm } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

const field =
  "mt-1.5 w-full rounded-xl border-0 bg-ivory px-4 py-3 text-[15px] text-ink ring-1 ring-ink/10 placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-gold";

export default function BookingPanel({ pkg }: { pkg: TourPackage }) {
  const [f, setF] = useState<BookingForm>({ name: "", date: "", travellers: 40, pickup: "", notes: "" });
  const [touched, setTouched] = useState(false);
  const set = <K extends keyof BookingForm>(k: K, v: BookingForm[K]) => setF((p) => ({ ...p, [k]: v }));
  const today = new Date().toISOString().slice(0, 10);
  const nameMissing = touched && !f.name.trim();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!f.name.trim()) return;
    window.open(waLink(buildBookingMessage(pkg, f)), "_blank", "noopener");
  }

  return (
    <div id="booking" className="overflow-hidden rounded-[24px] bg-white shadow-[0_30px_80px_-40px_rgba(14,38,34,.55)] ring-1 ring-ink/[0.07]">
      <div className="bg-forest px-6 py-6 text-ivory sm:px-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-light">Book this trip</p>
        <p className="mt-2 font-display text-2xl leading-tight">{pkg.name}</p>
        <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4 text-sm">
          <span className="text-ivory/70">{pkg.duration} · {pkg.route.join(" → ")}</span>
          <span className="font-semibold text-gold-light">Group rate on request</span>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-4 px-6 py-6 sm:px-7" noValidate>
        <label className="block text-[13px] font-semibold text-ink/80">
          Your name
          <input
            className={`${field} ${nameMissing ? "ring-2 ring-red-400" : ""}`}
            value={f.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Name or group leader"
            autoComplete="name"
            required
          />
          {nameMissing && <span className="mt-1 block text-xs font-medium text-red-500">Please add a name so Roni knows who to reply to.</span>}
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-[13px] font-semibold text-ink/80">
            Travel date
            <input type="date" min={today} className={field} value={f.date} onChange={(e) => set("date", e.target.value)} />
          </label>
          <div className="text-[13px] font-semibold text-ink/80">
            <span id="travellers-label">Travellers</span>
            <div className="mt-1.5 flex items-center justify-between rounded-xl bg-ivory px-1.5 py-1.5 ring-1 ring-ink/10" role="group" aria-labelledby="travellers-label">
              <button type="button" aria-label="Fewer travellers" onClick={() => set("travellers", Math.max(1, f.travellers - 5))} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-ink/5">
                <Minus className="h-4 w-4" />
              </button>
              <input
                inputMode="numeric"
                aria-label="Number of travellers"
                className="w-12 bg-transparent text-center text-[15px] font-bold text-ink focus:outline-none"
                value={f.travellers}
                onChange={(e) => set("travellers", Math.max(1, Math.min(999, Number(e.target.value.replace(/\D/g, "")) || 1)))}
              />
              <button type="button" aria-label="More travellers" onClick={() => set("travellers", Math.min(999, f.travellers + 5))} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-ink/5">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <label className="block text-[13px] font-semibold text-ink/80">
          Pickup point / institution
          <input className={field} value={f.pickup} onChange={(e) => set("pickup", e.target.value)} placeholder={pkg.kind === "day" ? "e.g. Adoor" : "e.g. your college, town"} />
        </label>

        <label className="block text-[13px] font-semibold text-ink/80">
          Anything else? <span className="font-normal text-ink/45">(optional)</span>
          <textarea rows={2} className={`${field} resize-none`} value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Veg count, faculty count, special requests" />
        </label>

        <button type="submit" className="btn-wa w-full !py-4 !text-[15px]">
          <WhatsAppIcon className="h-5 w-5" /> Send booking on WhatsApp
        </button>
        <p className="text-center text-xs leading-relaxed text-muted">
          Opens WhatsApp with your details filled in. Nothing is charged until you confirm with Roni.
        </p>
        <a href={site.phoneHref} className="flex items-center justify-center gap-2 border-t border-ink/[0.07] pt-4 text-sm font-semibold text-forest-600 hover:text-forest">
          <Phone className="h-4 w-4" /> Prefer to talk? {site.phoneDisplay}
        </a>
      </form>
    </div>
  );
}
