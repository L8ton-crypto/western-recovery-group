import { Phone } from "../icons";
import { SITE } from "@/lib/site";

export function CTABand() {
  return (
    <section className="relative bg-yellow py-14 md:py-16 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(10,26,51,.5) 0 18px, transparent 18px 36px)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <p className="eyebrow text-navy-900/70 mb-2">
            <span className="h-px w-8 bg-navy-900/40" /> Stranded right now?
          </p>
          <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 tracking-tight leading-[1.05]">
            Don&apos;t wait. Call our 24/7 dispatch.
          </h3>
        </div>
        <a
          href={`tel:${SITE.phoneTel}`}
          className="inline-flex items-center gap-3 rounded-2xl bg-navy-900 px-6 py-5 text-white shadow-[0_12px_30px_-8px_rgba(10,26,51,.55)] hover:bg-navy-800 transition group"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-yellow text-navy-900 group-hover:scale-105 transition">
            <Phone size={20} />
          </span>
          <span>
            <span className="block text-xs uppercase tracking-widest text-white/60">
              24/7 dispatch
            </span>
            <span className="block font-display text-2xl md:text-3xl font-bold">
              {SITE.phone}
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
