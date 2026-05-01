"use client";

import { useState } from "react";
import clsx from "clsx";
import { Plus, Minus } from "../icons";
import { FAQ } from "@/lib/site";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="eyebrow text-navy-900/60 mb-4">
            <span className="h-px w-8 bg-yellow" /> Common questions
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 tracking-tight leading-[1.05]">
            Straight answers, no sales pitch.
          </h2>
        </div>

        <ul className="rounded-3xl border border-navy-800/10 bg-white overflow-hidden divide-y divide-navy-800/8">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  type="button"
                  className="w-full text-left flex items-center justify-between gap-6 px-6 md:px-8 py-5 md:py-6 group"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg md:text-xl font-semibold text-navy-900 leading-snug">
                    {item.q}
                  </span>
                  <span
                    className={clsx(
                      "shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full border transition",
                      isOpen
                        ? "bg-navy-900 border-navy-900 text-yellow"
                        : "bg-white border-navy-800/15 text-navy-900 group-hover:border-navy-800/40"
                    )}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <div
                  className={clsx(
                    "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.2,.8,.2,1)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 md:px-8 pb-6 md:pb-7 text-navy-900/75 leading-relaxed max-w-3xl">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
