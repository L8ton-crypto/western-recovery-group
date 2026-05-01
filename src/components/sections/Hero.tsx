"use client";

import Link from "next/link";
import { ArrowRight, Phone, Star, MapPin, Clock } from "../icons";
import { StatusChip } from "../StatusChip";
import { SITE } from "@/lib/site";

export function Hero() {
  const headlinePart1 = "Reliable Recovery.";
  const headlinePart2 = "Professional Response.";

  const buildWords = (text: string, base: number) => {
    let charIndex = 0;
    const words = text.split(" ");
    return words.map((word, w) => (
      <span key={`${text}-${w}`} className="inline-block whitespace-nowrap">
        {word.split("").map((ch) => {
          const delay = base + charIndex * 28;
          charIndex += 1;
          return (
            <span
              key={`${text}-${w}-${charIndex}`}
              style={{ animationDelay: `${delay}ms` }}
            >
              {ch}
            </span>
          );
        })}
        {w < words.length - 1 ? " " : ""}
      </span>
    ));
  };

  return (
    <section className="relative overflow-hidden bg-navy-900 text-white grain">
      <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
      <div
        className="absolute -top-40 -right-40 h-[640px] w-[640px] rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,193,7,0.55), transparent 60%)",
        }}
        aria-hidden
      />
      <div
        className="absolute -bottom-60 -left-40 h-[640px] w-[640px] rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(30,51,88,0.9), transparent 60%)",
        }}
        aria-hidden
      />
      <div className="absolute inset-x-0 top-0 h-px shine-line" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 md:pt-20 md:pb-32 lg:pt-24 lg:pb-40">
        <div className="lg:hidden mb-6">
          <StatusChip variant="dark" />
        </div>

        <p className="eyebrow text-yellow/90 mb-5">
          <span className="h-px w-8 bg-yellow/60" /> 24/7 Emergency Dispatch ·{" "}
          {SITE.baseLocation}
        </p>

        <h1 className="font-display text-[36px] sm:text-[56px] lg:text-[88px] leading-[1.02] tracking-tight font-bold max-w-5xl">
          <span className="kinetic block">{buildWords(headlinePart1, 80)}</span>
          <span className="kinetic block text-yellow">
            {buildWords(headlinePart2, 80 + headlinePart1.length * 28 + 120)}
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg md:text-xl text-white/75 leading-relaxed">
          Fast, fully-equipped breakdown and accident recovery across Newport,
          Cardiff and the M4 corridor — typically on scene in under{" "}
          <span className="text-white font-semibold">45 minutes</span>.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="btn-yellow text-base"
            aria-label={`Call ${SITE.phone}`}
          >
            <Phone size={18} />
            Call now · {SITE.phone}
          </a>
          <Link href="#quote" className="btn-ghost-light text-base">
            Request recovery
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl">
          {[
            { icon: <Clock size={18} />, label: "Avg. response", value: "<45 min" },
            { icon: <MapPin size={18} />, label: "Coverage", value: "South Wales" },
            { icon: <Star size={18} />, label: "Reviews", value: "4.9 / 5" },
            { icon: <Phone size={18} />, label: "Dispatch", value: "24 / 7" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/[.04] backdrop-blur px-5 py-4"
            >
              <div className="flex items-center gap-2 text-yellow/90 text-xs uppercase tracking-widest">
                {s.icon}
                {s.label}
              </div>
              <div className="mt-1.5 text-2xl font-display font-semibold">
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-navy-950/40 py-5 overflow-hidden">
        <div className="flex items-center gap-3 px-6 max-w-7xl mx-auto mb-3">
          <span className="text-[10px] uppercase tracking-[.25em] text-white/50">
            Trusted by insurers, police forces, fleets and South Wales drivers
          </span>
        </div>
        <div className="flex gap-12 overflow-hidden whitespace-nowrap">
          <div className="marquee-track flex gap-12 shrink-0 text-white/35 font-display text-xl tracking-wide">
            {[
              "POLICE FRAMEWORK",
              "NATIONAL HIGHWAYS",
              "LV=",
              "ADMIRAL",
              "AVIVA",
              "DIRECT LINE",
              "AVRO NETWORK",
              "PAS 43",
              "DVSA APPROVED",
              "POLICE FRAMEWORK",
              "NATIONAL HIGHWAYS",
              "LV=",
              "ADMIRAL",
              "AVIVA",
              "DIRECT LINE",
              "AVRO NETWORK",
              "PAS 43",
              "DVSA APPROVED",
            ].map((p, i) => (
              <span key={i} className="inline-flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-yellow/60" />
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
