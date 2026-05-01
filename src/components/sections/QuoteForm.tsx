"use client";

import { useState } from "react";
import clsx from "clsx";
import { ArrowRight, Phone, Check } from "../icons";
import { SITE } from "@/lib/site";

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("ok");
      e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please call us instead.");
      setStatus("error");
    }
  }

  return (
    <section
      id="quote"
      className="relative bg-navy-900 text-white py-24 md:py-32 overflow-hidden grain"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" aria-hidden />
      <div
        className="absolute -bottom-40 left-1/3 h-[480px] w-[480px] rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,193,7,0.6), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <p className="eyebrow text-yellow/90 mb-4">
            <span className="h-px w-8 bg-yellow/60" /> Non-emergency · Fleet · Quote
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
            Need recovery, but not right now?
          </h2>
          <p className="mt-5 text-lg text-white/75 max-w-xl leading-relaxed">
            Tell us what you need and we&apos;ll come back within an hour
            (during the day) with a clear price and ETA. For anything urgent,
            please call us — that&apos;s the fastest route.
          </p>

          <a
            href={`tel:${SITE.phoneTel}`}
            className="mt-8 inline-flex items-center gap-3 group"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-yellow text-navy-900 group-hover:scale-105 transition">
              <Phone size={20} />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-widest text-white/60">
                Urgent? Call dispatch
              </span>
              <span className="block font-display text-2xl font-bold">
                {SITE.phone}
              </span>
            </span>
          </a>

          <ul className="mt-10 grid gap-3 max-w-md">
            {[
              "Reply within 1 hour during business hours",
              "Direct insurer billing arranged on the spot",
              "Fleet & dealer accounts — dedicated contact",
              "Quote includes recovery, mileage and storage",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3 text-white/80">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow text-navy-900">
                  <Check size={12} strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <form
            onSubmit={onSubmit}
            className="rounded-3xl bg-white/[.04] backdrop-blur border border-white/10 p-6 md:p-8 grid gap-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field name="name" label="Your name" required placeholder="Jane Smith" />
              <Field
                name="phone"
                type="tel"
                label="Phone number"
                required
                placeholder="07XXX XXX XXX"
              />
            </div>
            <Field name="email" type="email" label="Email" placeholder="you@example.com" />
            <div className="grid sm:grid-cols-2 gap-4">
              <Select
                name="service"
                label="Service"
                options={[
                  "Breakdown recovery",
                  "Accident recovery",
                  "Roadside assistance",
                  "Vehicle transport",
                  "Fleet enquiry",
                  "Other",
                ]}
              />
              <Field
                name="postcode"
                label="Postcode (collection)"
                placeholder="NP20 1XX"
              />
            </div>
            <Field
              name="vehicle"
              label="Vehicle"
              placeholder="e.g. 2019 Ford Transit Custom"
            />
            <div>
              <label className="block text-sm font-medium text-white/80 mb-1.5">
                Tell us what&apos;s going on
              </label>
              <textarea
                name="message"
                rows={4}
                className="w-full rounded-xl bg-white/95 text-navy-900 placeholder:text-navy-900/40 px-4 py-3 outline-none focus:ring-4 focus:ring-yellow/40"
                placeholder="Where is the vehicle, what's happened, and where do you need it taken?"
              />
            </div>
            <button
              type="submit"
              disabled={status === "submitting"}
              className={clsx(
                "btn-yellow text-base mt-2 w-full sm:w-auto disabled:opacity-70"
              )}
            >
              {status === "submitting" ? "Sending..." : "Send request"}
              <ArrowRight size={16} />
            </button>

            {status === "ok" && (
              <p className="text-emerald-400 text-sm flex items-center gap-2">
                <Check size={14} /> Got it — we&apos;ll be in touch within the hour.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-400 text-sm">{errorMsg}</p>
            )}
            <p className="text-[11px] text-white/45 leading-relaxed mt-1">
              By sending, you agree to be contacted about your recovery
              enquiry. We never share your details. For active emergencies,
              please call {SITE.phone}.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/80 mb-1.5" htmlFor={name}>
        {label} {required && <span className="text-yellow">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl bg-white/95 text-navy-900 placeholder:text-navy-900/40 px-4 py-3 outline-none focus:ring-4 focus:ring-yellow/40"
      />
    </div>
  );
}

function Select({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-white/80 mb-1.5" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="w-full rounded-xl bg-white/95 text-navy-900 px-4 py-3 outline-none focus:ring-4 focus:ring-yellow/40 appearance-none"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
