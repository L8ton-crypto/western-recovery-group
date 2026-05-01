import { Reveal } from "../Reveal";
import { Check } from "../icons";

const FLEET = [
  {
    title: "Heavy recovery rotators",
    spec: "Scania 6x4 · 25T",
    use: "Commercial vehicles, large vans, motorhomes, accident lift.",
    badges: ["Up to 25T", "PAS 43", "Light bar"],
  },
  {
    title: "Tilt & slide flatbeds",
    spec: "26T DAF · 7T MAN",
    use: "Damaged vehicles, EVs, classics, prestige cars.",
    badges: ["EV-safe", "Enclosed strap", "Class A"],
  },
  {
    title: "Roadside response vans",
    spec: "Ford Transit Custom",
    use: "Battery, fuel, tyres, lockouts, minor mechanical.",
    badges: ["Onboard tools", "Diagnostic", "Insurance kit"],
  },
];

export function Fleet() {
  return (
    <section id="fleet" className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <p className="eyebrow text-navy-900/60 mb-4">
              <span className="h-px w-8 bg-yellow" /> The fleet
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 tracking-tight leading-[1.05]">
              The right truck. Every time.
            </h2>
          </div>
          <p className="md:max-w-md text-navy-900/70 text-lg leading-relaxed">
            12 vehicles, three configurations — so the closest correctly-sized
            crew is dispatched to your job. Not the only one available.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {FLEET.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <article className="group relative overflow-hidden rounded-3xl bg-navy-900 text-white p-7 md:p-8 grain min-h-[340px] flex flex-col justify-end">
                <div
                  className="absolute -top-32 -right-32 h-64 w-64 rounded-full opacity-50 blur-3xl"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,193,7,.4), transparent 70%)",
                  }}
                  aria-hidden
                />
                {/* Stylised truck silhouette */}
                <FleetSilhouette index={i} />
                <div className="relative">
                  <div className="text-xs uppercase tracking-widest text-yellow/90">
                    {f.spec}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-white/70 text-sm leading-relaxed">
                    {f.use}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {f.badges.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs"
                      >
                        <Check size={12} strokeWidth={3} className="text-yellow" />
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FleetSilhouette({ index }: { index: number }) {
  // Stylised truck silhouettes, rendered as SVG for crisp display
  return (
    <svg
      className="absolute right-0 top-6 h-40 w-[110%] opacity-90 pointer-events-none"
      viewBox="0 0 480 200"
      aria-hidden
    >
      <defs>
        <linearGradient id={`truckg-${index}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {index === 0 && (
        // Heavy recovery rotator
        <g fill={`url(#truckg-${index})`} stroke="rgba(255,255,255,.35)" strokeWidth="1.2">
          <rect x="80" y="60" width="200" height="80" rx="6" />
          <rect x="280" y="40" width="120" height="100" rx="6" />
          <path d="M280 40 L390 40 L420 70 L420 140 L280 140 Z" />
          <path d="M150 60 L150 30 L260 30 L260 60" />
          <path d="M280 60 L380 30 L420 50" stroke="#FFC107" strokeWidth="2" fill="none" />
          <circle cx="120" cy="155" r="18" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
          <circle cx="170" cy="155" r="18" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
          <circle cx="370" cy="155" r="18" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
          <rect x="100" y="20" width="60" height="6" fill="#FFC107" />
        </g>
      )}
      {index === 1 && (
        // Tilt-slide flatbed
        <g fill={`url(#truckg-${index})`} stroke="rgba(255,255,255,.35)" strokeWidth="1.2">
          <path d="M60 130 L380 130 L380 90 L70 90 Z" />
          <rect x="380" y="50" width="80" height="80" rx="4" />
          <path d="M380 50 L420 50 L460 80 L460 130 L380 130 Z" />
          <rect x="60" y="90" width="320" height="6" fill="#FFC107" />
          <circle cx="110" cy="150" r="18" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
          <circle cx="280" cy="150" r="18" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
          <circle cx="420" cy="150" r="18" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
        </g>
      )}
      {index === 2 && (
        // Response van
        <g fill={`url(#truckg-${index})`} stroke="rgba(255,255,255,.35)" strokeWidth="1.2">
          <path d="M120 130 L380 130 L380 70 L260 70 L240 50 L120 50 Z" />
          <rect x="160" y="60" width="60" height="20" fill="#0A1A33" stroke="rgba(255,255,255,.3)" />
          <rect x="240" y="60" width="60" height="20" fill="#0A1A33" stroke="rgba(255,255,255,.3)" />
          <rect x="120" y="120" width="260" height="6" fill="#FFC107" />
          <circle cx="160" cy="145" r="16" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
          <circle cx="340" cy="145" r="16" fill="#0A1A33" stroke="#FFFFFF" strokeOpacity=".4" />
          <rect x="120" y="36" width="160" height="6" rx="2" fill="#FFC107" opacity=".7" />
        </g>
      )}
    </svg>
  );
}
