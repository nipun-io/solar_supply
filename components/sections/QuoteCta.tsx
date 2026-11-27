import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Check, WhatsApp } from "@/components/icons";
import {
  isConfigured,
  siteConfig,
  whatsappHref,
} from "@/lib/site";

type QuoteCtaProps = {
  eyebrow?: string;
  title?: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  points?: string[];
};

export function QuoteCta({
  eyebrow = "Business enquiry",
  title = "Looking for competitive solar equipment pricing?",
  body = "Share your product requirement or project details. Our team will help you explore suitable sourcing options.",
  primaryHref = "/contact",
  primaryLabel = "Get a Business Quotation",
  secondaryHref = "/products",
  secondaryLabel = "Browse product categories",
  points = [
    "Quotation against your quantity and specification",
    "Multiple categories in one enquiry",
    "Bulk and project requirements welcome",
  ],
}: QuoteCtaProps) {
  return (
    <section className="section-y section-surface-light" aria-labelledby="quote-cta-heading">
      <div className="container-page">
        <Reveal>
          <div className="bg-mesh-navy relative overflow-hidden rounded-[1.75rem] px-6 py-10 shadow-float ring-1 ring-white/10 sm:px-10 sm:py-12 lg:px-14">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold-500/30"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(30rem_18rem_at_88%_0%,rgba(231,163,48,0.22),transparent_65%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-32 right-16 h-64 w-64 rounded-full bg-blue-500/10 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <p className="eyebrow eyebrow-on-dark">{eyebrow}</p>
                <h2
                  id="quote-cta-heading"
                  className="display-md mt-4 max-w-xl text-white"
                >
                  {title}
                </h2>
                <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-navy-100/70">
                  {body}
                </p>

                <ul className="mt-6 flex flex-col gap-2.5">
                  {points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[0.86rem] text-navy-100/85"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 lg:items-stretch">
                <Link href={primaryHref} className="btn btn-gold w-full">
                  {primaryLabel}
                  <ArrowRight className="btn-arrow" />
                </Link>
                <Link
                  href={secondaryHref}
                  className="btn btn-outline-light w-full"
                >
                  {secondaryLabel}
                </Link>
                {isConfigured(siteConfig.contact.whatsapp) ? (
                  <a
                    href={whatsappHref(
                      siteConfig.contact.whatsapp,
                      "Hello Vasper Energy, I would like to discuss a solar equipment requirement.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light w-full"
                  >
                    <WhatsApp />
                    Enquire on WhatsApp
                  </a>
                ) : null}
                <p className="mt-1 text-[0.72rem] leading-relaxed text-navy-100/45">
                  No published price list. Commercial terms are quoted against
                  your actual requirement.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
