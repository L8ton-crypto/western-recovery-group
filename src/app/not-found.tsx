import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight, Phone } from "@/components/icons";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-navy-900 text-white grain relative overflow-hidden">
        <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-6 py-32 md:py-44 text-center">
          <p className="eyebrow text-yellow/90 mb-4 justify-center inline-flex">
            <span className="h-px w-8 bg-yellow/60" /> 404
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            That page took a tow truck.
          </h1>
          <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto">
            We can&apos;t find the page you&apos;re looking for. Head back home,
            or call dispatch if you need help.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="btn-yellow">
              Back to home <ArrowRight size={16} />
            </Link>
            <a href={`tel:${SITE.phoneTel}`} className="btn-ghost-light">
              <Phone size={16} /> {SITE.phone}
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
