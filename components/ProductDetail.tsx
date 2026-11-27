import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { BreadcrumbSchema } from "@/components/ui";
import { ArrowRight, ArrowUpRight, Check } from "@/components/icons";
import {
  productCategories,
  productPath,
  type ProductCategory,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";

function serviceSchema(product: ProductCategory) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: product.name,
    serviceType: product.name,
    description: product.seo.description,
    url: `${siteConfig.url}${productPath(product.slug)}`,
    areaServed: { "@type": "Country", name: "India" },
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Solar dealers, distributors, installers, EPC companies and project contractors",
    },
  };
}

/**
 * Shared body for every product category page. Each category has its own
 * top-level route (e.g. `/solar-kits`) that renders this component.
 */
export function ProductDetail({ product }: { product: ProductCategory }) {
  const related = productCategories
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Product category"
        title={product.name}
        lead={product.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.navLabel },
        ]}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-300">
              Quote inputs
            </p>
            <ul className="mt-3 space-y-2 text-[0.83rem] text-navy-100/80">
              {product.requirementPrompt.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href="#enquiry" className="btn btn-gold btn-sm mt-4 w-full">
              Request Latest Price
            </Link>
          </div>
        }
      >
        <Link href="#enquiry" className="btn btn-gold">
          Request Latest Price
          <ArrowRight className="btn-arrow" />
        </Link>
        <Link href="/products" className="btn btn-outline-light">
          All categories
        </Link>
      </PageHero>

      <section className="section-y section-surface-light">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <Reveal variant="clip" className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-line shadow-card">
              <div className="relative aspect-[4/3]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap gap-2 border-t border-line bg-white p-4">
                {product.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-navy-50 px-3 py-1.5 text-[0.7rem] font-semibold text-navy-700"
                  >
                    {chip}
                  </span>
                ))}
                <span className="rounded-full bg-gold-50 px-3 py-1.5 text-[0.7rem] font-semibold text-gold-700 ring-1 ring-gold-300/50">
                  Quotation-led pricing
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">What we source</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-md mt-4 text-navy-900">
                {product.tagline}
              </h2>
            </Reveal>
            <div className="mt-5 space-y-4">
              {product.intro.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={100 + index * 60}>
                  <p className="text-[0.95rem] leading-relaxed text-muted">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {product.scope.map((item, index) => (
                <Reveal key={item.title} delay={index * 60}>
                  <div className="h-full rounded-xl border border-line bg-[linear-gradient(150deg,#fffbf2,#f4f1e9_70%)] p-4">
                    <h3 className="font-display text-[0.92rem] font-semibold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-8 rounded-xl border border-blue-100 bg-[linear-gradient(140deg,#f1f9fd,#eaf4fc_70%)] p-5">
                <p className="text-[0.82rem] font-semibold text-navy-900">
                  Specifications are confirmed per quotation
                </p>
                <p className="mt-1 text-[0.83rem] leading-relaxed text-navy-700/80">
                  Model, wattage class, certification and warranty details depend
                  on what is available at the time of your enquiry. We state them
                  in the quotation rather than publishing a catalogue that may go
                  out of date.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="enquiry"
        className="section-y section-surface-ivory scroll-mt-24 border-y border-line"
      >
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="eyebrow">Enquiry</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                Request pricing for {product.name.toLowerCase()}.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead mt-4 max-w-md">
                A short brief is enough to start. Include the details below and
                our team will prepare a quotation against your requirement.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-7 rounded-xl border border-line bg-white p-5">
                <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-blue-700">
                  Include in your enquiry
                </p>
                <ul className="mt-3 space-y-2.5">
                  {product.requirementPrompt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[0.86rem] text-navy-800"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <EnquiryForm defaultProduct={product.name} />
        </div>
      </section>

      <section className="section-y section-surface-light">
        <div className="container-page">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display-md text-navy-900">
              Continue across categories
            </h2>
            <Link href="/products" className="link-arrow">
              All products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 70}>
                <Link
                  href={productPath(item.slug)}
                  className="card card-hover group flex h-full items-start justify-between gap-4 p-5"
                >
                  <span>
                    <span className="block font-display text-[0.98rem] font-semibold text-navy-900">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-[0.82rem] leading-relaxed text-muted">
                      {item.tagline}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-navy-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteCta
        title="Prefer to discuss the requirement first?"
        body="Send the project details and our sourcing team will come back with the information needed to quote — availability, assumptions and commercial terms."
        primaryLabel="Request Latest Price"
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", item: siteConfig.url },
          { name: "Products", item: `${siteConfig.url}/products` },
          {
            name: product.name,
            item: `${siteConfig.url}${productPath(product.slug)}`,
          },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(product)) }}
      />
    </>
  );
}
