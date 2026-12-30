import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { isConfigured, siteConfig } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Vasper Energy — Solar Equipment Sourcing & Distribution for Solar Businesses",
    template: "%s | Vasper Energy",
  },
  description: siteConfig.shortDescription,
  applicationName: siteConfig.name,
  keywords: [
    "solar panel wholesale supplier India",
    "solar module supplier India",
    "solar equipment distributor",
    "bulk solar panel procurement",
    "solar panels for dealers",
    "solar kit supplier",
    "agricultural solar pump kit supplier",
    "customized solar kit supplier",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "Vasper Energy — Solar Equipment Sourcing for Dealers, Installers & EPCs",
    description: siteConfig.shortDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vasper Energy — solar procurement, made simpler. B2B solar equipment sourcing for India.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vasper Energy — Solar procurement, made simpler.",
    description: siteConfig.shortDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "business",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.shortDescription,
  areaServed: { "@type": "Country", name: "India" },
  ...(isConfigured(siteConfig.contact.address)
    ? {
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address,
          addressLocality: siteConfig.contact.city,
          addressRegion: "Karnataka",
          postalCode: "560068",
          addressCountry: "IN",
        },
      }
    : {}),
  knowsAbout: [
    "Solar PV modules",
    "On-grid solar kits",
    "Agricultural solar pump kits",
    "Off-grid solar systems",
    "Solar balance of system",
    "Bulk solar procurement",
  ],
  ...(isConfigured(siteConfig.contact.email) || isConfigured(siteConfig.contact.phone)
    ? {
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
          ...(isConfigured(siteConfig.contact.phone)
            ? { telephone: siteConfig.contact.phone }
            : {}),
          ...(isConfigured(siteConfig.contact.email)
            ? { email: siteConfig.contact.email }
            : {}),
        },
      }
    : {}),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "en-IN",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${sora.variable}`}>
      <body className="min-h-dvh bg-ivory text-ink antialiased">
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <noscript>
          <style>{`.reveal,.reveal-clip{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
