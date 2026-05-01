import { Star } from "../icons";
import { Reveal } from "../Reveal";
import { TESTIMONIALS } from "@/lib/site";

export function Testimonials() {
  return (
    <section className="relative bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl mb-12 md:mb-16">
          <p className="eyebrow text-navy-900/60 mb-4">
            <span className="h-px w-8 bg-yellow" /> What people say
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 tracking-tight leading-[1.05]">
            South Wales drivers, fleet managers and police trust us.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="relative h-full rounded-3xl bg-white border border-navy-800/10 p-7 md:p-8 shadow-[0_1px_0_rgba(10,26,51,.04),0_24px_60px_-30px_rgba(10,26,51,.25)]">
                <div className="flex items-center gap-1 text-yellow mb-5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={16} />
                  ))}
                </div>
                <blockquote className="font-display text-xl md:text-[22px] leading-snug text-navy-900">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-navy-900">{t.name}</div>
                    <div className="text-sm text-navy-900/60">{t.where}</div>
                  </div>
                  <div className="text-xs uppercase tracking-widest text-navy-900/40">
                    Verified
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
