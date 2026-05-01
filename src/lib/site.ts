export const SITE = {
  name: "Western Recovery Group",
  shortName: "Western Recovery",
  tagline: "Reliable Recovery. Professional Response.",
  microTagline: "Keeping you moving.",
  domain: "westernrecovery.co.uk",
  url: "https://westernrecovery.co.uk",
  // Placeholders — swap when client provides real numbers
  phone: "01633 000 000",
  phoneTel: "+441633000000",
  mobile: "07000 000 000",
  mobileTel: "+447000000000",
  email: "info@westernrecovery.co.uk",
  baseLocation: "Newport, South Wales",
  postcodeArea: "NP",
  responseTimeMinutes: 45,
  yearsExperience: 18,
  fleetSize: 12,
  serviceCounties: ["Newport", "Cardiff", "Caerphilly", "Cwmbran", "Pontypool", "Chepstow", "Monmouth"],
  hours: "24 hours · 365 days",
  founded: 2007,
  social: {
    facebook: "https://facebook.com/westernrecoverygroup",
    instagram: "https://instagram.com/westernrecoverygroup",
    linkedin: "https://www.linkedin.com/company/western-recovery-group",
  },
} as const;

export const SERVICES = [
  {
    slug: "breakdown-recovery",
    title: "Breakdown Recovery",
    short: "Roadside fix or recovery to your destination — cars, vans, motorhomes.",
    description:
      "Whether it's a flat battery, blown turbo or seized gearbox, our roadside technicians and tilt-bed trucks get you back on the move or recovered safely to a garage of your choice.",
    icon: "wrench",
    points: [
      "Cars, vans, 4x4s and motorhomes up to 7.5T",
      "Roadside diagnostics and minor repair",
      "Recovered to home, garage, or onward destination",
      "Insurer-billed or pay-on-collection",
    ],
  },
  {
    slug: "accident-recovery",
    title: "Accident Recovery",
    short: "Police/insurer-grade response with safe scene management.",
    description:
      "PAS 43 trained operators, fully equipped for damaged vehicle uplift, fluid containment and scene safety. We work directly with police, highways and insurer networks.",
    icon: "shield",
    points: [
      "PAS 43 accredited operators",
      "Police and highways framework partner",
      "Fluid containment and scene clean-up",
      "Direct billing to all major UK insurers",
    ],
  },
  {
    slug: "roadside-assistance",
    title: "Roadside Assistance",
    short: "Lockouts, jump starts, fuel delivery, tyre changes — we attend fast.",
    description:
      "When you don't need a full recovery, our patrol vans carry a workshop's worth of kit. Most jobs cleared in under an hour at the kerb.",
    icon: "bolt",
    points: [
      "Battery jump starts and replacement",
      "Misfuel drain and fresh fuel delivery",
      "Lockouts and lost-key recovery",
      "Tyre changes and inflation",
    ],
  },
  {
    slug: "vehicle-transport",
    title: "Vehicle Transport",
    short: "Planned movement of cars, classics and commercial fleet across the UK.",
    description:
      "Enclosed and open-deck transport for prestige, classic, auction and trade movements. Live ETA tracking, signed condition reports both ends.",
    icon: "truck",
    points: [
      "Single and multi-car transport",
      "Prestige, classic and EV movement",
      "Auction and dealer-to-dealer",
      "Nationwide UK coverage",
    ],
  },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];

export const TRUST_SIGNALS = [
  { label: "On scene", value: "<45 min", sub: "Newport & Cardiff" },
  { label: "Operating", value: "24/7/365", sub: "Real humans, every shift" },
  { label: "Fleet", value: "12 vehicles", sub: "Light to heavy duty" },
  { label: "Operators", value: "PAS 43", sub: "Police-grade trained" },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Call our 24/7 dispatch",
    body:
      "A real Newport-based operator answers, takes your location, vehicle and circumstance — typically in under 60 seconds.",
  },
  {
    n: "02",
    title: "Crew dispatched",
    body:
      "We assign the closest, correctly-equipped truck. You get an SMS with your driver's name, photo, and live ETA.",
  },
  {
    n: "03",
    title: "Roadside or recovery",
    body:
      "Most breakdowns are fixed at the kerb. If recovery is needed, we secure the vehicle and take it where you tell us.",
  },
  {
    n: "04",
    title: "Handover and billing",
    body:
      "Signed condition report. Insurer-billed direct, fleet account, or card payment on the spot — your choice.",
  },
];

