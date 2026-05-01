import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";
import { CTABand } from "@/components/sections/CTABand";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Reveal } from "@/components/Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  Wrench,
  Shield,
  Bolt,
  Truck,
  Check,
} from "@/components/icons";
import { SERVICES, SITE } from "@/lib/site";
import type { Metadata } from "next";

const ICON_FOR: Record<string, React.ReactNode> = {
  wrench: <Wrench size={28} />,
  shield: <Shield size={28} />,
  bolt: <Bolt size={28} />,
  truck: <Truck size={28} />,
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.short,
    openGraph: { title: `${s.title} · ${SITE.shortName}`, description: s.short },
  };
}

export default async function ServicePage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative bg-navy-900 text-white grain pt-16 pb-20 md:pt-20 md:pb-28 overflow-hidden">
          <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
          <div
            className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,193,7,0.55), transparent 60%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl px-6">
            <nav className="flex items-center gap-2 text-xs text-white/55 uppercase tracking-widest mb-6">
              <Link href="/" className="hover:text-yellow transition">
                Home
              </Link>
              <span>/</span>
              <Link href="/#services" className="hover:text-yellow transition">
                Services
              </Link>
              <span>/</span>
              <span className="text-yellow">{service.title}</span>
            </nav>

            <div className="grid lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow text-navy-900 mb-7">
                  {ICON_FOR[service.icon]}
                </div>
                <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
                  {service.title}
                </h1>
                <p className="mt-6 text-lg md:text-xl text-white/75 max-w-2xl leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href={`tel:${SITE.phoneTel}`} className="btn-yellow">
                    <Phone size={18} />
                    Call now · {SITE.phone}
                  </a>
                  <Link href="/#quote" className="btn-ghost-light">
                    Request a quote <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-3xl border border-white/10 bg-white/[.04] p-6 backdrop-blur">
                  <div className="text-xs uppercase tracking-widest text-white/55 mb-4">
                    What&apos;s included
                  </div>
                  <ul className="space-y-3">
                    {service.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-white/85">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow text-navy-900">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="bg-paper py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <Reveal>
                <div>
                  <p className="eyebrow text-navy-900/60 mb-3">
                    <span className="h-px w-8 bg-yellow" /> What you can expect
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 tracking-tight leading-tight">
                    Trained crews. Right kit. Honest ETA.
                  </h2>
                  <div className="mt-5 space-y-4 text-navy-900/75 leading-relaxed">
                    <p>
                      Every job starts with a real human in our Newport
                      dispatch room. We take your details — vehicle, location,
                      circumstance — and assign the closest correctly-equipped
                      crew. You get an SMS with your driver&apos;s name and live
                      ETA before they leave.
                    </p>
                    <p>
                      On scene, our crew prioritises safety, then your vehicle.
                      Most {service.title.toLowerCase()} jobs are resolved
                      inside the first hour. If onward recovery is needed, we
                      take you where you ask — home, garage, or onward
                      destination.
                    </p>
                    <p>
                      Billing is transparent. Direct to your insurer where
                      arranged, fleet account, or card on the spot — your
                      choice. No surprise charges, no &ldquo;extras&rdquo; on
                      arrival.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="rounded-3xl bg-white border border-navy-800/10 p-6 md:p-8">
                  <div className="text-xs uppercase tracking-widest text-navy-900/50 mb-4">
                    Typical timeline
                  </div>
                  <ol className="grid sm:grid-cols-3 gap-5">
                    {[
                      { t: "0 min", l: "Call answered" },
                      { t: "<5 min", l: "Crew dispatched + SMS ETA" },
                      { t: "<45 min", l: "On scene (rapid zone)" },
                    ].map((s) => (
                      <li key={s.t} className="flex flex-col">
                        <span className="font-display text-3xl font-bold text-navy-900 tracking-tight">
                          {s.t}
                        </span>
                        <span className="text-sm text-navy-900/60 mt-1">{s.l}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl bg-navy-900 text-white p-7 md:p-8 grain relative overflow-hidden">
                <div
                  className="absolute -top-20 -right-20 h-64 w-64 rounded-full blur-3xl opacity-50"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255,193,7,.5), transparent 70%)",
                  }}
                  aria-hidden
                />
                <div className="relative">
                  <div className="text-xs uppercase tracking-widest text-yellow/90 mb-3">
                    Need help right now?
                  </div>
                  <div className="font-display text-3xl font-bold mb-4">
                    Call our 24/7 dispatch.
                  </div>
                  <a
                    href={`tel:${SITE.phoneTel}`}
                    className="btn-yellow w-full justify-center"
                  >
                    <Phone size={18} />
                    {SITE.phone}
                  </a>
                  <p className="text-white/65 text-sm mt-4 leading-relaxed">
                    Real Newport-based operators, every shift, every hour.
                  </p>
                </div>
              </div>
              <div className="rounded-3xl border border-navy-800/10 bg-white p-6">
                <div className="text-xs uppercase tracking-widest text-navy-900/50 mb-4">
                  Other services
                </div>
                <ul className="divide-y divide-navy-800/8">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/services/${o.slug}`}
                        className="flex items-center justify-between gap-4 py-3 group"
                      >
                        <span className="font-display font-semibold text-navy-900 group-hover:text-navy-700 transition">
                          {o.title}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-navy-800/15 text-navy-900 group-hover:bg-yellow group-hover:border-yellow transition">
                          <ArrowUpRight size={14} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <CTABand />
        <QuoteForm />
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
