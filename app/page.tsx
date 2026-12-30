import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Problems } from "@/components/sections/Problems";
import { Solution } from "@/components/sections/Solution";
import { ProductGrid } from "@/components/sections/Products";
import { WhyVasper } from "@/components/sections/WhyVasper";
import { Market } from "@/components/sections/Market";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { FaqSection } from "@/components/sections/FaqSection";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title:
    "Solar Equipment Sourcing & Distribution for Solar Businesses | Vasper Energy",
  description:
    "Vasper Energy helps solar dealers, installers and EPC companies source PV modules, on-grid kits, agricultural pump kits and solar accessories through competitive quotations in India.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Solar procurement, made simpler. | Vasper Energy",
    description:
      "Source solar equipment, explore competitive quotations and procure customized solar kits for your business.",
    images: ["/og-image.png"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problems />
      <Market />
      <Solution />
      <ProductGrid />
      <WhyVasper />
      <QuoteCta />
      <FaqSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
