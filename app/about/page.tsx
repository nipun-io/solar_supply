import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { BreadcrumbSchema } from "@/components/ui";
import { ArrowRight, Check, Close, FeatureIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Vasper Energy — B2B Solar Sourcing & Distribution",
  description:
    "Vasper Energy is an Indian B2B solar equipment sourcing and distribution business serving dealers, distributors, installers, EPC companies and project contractors.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "About Vasper Energy — solar sourcing for the trade",
    description:
      "A procurement partner for solar businesses: aggregated supplier options, competitive quotations and customized sourcing support.",
    images: ["/images/warehouse.jpg"],
  },
};

const principles = [
  {
    icon: "document",
    title: "Terms in writing",
    body: "Assumptions, availability and lead times belong in the quotation, not in a phone call that nobody can refer back to.",
  },
  {
    icon: "layers",
    title: "Category breadth",
    body: "A solar project needs modules, an inverter, structure and balance of system. Quoting them together removes coordination from your desk.",
  },
  {
    icon: "handshake",
    title: "Trade-only focus",
    body: "We supply businesses that resell, install or execute projects. That keeps the model — and the pricing conversation — aligned with yours.",
  },
];

const whatWeDo = [
  "Aggregate solar equipment options from multiple suppliers",
  "Quote against a specific requirement, quantity and destination",
  "Source complete kits or individual balance-of-system items",
  "Support customized bills of materials and project schedules",
  "Coordinate dispatch and documentation once an order is confirmed",
];

const whatWeDont = [
  "Manufacture modules, inverters or pump sets",
  "Install or maintain systems on customer sites",
  "Publish a fixed price list or inventory feed",
  "Guarantee lowest price or delivery without confirmation",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Vasper Energy"
        title="A sourcing desk for India's solar trade."
        lead="Vasper Energy is a B2B solar equipment sourcing and distribution business. We aggregate solar products from multiple suppliers and help solar businesses procure equipment through competitive quotations and sourcing support."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-300">
              Who we serve
            </p>
            <ul className="mt-3 grid gap-2 text-[0.83rem] text-navy-100/80">
              {[
                "Solar dealers",
                "Distributors and wholesalers",
                "Installers",
                "EPC companies",
                "Agricultural solar businesses",
                "Project contractors",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Link href="/products" className="btn btn-gold">
          Explore products
          <ArrowRight className="btn-arrow" />
        </Link>
        <Link href="/contact" className="btn btn-outline-light">
          Talk to the sourcing team
        </Link>
      </PageHero>

      <section className="section-y section-surface-light">
        <div className="container-page grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
          <div>
            <Reveal>
              <p className="eyebrow">The business</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                Procurement is the part of solar that decides margin.
              </h2>
            </Reveal>
            <div className="mt-5 space-y-4 text-[0.96rem] leading-relaxed text-muted">
              <Reveal delay={100}>
                <p>
                  A solar business wins work on installation quality and local
                  relationships. What it often cannot control is how much effort
                  goes into buying the equipment — chasing suppliers, comparing
                  quotations in different formats and hoping the last component
                  arrives before the crew does.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <p>
                  Vasper Energy exists to take that work off your desk. We
                  aggregate options across suppliers and product categories, then
                  quote the requirement you describe. You keep the customer
                  relationship and the installation; we handle the sourcing
                  conversation.
                </p>
              </Reveal>
              <Reveal delay={220}>
                <p>
                  Our customers are dealers and distributors buying for resale,
                  installers buying for rooftops, and EPC companies and
                  contractors buying for projects. The categories differ; the
                  need is the same — a clear price, on a stated timeline, without
                  five separate negotiations.
                </p>
              </Reveal>
            </div>

            <Reveal delay={160}>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-[linear-gradient(150deg,#fffbf2,#f4f1e9_70%)] p-5">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-navy-900">
                    What we do
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {whatWeDo.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-navy-800"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-line bg-white p-5">
                  <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-navy-900">
                    What we do not do
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {whatWeDont.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-muted"
                      >
                        <Close className="mt-0.5 h-3.5 w-3.5 shrink-0 text-navy-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal variant="clip" className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-line shadow-card">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/warehouse.jpg"
                  alt="Palletised solar modules stacked in a distribution warehouse"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-mesh-navy p-6 text-white">
                <p className="font-display text-[1.05rem] font-semibold">
                  Sourcing, quoting, coordinating.
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-navy-100/70">
                  Equipment supply for businesses that build and sell solar —
                  across modules, kits, pumping systems and balance of system.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y section-surface-ivory border-y border-line">
        <div className="container-page">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">How we work</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                Three principles we hold to.
              </h2>
            </Reveal>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <div className="card card-hover h-full p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-gold-300">
                    <FeatureIcon name={item.icon} />
                  </span>
                  <h3 className="mt-4 font-display text-[1.02rem] font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.87rem] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteCta
        title="Work with a sourcing partner that quotes specifics."
        body="Tell us what you are buying, for which project and by when. We will tell you what is available and on what terms."
        primaryLabel="Request Latest Price"
        secondaryHref="/bulk-procurement"
        secondaryLabel="Bulk procurement"
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", item: siteConfig.url },
          { name: "About", item: `${siteConfig.url}/about` },
        ]}
      />
    </>
  );
}
