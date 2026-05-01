"use client";

import { Phone } from "./icons";
import { SITE } from "@/lib/site";

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div className="mx-3 mb-3 rounded-2xl bg-navy-900 text-white shadow-[0_20px_50px_-10px_rgba(0,0,0,.5)] border border-white/10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px shine-line" aria-hidden />
        <a
          href={`tel:${SITE.phoneTel}`}
          className="flex items-center justify-between gap-3 px-4 py-3"
        >
          <span className="flex items-center gap-3">
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-yellow text-navy-900">
              <Phone size={18} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] uppercase tracking-widest text-white/60">
                24/7 dispatch · Newport
              </span>
              <span className="text-base font-semibold">{SITE.phone}</span>
            </span>
          </span>
          <span className="text-yellow text-sm font-semibold">Call now →</span>
        </a>
      </div>
    </div>
  );
}
