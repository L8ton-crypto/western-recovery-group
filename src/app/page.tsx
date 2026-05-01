import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Coverage } from "@/components/sections/Coverage";
import { Stats } from "@/components/sections/Stats";
import { Fleet } from "@/components/sections/Fleet";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { CTABand } from "@/components/sections/CTABand";
import { SITE, FAQ } from "@/lib/site";

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    name: SITE.name,
    description:
      "24/7 vehicle recovery, breakdown and roadside assistance in Newport, Cardiff and South Wales.",
    url: SITE.url,
    telephone: SITE.phoneTel,
    email: SITE.email,
    image: `${SITE.url}/og.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Newport",
      addressRegion: "Wales",
      postalCode: "NP",
      addressCountry: "GB",
    },
    areaServed: ["Newport", "Cardiff", "Caerphilly", "Cwmbran", "Pontypool", "Chepstow", "South Wales", "M4 corridor"],
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "££",
    sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.linkedin],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <Script id="ld-business" type="application/ld+json">
        {JSON.stringify(ld)}
      </Script>
      <Script id="ld-faq" type="application/ld+json">
        {JSON.stringify(faqLd)}
      </Script>
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <Services />
        <Process />
        <Coverage />
        <Stats />
        <Fleet />
        <Testimonials />
        <CTABand />
        <FAQSection />
        <QuoteForm />
      </main>
      <Footer />
      <StickyCallBar />
    </>
  );
}
