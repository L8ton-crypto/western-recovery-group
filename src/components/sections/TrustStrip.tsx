import { Clock, Shield, Truck, Star } from "../icons";
import { Reveal } from "../Reveal";
import { TRUST_SIGNALS } from "@/lib/site";

const ICONS = [
  <Clock key="clock" size={26} />,
  <Shield key="shield" size={26} />,
  <Truck key="truck" size={26} />,
  <Star key="star" size={26} />,
];

export function TrustStrip() {
  return (
    <section className="relative bg-paper py-12 md:py-16 border-b border-navy-800/8">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-navy-800/8 border border-navy-800/8">
            {TRUST_SIGNALS.map((s, i) => (
              <div
                key={s.label}
                className="bg-paper px-6 py-7 flex flex-col gap-2"
              >
                <div className="text-yellow-deep">{ICONS[i]}</div>
                <div className="text-3xl md:text-4xl font-display font-bold text-navy-900 tracking-tight">
                  {s.value}
                </div>
                <div className="text-sm font-semibold text-navy-900">{s.label}</div>
                <div className="text-xs text-navy-900/60">{s.sub}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
