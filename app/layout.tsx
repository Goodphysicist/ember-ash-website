import type { Metadata } from "next";
import { Fraunces, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl = "https://emberandash.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ember & Ash Coffee Roasters | Small-Batch Coffee, Portland ME",
    template: "%s | Ember & Ash Coffee Roasters",
  },
  description:
    "Ember & Ash is a small-batch coffee roastery in Portland, Maine. We source direct-trade beans, roast in short runs, and log every batch we sell.",
  keywords: [
    "coffee roastery",
    "specialty coffee",
    "Portland Maine coffee",
    "small batch coffee roaster",
    "direct trade coffee",
  ],
  authors: [{ name: "Ember & Ash Coffee Roasters" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Ember & Ash Coffee Roasters",
    title: "Ember & Ash Coffee Roasters | Small-Batch Coffee, Portland ME",
    description:
      "Small-batch coffee roasted in short runs. Direct-trade origins, logged and tasted before every release.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ember & Ash Coffee Roasters",
    description:
      "Small-batch coffee roasted in short runs in Portland, Maine.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: "Ember & Ash Coffee Roasters",
    image: `${siteUrl}/og-image.png`,
    "@id": siteUrl,
    url: siteUrl,
    telephone: "+1-207-555-0142",
    address: {
      "@type": "PostalAddress",
      streetAddress: "214 Harbor Street",
      addressLocality: "Portland",
      addressRegion: "ME",
      postalCode: "04101",
      addressCountry: "US",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "16:00",
    },
    servesCuisine: "Coffee",
    priceRange: "$$",
  };

  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} ${spaceMono.variable} font-body`}
      >
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-copper focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
