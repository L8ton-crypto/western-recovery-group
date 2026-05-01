import Link from "next/link";
import { Logo } from "./Logo";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "./icons";
import { SITE, SERVICES } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative bg-navy-950 text-white grain pt-20 pb-32 md:pb-12">
      <div className="absolute inset-x-0 top-0 h-px shine-line" aria-hidden />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-16">
          <div className="md:col-span-5">
            <Logo variant="dark" />
            <p className="mt-6 text-white/65 leading-relaxed max-w-md">
              {SITE.name} provides 24/7 vehicle recovery and roadside support
              across Newport, Cardiff and the wider M4 corridor. Family run,
              insurer-trusted, on the road since {SITE.founded}.
            </p>
            <div className="mt-7 grid gap-3 text-sm">
              <a
                href={`tel:${SITE.phoneTel}`}
                className="flex items-center gap-3 text-white/85 hover:text-yellow transition"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  <Phone size={16} />
                </span>
                {SITE.phone}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 text-white/85 hover:text-yellow transition"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  <Mail size={16} />
                </span>
                {SITE.email}
              </a>
              <div className="flex items-center gap-3 text-white/65">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  <MapPin size={16} />
                </span>
                {SITE.baseLocation}
              </div>
            </div>
            <div className="mt-7 flex items-center gap-3">
              {[
                { Icon: Facebook, href: SITE.social.facebook, label: "Facebook" },
                { Icon: Instagram, href: SITE.social.instagram, label: "Instagram" },
                { Icon: Linkedin, href: SITE.social.linkedin, label: "LinkedIn" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 hover:bg-yellow hover:text-navy-900 hover:border-yellow transition"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs uppercase tracking-widest text-white/40 mb-4">
              Services
            </div>
            <ul className="space-y-3 text-white/80">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-yellow transition">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-widest text-white/40 mb-4">
              Company
            </div>
            <ul className="space-y-3 text-white/80">
              <li><Link href="/#process" className="hover:text-yellow transition">How it works</Link></li>
              <li><Link href="/#coverage" className="hover:text-yellow transition">Coverage</Link></li>
              <li><Link href="/#fleet" className="hover:text-yellow transition">Fleet</Link></li>
              <li><Link href="/#faq" className="hover:text-yellow transition">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-yellow transition">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-xs uppercase tracking-widest text-white/40 mb-4">
              Coverage
            </div>
            <ul className="space-y-3 text-white/80 text-sm">
              <li>Newport · NP</li>
              <li>Cardiff · CF</li>
              <li>Caerphilly</li>
              <li>Cwmbran</li>
              <li>Pontypool</li>
              <li>Chepstow</li>
              <li>M4 corridor</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/45">
          <span>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            <span>PAS 43 accredited</span>
            <span>·</span>
            <span>Fully insured · Public liability £5m</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
