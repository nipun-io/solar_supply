import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { BreadcrumbSchema } from "@/components/ui";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FeatureIcon,
} from "@/components/icons";
import { productCategories, productPath } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solar Products — PV Modules, Kits, Pumps & Accessories",
  description:
    "Explore Vasper Energy's solar product categories: DCR and Non-DCR PV modules, on-grid solar kits, agricultural pump kits, off-grid systems, customized kits and accessories for solar businesses.",
  alternates: { canonical: "/products" },
  openGraph: {
    url: "/products",
    title: "Solar product categories for the trade | Vasper Energy",
    description:
      "PV modules, on-grid kits, agricultural pump kits, off-grid systems, customized kits and balance of system — quoted to your requirement.",
    images: ["/images/pv-modules.jpg"],
  },
};

const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Vasper Energy solar product categories",
  itemListElement: productCategories.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: product.name,
    url: `${siteConfig.url}${productPath(product.slug)}`,
  })),
};

const specificationSteps = [
  {
    title: "Start with the category",
    body: "Modules, a complete kit, a pump system or balance of system. If your requirement spans categories, say so — it can be quoted together.",
  },
  {
    title: "State the specification that matters",
    body: "DCR or Non-DCR, system size and phase, pump capacity and head, or the bill of materials you are working from.",
  },
  {
    title: "Give the quantity and destination",
    body: "Quantity band, delivery city or project site, and whether the requirement is one-time or repeat supply.",
  },
  {
    title: "Set the timeline",
    body: "A required dispatch window lets us confirm availability instead of quoting an item that cannot arrive in time.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product categories"
        title="Solar equipment, sourced to your requirement."
        lead="Vasper Energy aggregates solar products from multiple suppliers and quotes them against the quantity, specification and delivery schedule you provide. Every category below can be requested on its own or as part of a larger project requirement."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-300">
              Request a price
            </p>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-navy-100/80">
              Pricing is quoted per requirement. Share the category, quantity
              and destination to receive a commercial summary.
            </p>
            <Link href="/contact" className="btn btn-gold btn-sm mt-4 w-full">
              Request Latest Price
            </Link>
          </div>
        }
      >
        <Link href="/contact" className="btn btn-gold">
          Request Latest Price
          <ArrowRight className="btn-arrow" />
        </Link>
        <Link href="/bulk-procurement" className="btn btn-outline-light">
          Bulk procurement
        </Link>
      </PageHero>

      <section className="section-y section-surface-light">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productCategories.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 3) * 70}>
                <article className="card card-hover group flex h-full flex-col overflow-hidden">
                  <Link
                    href={productPath(product.slug)}
                    className="relative block aspect-[16/10] overflow-hidden"
                    aria-hidden="true"
                    tabIndex={-1}
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="font-display text-[1.08rem] font-semibold leading-snug text-navy-900">
                        <Link
                          href={productPath(product.slug)}
                          className="hover:text-blue-700"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <ArrowUpRight className="mt-1 h-4 w-4 text-navy-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-2 flex-1 text-[0.87rem] leading-relaxed text-muted">
                      {product.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full bg-navy-50 px-2.5 py-1 text-[0.68rem] font-semibold text-navy-700"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y section-surface-ivory border-y border-line">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">Specifying a requirement</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                Four details turn a question into a quotation.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead mt-4 max-w-lg">
                Solar equipment pricing depends on quantity, availability and
                dispatch location. These four details let us quote something you
                can actually compare.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-navy">
                  Send a requirement
                  <ArrowRight className="btn-arrow" />
                </Link>
                <Link href="/bulk-procurement" className="btn btn-outline">
                  Bulk procurement help
                </Link>
              </div>
            </Reveal>
          </div>

          <ol className="space-y-4">
            {specificationSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                delay={index * 70}
                className="flex gap-4 rounded-xl border border-line bg-white p-5"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-900 font-display text-[0.72rem] font-semibold text-gold-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[0.98rem] font-semibold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[0.86rem] leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y section-surface-light">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            {
              icon: "layers",
              title: "One channel across categories",
              body: "Modules, inverters, structures and accessories can be requested as a single requirement instead of four separate purchases.",
            },
            {
              icon: "document",
              title: "Assumptions stated in writing",
              body: "Quotations note what is available, what is substituted and which terms apply, so a comparison is like for like.",
            },
            {
              icon: "custom",
              title: "Trade-first quantities",
              body: "Requirements are quoted for dealers, installers, EPCs and contractors — including repeat and project-wise supply.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <div className="h-full rounded-xl border border-line bg-[linear-gradient(150deg,#fffdf8,#f4f1e9_72%)] p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-700 shadow-xs">
                  <FeatureIcon name={item.icon} />
                </span>
                <h2 className="mt-4 font-display text-[1rem] font-semibold text-navy-900">
                  {item.title}
                </h2>
                <p className="mt-2 text-[0.87rem] leading-relaxed text-muted">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <QuoteCta
        title="Need a price for a specific category?"
        body="Send the category, quantity and destination. We will return a quotation based on current supply options rather than a published list price."
        points={[
          "Modules, kits, pumps and accessories",
          "Bulk and project quantities",
          "Customized combinations quoted together",
        ]}
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", item: siteConfig.url },
          { name: "Products", item: `${siteConfig.url}/products` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />
    </>
  );
}
