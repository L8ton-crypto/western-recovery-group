import Link from "next/link";
import { ArrowUpRight, Wrench, Shield, Bolt, Truck, Check } from "../icons";
import { Reveal } from "../Reveal";
import { SERVICES } from "@/lib/site";

const ICON_FOR: Record<string, React.ReactNode> = {
  wrench: <Wrench size={22} />,
  shield: <Shield size={22} />,
  bolt: <Bolt size={22} />,
  truck: <Truck size={22} />,
};

export function Services() {
  return (
    <section id="services" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="eyebrow text-navy-900/60 mb-4">
              <span className="h-px w-8 bg-yellow" /> What we do
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 tracking-tight leading-[1.05]">
              One number. Every recovery scenario.
            </h2>
          </div>
          <p className="md:max-w-md text-navy-900/70 text-lg leading-relaxed">
            From a flat battery on the school run to a multi-vehicle motorway
            incident, the same trained crews and the same dispatch line handle
            it all — with the right truck for the job.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={i * 80}>
              <Link
                href={`/services/${s.slug}`}
                className="group relative block overflow-hidden rounded-3xl border border-navy-800/10 bg-white p-7 md:p-8 transition hover:border-navy-800/25 hover:-translate-y-1 hover:shadow-[0_24px_60px_-20px_rgba(10,26,51,.25)]"
              >
                <div
                  className="absolute right-0 top-0 h-32 w-32 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-3xl"
                  style={{
                    background: "radial-gradient(circle, rgba(255,193,7,.55), transparent 70%)",
                  }}
                  aria-hidden
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-yellow ring-1 ring-navy-800/15">
                    {ICON_FOR[s.icon]}
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy-800/15 text-navy-900 transition group-hover:bg-yellow group-hover:border-yellow">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <h3 className="relative mt-7 font-display text-2xl md:text-[26px] font-bold text-navy-900 tracking-tight">
                  {s.title}
                </h3>
                <p className="relative mt-2 text-navy-900/70 leading-relaxed">
                  {s.short}
                </p>
                <ul className="relative mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-navy-900/80">
                  {s.points.slice(0, 4).map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-yellow text-navy-900">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
