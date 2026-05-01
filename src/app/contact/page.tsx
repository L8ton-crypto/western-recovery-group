import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { CTABand } from "@/components/sections/CTABand";
import { Phone, Mail, MapPin, Clock } from "@/components/icons";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Western Recovery Group — 24/7 dispatch in Newport, South Wales. Call now or send a non-emergency enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative bg-navy-900 text-white py-20 md:py-28 grain overflow-hidden">
          <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-6">
            <p className="eyebrow text-yellow/90 mb-4">
              <span className="h-px w-8 bg-yellow/60" /> Get in touch
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
              We&apos;re on the line.
            </h1>
            <p className="mt-5 text-lg md:text-xl text-white/75 max-w-2xl leading-relaxed">
              Real, Newport-based operators answer every call — whatever the
              hour. For active emergencies, please call. For everything else,
              the form below or email is the fastest route.
            </p>
          </div>
        </section>

        <section className="bg-paper py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <Phone size={22} />,
                label: "24/7 dispatch",
                value: SITE.phone,
                href: `tel:${SITE.phoneTel}`,
                accent: true,
              },
              {
                icon: <Mail size={22} />,
                label: "Email",
                value: SITE.email,
                href: `mailto:${SITE.email}`,
              },
              {
                icon: <MapPin size={22} />,
                label: "Based in",
                value: "Newport, South Wales",
              },
              {
                icon: <Clock size={22} />,
                label: "Hours",
                value: "24 hours · 365 days",
              },
            ].map((c) => {
              const inner = (
                <>
                  <div
                    className={
                      c.accent
                        ? "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-yellow text-navy-900"
                        : "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-yellow"
                    }
                  >
                    {c.icon}
                  </div>
                  <div className="mt-5 text-xs uppercase tracking-widest text-navy-900/55">
                    {c.label}
                  </div>
                  <div className="mt-1.5 font-display text-xl md:text-2xl font-bold text-navy-900 tracking-tight">
                    {c.value}
                  </div>
                </>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  className="block rounded-3xl border border-navy-800/10 bg-white p-6 md:p-7 hover:border-navy-800/25 hover:-translate-y-0.5 transition"
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={c.label}
                  className="rounded-3xl border border-navy-800/10 bg-white p-6 md:p-7"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </section>

        <QuoteForm />
        <CTABand />
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
