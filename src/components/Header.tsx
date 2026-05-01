"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { StatusChip } from "./StatusChip";
import { Phone, Menu, X } from "./icons";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/#services", label: "Services" },
  { href: "/#coverage", label: "Coverage" },
  { href: "/#process", label: "Our process" },
  { href: "/#fleet", label: "Fleet" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Top status bar */}
      <div className="hidden md:block bg-navy-900 text-white text-xs">
        <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <StatusChip variant="dark" />
            <span className="text-white/70">Operating 24/7 · 365 days a year</span>
          </div>
          <div className="flex items-center gap-5 text-white/70">
            <a href={`mailto:${SITE.email}`} className="hover:text-white transition">
              {SITE.email}
            </a>
            <span className="h-3 w-px bg-white/20" />
            <a
              href={`tel:${SITE.phoneTel}`}
              className="font-semibold text-white hover:text-yellow transition"
            >
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={clsx(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/85 backdrop-blur-md border-b border-navy-800/8 shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-6 h-[72px] flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label={SITE.name}>
            <Logo variant="light" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-navy-900">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="underline-grow hover:text-navy-700 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="btn-yellow text-sm py-2.5 px-4"
              aria-label={`Call ${SITE.phone}`}
            >
              <Phone size={16} />
              <span>24/7 · {SITE.phone}</span>
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-800/15 bg-white text-navy-900"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-[80] bg-navy-900/95 backdrop-blur-xl text-white grain">
          <div className="mx-auto max-w-7xl px-6 h-[72px] flex items-center justify-between">
            <Logo variant="dark" />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X />
            </button>
          </div>
          <div className="mx-auto max-w-7xl px-6 pt-4 pb-12 flex flex-col gap-1">
            {NAV.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-3xl font-display font-semibold py-3 border-b border-white/10 hover:text-yellow transition"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-8 grid gap-3">
              <a href={`tel:${SITE.phoneTel}`} className="btn-yellow text-base">
                <Phone size={18} />
                Call 24/7 · {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="btn-ghost-light text-base">
                Email {SITE.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
