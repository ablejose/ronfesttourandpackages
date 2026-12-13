import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { allPackages as packages } from "@/data/packages";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import RevealObserver from "@/components/RevealObserver";

const display = Fraunces({ subsets: ["latin"], display: "swap", variable: "--font-display", axes: ["opsz", "SOFT"] });
const sans = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "tour packages Kerala",
    "college tour packages",
    "Wayanad Ooty tour",
    "Mysore Coorg tour",
    "Kashmir tour package",
    "Golden Triangle tour",
    "Goa tour package",
    "Manali tour package",
    "Ladakh tour package",
    "Andaman tour package",
    "India tour packages from Kerala",
    "Kuttanad day trip",
    "Alappuzha backwaters trip",
    "Adoor tour operator",
    "Ronfest",
    "Travel with Roni",
  ],
  alternates: { canonical: "/" },
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: "/images/hero-backwaters.webp", width: 2400, height: 1596, alt: "Houseboat on the Kerala backwaters" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/images/hero-backwaters.webp"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0E2622",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name,
  slogan: site.tagline,
  url: site.url,
  telephone: site.phoneDisplay,
  image: `${site.url}/images/hero-backwaters.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mundappally",
    addressLocality: "Adoor",
    addressRegion: "Kerala",
    postalCode: "691551",
    addressCountry: "IN",
  },
  sameAs: [site.instagram],
  makesOffer: packages.map((p) => ({
    "@type": "Offer",
    itemOffered: { "@type": "TouristTrip", name: p.name, description: p.summary, url: `${site.url}/packages/${p.slug}/` },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
        <RevealObserver />
      </body>
    </html>
  );
}
