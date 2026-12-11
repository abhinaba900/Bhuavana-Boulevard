import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { analytics, contact, project, rera, site } from "@/content/site";
import { media } from "@/content/media";
import { pageMeta } from "@/lib/og";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics, BrandLoader, MobileActionBar, RevealObserver } from "@/components/layout/SiteEffects";
import { SiteVisitProvider } from "@/components/forms/SiteVisit";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-manrope", display: "swap" });

const isProd = process.env.NEXT_PUBLIC_SITE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Luxury 4 BHK Villas in Varthur, Bengaluru | Bhuvana Boulevard", template: "%s" },
  description:
    "Discover Bhuvana Boulevard, a collection of premium 4 BHK villas off Varthur Road, Bengaluru, featuring private lifts, terrace gardens and thoughtfully planned community amenities. Arrange a site visit.",
  applicationName: site.name,
  // Fallback for routes without their own (e.g. 404); every page sets its own image.
  openGraph: pageMeta("/", media.exteriorNight).openGraph,
  twitter: pageMeta("/", media.exteriorNight).twitter,
  icons: { icon: "/brand/icon.png", apple: "/brand/apple-icon.png" },
  robots: isProd ? { index: true, follow: true } : { index: false, follow: false },
  verification: analytics.searchConsoleVerification ? { google: analytics.searchConsoleVerification } : undefined,
};

export const viewport: Viewport = { themeColor: "#293D32", width: "device-width", initialScale: 1, viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#developer`,
      name: site.developer,
    },
    {
      "@type": ["Residence", "Place"],
      "@id": `${site.url}/#project`,
      name: site.name,
      description: `${project.configuration} private villa residences, ${project.sizeRangeShort}, ${project.locality}.`,
      url: site.url,
      telephone: contact.phoneHref.replace("tel:", ""),
      address: { "@type": "PostalAddress", streetAddress: "Opp. Campan Valley, off Varthur Road", addressLocality: "Bengaluru", postalCode: "560087", addressRegion: "Karnataka", addressCountry: "IN" },
      ...(contact.coordinates ? { geo: { "@type": "GeoCoordinates", latitude: contact.coordinates.lat, longitude: contact.coordinates.lng } } : {}),
      identifier: rera.numbers.map((n) => ({ "@type": "PropertyValue", name: "Karnataka RERA", value: n })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so reveal styles only hide content when they can be revealed. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh">
        <SiteVisitProvider>
          <BrandLoader />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
          <RevealObserver />
          <Analytics />
        </SiteVisitProvider>
      </body>
    </html>
  );
}