export const STATS = [
  { value: 18, suffix: "+", label: "Years on the road" },
  { value: 12000, suffix: "+", label: "Recoveries completed" },
  { value: 45, suffix: " min", label: "Average response" },
  { value: 24, suffix: "/7", label: "Real human dispatch" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Broken down on the M4 with the kids in the back at 11pm. Western had a truck with us inside 35 minutes and dropped us right outside our house. Calm, professional, no fuss.",
    name: "Rhian M.",
    where: "Newport · Private customer",
  },
  {
    quote:
      "We run 40 vans across South Wales. Western are our first call — fast, transparent billing, and the GPS ETAs mean we can keep our customers in the loop. Genuinely the best in the area.",
    name: "Dafydd P.",
    where: "Cardiff · Fleet manager",
  },
  {
    quote:
      "Brought my classic Jag up from Bristol for an auction in enclosed transport. Treated it like their own — wrapped, strapped, signed condition report at both ends. Faultless.",
    name: "Geraint T.",
    where: "Bristol · Trade buyer",
  },
  {
    quote:
      "Two-car RTC on the A48 in awful weather. The Western crew managed the scene, our crash-damaged vehicle and the customer with absolute composure. Highways grade work.",
    name: "PC Davies",
    where: "Gwent Police · Roads Policing",
  },
];

export const FAQ = [
  {
    q: "Do you operate 24 hours a day?",
    a: "Yes — every hour of every day, including bank holidays. A real, Newport-based operator answers your call within seconds. We run a rolling rota of dispatchers and recovery crews so you never sit on a call queue.",
  },
  {
    q: "How quickly will you reach me?",
    a: "Across our rapid-response zone (NP and CF postcodes — Newport, Cardiff, Cwmbran, Caerphilly, Pontypool and Chepstow) we are typically with you in under 45 minutes. Across the wider M4 corridor and the rest of South Wales, response times vary with distance and traffic — we'll give you an honest ETA on the call.",
  },
  {
    q: "Will my insurer pay you direct?",
    a: "Yes. We hold direct-billing arrangements with all major UK motor insurers, including LV, Admiral, Aviva and Direct Line, and work on the police and highways frameworks. Just tell us your insurer on the call and we'll handle the paperwork.",
  },
  {
    q: "Can you recover electric vehicles?",
    a: "Absolutely. All our drivers are trained for EV recovery procedures, including isolation checks and the use of flat-bed transport. We handle Teslas, EVs with seized brakes after long storage, and high-voltage incidents with the correct equipment and PPE.",
  },
  {
    q: "Do you cover HGVs and large commercial vehicles?",
    a: "We specialise in light commercial and recovery up to 7.5 tonnes. For heavy commercial work we partner with a vetted local heavy-recovery operator and project-manage it from a single phone call — you still call one number, we sort the rest.",
  },
  {
    q: "What if I'm on a motorway?",
    a: "Stay safe. Get out of your vehicle on the passenger side and behind the barrier. Call 999 if you cannot get to safety — then call us. We dispatch motorway-trained crews with the correct equipment and liaise with National Highways on your behalf.",
  },
  {
    q: "Do you offer fleet contracts?",
    a: "Yes — fleet and dealer accounts are a major part of what we do. Dedicated account contact, monthly consolidated invoicing, GPS-tracked ETAs to your team, and priority dispatch for contracted vehicles. Get in touch to discuss.",
  },
  {
    q: "What areas do you actually cover?",
    a: "Our base is Newport. Our rapid-response zone covers NP, CF and southern Monmouthshire. We provide full recovery across South Wales and the western M4. For planned vehicle transport (auctions, dealer movements, classics) we cover the whole UK.",
  },
];

export const PARTNERS = [
  "Police Forces",
  "National Highways",
  "LV=",
  "Admiral",
  "Aviva",
  "Direct Line",
  "AVRO Network",
  "PAS 43 Accredited",
  "DVSA Approved",
  "Trading Standards",
];
