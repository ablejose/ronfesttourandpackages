"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./icons";
import { quickEnquiry, waLink } from "@/lib/whatsapp";

export default function WhatsAppFab() {
  const pathname = usePathname();
  // Package pages have their own booking card (desktop) and sticky booking bar (mobile).
  const onPackage = pathname.startsWith("/packages/");
  return (
    <a
      href={waLink(quickEnquiry())}
      target="_blank"
      rel="noopener"
      aria-label="Chat with RONFEST on WhatsApp"
      className={`group fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full bg-wa p-4 text-white shadow-[0_14px_40px_-10px_rgba(37,211,102,.9)] transition hover:scale-105 ${
        onPackage ? "hidden" : "inline-flex"
      }`}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-wa/40 [animation-duration:2.6s]" />
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
