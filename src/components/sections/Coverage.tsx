"use client";

import { Reveal } from "../Reveal";
import { Check, MapPin } from "../icons";
import { SITE } from "@/lib/site";

const RAPID_ZONE = [
  "Newport",
  "Cardiff",
  "Cwmbran",
  "Caerphilly",
  "Pontypool",
  "Chepstow",
  "Risca",
  "Blackwood",
];
const WIDER = [
  "Bridgend",
  "Merthyr Tydfil",
  "Abergavenny",
  "Monmouth",
  "Pontypridd",
  "Brecon",
  "Swansea",
  "M4 corridor",
];

export function Coverage() {
  return (
    <section id="coverage" className="relative bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow text-navy-900/60 mb-4">
              <span className="h-px w-8 bg-yellow" /> Coverage area
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy-900 tracking-tight leading-[1.05]">
              Newport-based, with the M4 corridor on speed dial.
            </h2>
            <p className="mt-5 text-navy-900/70 text-lg leading-relaxed">
              Our base is in Newport, with crews staged across South Wales so we
              never start cold. Postcode prefixes{" "}
              <span className="font-semibold text-navy-900">NP</span>,{" "}
              <span className="font-semibold text-navy-900">CF</span> and southern{" "}
              <span className="font-semibold text-navy-900">SA</span> are
              minutes away — anywhere else, we'll give you an honest ETA.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-yellow" />
                  <span className="font-semibold text-navy-900">
                    Rapid response zone
                  </span>
                  <span className="text-navy-900/50 text-sm">· typically &lt;{SITE.responseTimeMinutes} min</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {RAPID_ZONE.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-full border border-navy-800/15 bg-white px-3 py-1.5 text-sm font-medium text-navy-900"
                    >
                      <MapPin size={12} />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full border border-navy-800/40 bg-transparent" />
                  <span className="font-semibold text-navy-900">
                    Wider South Wales
                  </span>
                  <span className="text-navy-900/50 text-sm">· planned &amp; on-call</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {WIDER.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-full border border-navy-800/15 bg-cream px-3 py-1.5 text-sm font-medium text-navy-900/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white border border-navy-800/10 p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow text-navy-900">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <div>
                    <div className="font-semibold text-navy-900">
                      Nationwide vehicle transport
                    </div>
                    <div className="text-sm text-navy-900/70 mt-0.5">
                      Planned auction, classic and dealer-to-dealer movements
                      anywhere in the UK. Live ETA, signed condition reports
                      both ends.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <CoverageMap />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CoverageMap() {
  return (
    <div className="relative aspect-[5/4] rounded-3xl border border-navy-800/10 bg-navy-900 overflow-hidden grain">
      <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
      <svg
        viewBox="0 0 600 480"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="Map of South Wales coverage zone"
      >
        <defs>
          <radialGradient id="rapidGrad" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#FFC107" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFC107" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="welshFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#142545" />
            <stop offset="100%" stopColor="#1E3358" />
          </linearGradient>
        </defs>

        {/* Stylised abstract South Wales coastline + valleys */}
        <path
          d="M40,300 C100,260 160,250 220,260 C260,265 300,255 340,230 C380,205 420,200 470,210 C500,215 540,225 560,260 L560,420 L40,420 Z"
          fill="url(#welshFill)"
          stroke="#2A4576"
          strokeWidth="1"
        />
        {/* M4 corridor line */}
        <path
          d="M30,320 C130,310 230,300 330,295 C430,290 510,300 580,310"
          stroke="#FFC107"
          strokeWidth="2"
          strokeDasharray="6 6"
          fill="none"
          opacity="0.6"
        />
        <text x="450" y="305" fill="#FFC107" fontSize="11" opacity="0.8">
          M4
        </text>

        {/* Rapid zone halo */}
        <circle cx="320" cy="320" r="170" fill="url(#rapidGrad)" />

        {/* Cities */}
        {[
          { x: 320, y: 320, name: "NEWPORT", main: true },
          { x: 270, y: 335, name: "CARDIFF" },
          { x: 285, y: 295, name: "CAERPHILLY" },
          { x: 320, y: 280, name: "CWMBRAN" },
          { x: 340, y: 260, name: "PONTYPOOL" },
          { x: 395, y: 320, name: "CHEPSTOW" },
          { x: 200, y: 335, name: "BRIDGEND" },
          { x: 240, y: 270, name: "MERTHYR" },
          { x: 130, y: 340, name: "SWANSEA" },
          { x: 365, y: 235, name: "ABERGAVENNY" },
        ].map((c) => (
          <g key={c.name}>
            <circle
              cx={c.x}
              cy={c.y}
              r={c.main ? 7 : 4}
              fill={c.main ? "#FFC107" : "#FFFFFF"}
              stroke="#0A1A33"
              strokeWidth="1.5"
            />
            {c.main && (
              <circle
                cx={c.x}
                cy={c.y}
                r="14"
                fill="none"
                stroke="#FFC107"
                strokeWidth="1.5"
                opacity="0.5"
              >
                <animate
                  attributeName="r"
                  values="10;26;10"
                  dur="2.4s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.6;0;0.6"
                  dur="2.4s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
            <text
              x={c.x}
              y={c.y - 12}
              fill={c.main ? "#FFC107" : "#FFFFFF"}
              fontSize={c.main ? 11 : 9}
              textAnchor="middle"
              fontWeight={c.main ? 700 : 500}
              opacity={c.main ? 1 : 0.75}
              style={{ letterSpacing: "0.08em" }}
            >
              {c.name}
            </text>
          </g>
        ))}
      </svg>

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl bg-navy-950/80 px-4 py-3 backdrop-blur border border-white/10 text-white text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-yellow" />
            Rapid zone · &lt;45 min
          </span>
          <span className="hidden sm:flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-white/60" />
            Wider South Wales
          </span>
        </div>
        <span className="hidden md:inline text-white/50">
          Live crews staged across NP & CF
        </span>
      </div>
    </div>
  );
}
