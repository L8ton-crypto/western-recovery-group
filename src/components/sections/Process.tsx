import { Reveal } from "../Reveal";
import { PROCESS_STEPS } from "@/lib/site";

export function Process() {
  return (
    <section id="process" className="relative bg-navy-900 text-white py-24 md:py-32 overflow-hidden grain">
      <div
        className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,193,7,0.5), transparent 60%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="eyebrow text-yellow/90 mb-4">
            <span className="h-px w-8 bg-yellow/60" /> How it works
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            From breakdown to back on the road in four steps.
          </h2>
          <p className="mt-5 text-lg text-white/70 max-w-xl leading-relaxed">
            No call queues. No outsourced dispatch. No chancing it. A clear
            process, every time — designed by people who actually drive recovery
            trucks.
          </p>
        </div>

        <ol className="relative mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Connecting line */}
          <span
            className="hidden lg:block absolute top-[42px] left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-yellow/40 to-transparent"
            aria-hidden
          />
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 100}>
              <li className="relative rounded-3xl border border-white/10 bg-white/[.04] p-7 backdrop-blur">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-display font-bold text-yellow text-2xl tabular-nums">
                    {step.n}
                  </span>
                  <span className="h-px flex-1 bg-white/15" />
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-yellow text-navy-900 font-bold text-sm">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-white/70 text-sm leading-relaxed">
                  {step.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
