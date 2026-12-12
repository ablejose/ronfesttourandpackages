"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import type { TourPackage } from "@/data/packages";
import { WhatsAppIcon } from "./icons";

/** Fixed bottom bar on phones: shows after the hero, hides while the booking form itself is on screen. */
export default function MobileBookBar({ pkg }: { pkg: TourPackage }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById("booking");
    let formVisible = false;
    const io = new IntersectionObserver(([e]) => {
      formVisible = e.isIntersecting;
      update();
    });
    if (form) io.observe(form);
    const update = () => setShow(window.scrollY > window.innerHeight * 0.6 && !formVisible);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-ivory/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-500 lg:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[17px] leading-tight text-ink">{pkg.name}</p>
          <p className="text-xs text-muted">{pkg.duration} · Group rate on request</p>
        </div>
        <a href="#booking" className="btn-wa shrink-0 !px-5 !py-3">
          <WhatsAppIcon className="h-5 w-5" /> Book
        </a>
      </div>
    </div>
  );
}
