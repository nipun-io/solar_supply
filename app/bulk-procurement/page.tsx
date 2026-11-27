import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { BreadcrumbSchema } from "@/components/ui";
import { ArrowRight, Check, FeatureIcon } from "@/components/icons";
import { processSteps } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bulk Solar Procurement for Dealers, EPCs & Projects",
  description:
    "Bulk solar panel and equipment procurement through Vasper Energy. Share quantities, specifications and delivery schedules to receive a competitive quotation for dealer and project-scale requirements.",
  alternates: { canonical: "/bulk-procurement" },
  openGraph: {
    url: "/bulk-procurement",
    title: "Bulk solar procurement, quoted as one requirement | Vasper Energy",
    description:
      "Bulk and project-scale solar equipment sourcing for dealers, distributors, installers and EPC companies in India.",
    images: ["/images/warehouse.jpg"],
  },
};

const volumeBenefits = [
  {
    icon: "bulk",
    title: "Quantity-based quotations",
    body: "Unit pricing is prepared for the volume you specify — pallet quantities, container loads or project-wise dispatch — rather than a single retail rate.",
  },
  {
    icon: "layers",
    title: "Mixed bills of materials",
    body: "Modules, inverters, structures, cabling and protection quoted together, so one purchase covers the whole requirement.",
  },
  {
    icon: "document",
    title: "Terms stated before commitment",
    body: "Availability, substitutions, packing and dispatch details are written into the quotation instead of being settled after the order.",
  },
  {
    icon: "handshake",
    title: "Repeat and phased supply",
    body: "Projects that dispatch in stages can be quoted as a schedule, and dealers with steady volumes can request standing quotations.",
  },
];

const quoteInputs = [
  {
    detail: "Quantity per line item",
    why: "Unit pricing, packing and dispatch planning all follow the quantity.",
  },
  {
    detail: "Specification and module category",
    why: "DCR and Non-DCR modules come from different eligible supply sets, so this changes the options we can quote.",
  },
  {
    detail: "Delivery city or project site",
    why: "Freight, transit time and unloading arrangements are location-specific.",
  },
  {
    detail: "Required dispatch schedule",
    why: "A single dispatch or a phased schedule determines what is confirmed as available.",
  },
  {
    detail: "Documentation needs",
    why: "Invoices, dispatch documents and warranty paperwork are handled differently for project supply.",
  },
];

export default function BulkProcurementPage() {
  return (
    <>
      <PageHero
        eyebrow="Bulk procurement"
        title="Bulk solar procurement, quoted as one requirement."
        lead="Dealer volumes, container loads and project-scale bills of materials are quoted as their own brief — with quantity, availability and dispatch terms stated in the commercial summary."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Bulk Procurement" },
        ]}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-300">
              Bulk brief checklist
            </p>
            <ul className="mt-3 space-y-2 text-[0.83rem] text-navy-100/80">
              {["Quantity per item", "Specification or BOM", "Delivery locations", "Dispatch schedule"].map(
                (item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        }
      >
        <Link href="#bulk-enquiry" className="btn btn-gold">
          Start a bulk enquiry
          <ArrowRight className="btn-arrow" />
        </Link>
        <Link href="/products" className="btn btn-outline-light">
          Product categories
        </Link>
      </PageHero>

      <section className="section-y section-surface-light">
        <div className="container-page">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Built for volume</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                What bulk procurement changes.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead mt-4">
                Volume shifts the conversation from list price to sourcing
                options. The more precisely the requirement is described, the
                more useful the quotation.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {volumeBenefits.map((item, index) => (
              <Reveal key={item.title} delay={(index % 2) * 70}>
                <div className="card card-hover h-full p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-blue-700">
                    <FeatureIcon name={item.icon} />
                  </span>
                  <h3 className="mt-4 font-display text-[1.02rem] font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y section-surface-ivory border-y border-line">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="eyebrow">Before we quote</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                What a bulk brief needs to include.
              </h2>
            </Reveal>

            <div className="mt-7 overflow-hidden rounded-xl border border-line bg-white">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Information required for a bulk solar procurement quotation
                </caption>
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th
                      scope="col"
                      className="px-4 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.1em]"
                    >
                      Detail
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.1em]"
                    >
                      Why it matters
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {quoteInputs.map((row) => (
                    <tr key={row.detail} className="align-top">
                      <th
                        scope="row"
                        className="w-[40%] px-4 py-3.5 text-[0.84rem] font-semibold text-navy-900"
                      >
                        {row.detail}
                      </th>
                      <td className="px-4 py-3.5 text-[0.84rem] leading-relaxed text-muted">
                        {row.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Reveal delay={80}>
              <p className="mt-4 text-[0.78rem] leading-relaxed text-muted">
                Quotations are issued after a sourcing review. Availability,
                brands and lead times are confirmed at that point and are not
                guaranteed by submitting an enquiry.
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="eyebrow">The process</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                From brief to dispatch.
              </h2>
            </Reveal>

            <ol className="mt-7 space-y-3">
              {processSteps.map((step, index) => (
                <Reveal
                  as="li"
                  key={step.step}
                  delay={index * 70}
                  className="flex gap-4 rounded-xl border border-line bg-white p-5"
                >
                  <span className="font-display text-[0.8rem] font-semibold text-gold-600">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-display text-[0.98rem] font-semibold text-navy-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={120}>
              <div className="mt-5 rounded-xl border border-navy-900/10 bg-white p-5">
                <p className="font-display text-[0.95rem] font-semibold text-navy-900">
                  Repeat supply
                </p>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                  Dealers and installers with recurring requirements can share a
                  standard specification once and request quotations against it
                  as volumes change.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="bulk-enquiry"
        className="section-y section-surface-light scroll-mt-24"
      >
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="eyebrow">Bulk enquiry</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="display-lg mt-4 text-navy-900">
                Send the volume, we will send the options.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead mt-4 max-w-md">
                Use the form to describe the requirement. If you work from a
                spreadsheet or a project bill of materials, include a summary in
                the project details field and we will follow up for the file.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <ul className="mt-7 space-y-3">
                {[
                  "Dealer, distributor and wholesaler quantities",
                  "Project-wise dispatch schedules",
                  "Mixed-category bills of materials",
                  "Customized kits and non-standard combinations",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.88rem] text-navy-800"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <EnquiryForm defaultProduct="Bulk / project procurement" />
        </div>
      </section>

      <QuoteCta
        title="Need a sourcing partner for a project pipeline?"
        body="Share the categories and quantities you expect to buy across the next few projects. We will structure the sourcing discussion around your actual pipeline."
        primaryLabel="Request Latest Price"
        secondaryHref="/about"
        secondaryLabel="About Vasper Energy"
        points={[
          "Project-scale and phased requirements",
          "Multiple categories under one quotation",
          "Terms confirmed in writing before dispatch",
        ]}
      />

      <BreadcrumbSchema
        items={[
          { name: "Home", item: siteConfig.url },
          {
            name: "Bulk Procurement",
            item: `${siteConfig.url}/bulk-procurement`,
          },
        ]}
      />
    </>
  );
}
