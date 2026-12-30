import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { BreadcrumbSchema } from "@/components/ui";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  WhatsApp,
} from "@/components/icons";
import { productCategories } from "@/lib/content";
import {
  isConfigured,
  siteConfig,
  telHref,
  whatsappHref,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Request a Solar Equipment Quotation",
  description:
    "Request a business quotation for solar PV modules, kits, agricultural pump systems and solar accessories. Share your requirement, quantity and location with Vasper Energy.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Request a solar equipment quotation | Vasper Energy",
    description:
      "Share your product requirement or project details and receive a quotation built around your quantity, specification and delivery location.",
    images: ["/og-image.png"],
  },
};

const nextSteps = [
  {
    title: "We review the requirement",
    body: "Category, quantity, specification and destination are checked so the quotation is built on the right assumptions.",
  },
  {
    title: "We check sourcing options",
    body: "Available supply is compared across suppliers, including alternatives where the exact item is constrained.",
  },
  {
    title: "You receive a quotation",
    body: "The commercial summary states availability, substitutions and dispatch terms for your requirement.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;

  const categoryMatch = productCategories.find(
    (item) => item.slug === product || item.name === product,
  );
  const directOptions = [
    "Bulk / project procurement",
    "Multiple categories",
    "Not sure yet",
  ];
  const defaultProduct =
    categoryMatch?.name ??
    (product && directOptions.includes(product) ? product : "");

  const { phone, email, whatsapp, address, city, hours } = siteConfig.contact;
  const location = isConfigured(address) ? address : city;
  const mapsHref = isConfigured(location)
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        location,
      )}`
    : null;

  return (
    <>
      <PageHero
        eyebrow="Contact & quotations"
        title="Tell us what you need to source."
        lead="Share your product requirement or project details. Our team will help you explore suitable sourcing options and prepare a quotation for your quantity and delivery location."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        aside={
          <div className="rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-gold-300">
              Business enquiries only
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-navy-100/75">
              Vasper Energy supplies the trade. Retail installation requests are
              outside what we quote.
            </p>
            <p className="mt-4 text-[0.78rem] text-navy-100/55">{hours}</p>
          </div>
        }
      />

      <section className="section-y section-surface-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div id="enquiry" className="scroll-mt-24">
            <EnquiryForm defaultProduct={defaultProduct} />
          </div>

          <aside className="space-y-4">
            <Reveal>
              <div className="card p-6">
                <h2 className="font-display text-[1.05rem] font-semibold text-navy-900">
                  What happens next
                </h2>
                <ol className="mt-4 space-y-4">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100 font-display text-[0.7rem] font-bold text-gold-700">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[0.9rem] font-semibold text-navy-900">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[0.83rem] leading-relaxed text-muted">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 border-t border-line pt-4 text-[0.76rem] leading-relaxed text-muted">
                  Response time depends on the category and specification. A
                  complete requirement gets a faster, more specific reply.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="card-navy rounded-[var(--radius-card)] p-6">
                <h2 className="font-display text-[1.05rem] font-semibold text-white">
                  Direct contact
                </h2>

                {isConfigured(phone) ||
                isConfigured(email) ||
                isConfigured(whatsapp) ? (
                  <ul className="mt-4 space-y-3 text-[0.88rem]">
                    {isConfigured(phone) ? (
                      <li>
                        <a
                          href={telHref(phone)}
                          className="inline-flex items-center gap-2 text-navy-100/85 hover:text-gold-300"
                        >
                          <Phone className="text-gold-300" />
                          {phone}
                        </a>
                      </li>
                    ) : null}
                    {isConfigured(email) ? (
                      <li>
                        <a
                          href={`mailto:${email}`}
                          className="inline-flex items-center gap-2 break-all text-navy-100/85 hover:text-gold-300"
                        >
                          <Mail className="text-gold-300" />
                          {email}
                        </a>
                      </li>
                    ) : null}
                    {isConfigured(whatsapp) ? (
                      <li>
                        <a
                          href={whatsappHref(
                            whatsapp,
                            "Hello Vasper Energy, I would like a solar equipment quotation.",
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-navy-100/85 hover:text-gold-300"
                        >
                          <WhatsApp className="text-gold-300" />
                          WhatsApp business enquiry
                        </a>
                      </li>
                    ) : null}
                  </ul>
                ) : (
                  <div className="mt-3 rounded-lg border border-dashed border-white/25 bg-white/5 p-4">
                    <p className="text-[0.8rem] font-semibold text-white">
                      Business contact details are not published yet.
                    </p>
                    <p className="mt-1 text-[0.79rem] leading-relaxed text-navy-100/65">
                      Add the phone number, email address and WhatsApp number in{" "}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.72rem] text-gold-300">
                        lib/site.ts
                      </code>{" "}
                      to display them here. The quotation form above is the
                      primary enquiry route.
                    </p>
                  </div>
                )}

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-gold-300">
                    Office
                  </p>
                  <p className="mt-2 flex items-start gap-2 text-[0.85rem] leading-relaxed text-navy-100/80">
                    <MapPin className="mt-0.5 shrink-0 text-gold-300" />
                    <span>
                      {isConfigured(location)
                        ? location
                        : "Office address to be published"}
                    </span>
                  </p>
                  {mapsHref ? (
                    <a
                      href={mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-arrow mt-3 !text-[0.8rem] !text-gold-300 hover:!text-white"
                    >
                      Get directions
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                  <p className="mt-3 text-[0.78rem] text-navy-100/55">{hours}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="rounded-xl border border-gold-300/70 bg-[linear-gradient(145deg,#fff8e8_0%,#fff1d2_58%,#f6e4bd_100%)] p-6 shadow-card">
                <p className="eyebrow">Faster quoting</p>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-navy-800">
                  Know the category and quantity already? Send it directly and
                  we will skip the discovery questions.
                </p>
                <Link
                  href="/products"
                  className="link-arrow mt-4"
                >
                  Browse product categories
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <BreadcrumbSchema
        items={[
          { name: "Home", item: siteConfig.url },
          { name: "Contact", item: `${siteConfig.url}/contact` },
        ]}
      />
    </>
  );
}
