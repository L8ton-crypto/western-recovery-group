import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — 24/7 Vehicle Recovery in Newport & South Wales`,
    template: `%s · ${SITE.shortName}`,
  },
  description:
    "Fast, professional vehicle recovery and roadside support across Newport, Cardiff and the M4 corridor. Typically on scene in under 45 minutes — 24/7, every day of the year.",
  keywords: [
    "vehicle recovery Newport",
    "breakdown recovery South Wales",
    "accident recovery Cardiff",
    "24 hour recovery",
    "roadside assistance Newport",
    "Western Recovery Group",
  ],
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: `${SITE.name} — Reliable Recovery. Professional Response.`,
    description:
      "24/7 vehicle recovery and roadside support across Newport and South Wales. On scene in under 45 minutes.",
    type: "website",
    locale: "en_GB",
    siteName: SITE.name,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — 24/7 Vehicle Recovery`,
    description: "Fast, professional recovery across Newport & South Wales.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
    >
      <head>
        <meta name="theme-color" content="#0A1A33" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--color-paper)] text-ink">
        {children}
      </body>
    </html>
  );
}
