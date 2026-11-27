import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ArrowUpRight, Mail, MapPin, Phone, WhatsApp } from "@/components/icons";
import {
  productCategories,
  productPath,
  statSources,
} from "@/lib/content";
import {
  isConfigured,
  siteConfig,
  telHref,
  whatsappHref,
} from "@/lib/site";

const companyLinks = [
  { label: "About Vasper Energy", href: "/about" },
  { label: "Bulk procurement", href: "/bulk-procurement" },
  { label: "Request a quotation", href: "/contact" },
  { label: "Solar equipment FAQ", href: "/#faq" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { phone, email, whatsapp, city, address, hours } = siteConfig.contact;

  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#0b142b_0%,#091227_55%,#060d1d_100%)] text-navy-100/75">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(231,163,48,0.5),rgba(30,132,194,0.4),transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/3 h-64 w-[42rem] rounded-full bg-gold-500/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page">
        <div className="relative grid gap-12 border-b border-white/10 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1.15fr] lg:gap-10 lg:py-16">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-[0.88rem] leading-relaxed">
              Vasper Energy helps solar businesses source equipment through
              competitive quotations, aggregated supplier options and
              customized procurement support.
            </p>
            <p className="mt-4 max-w-xs text-[0.8rem] leading-relaxed text-navy-100/55">
              B2B supply only. Specifications, pricing and availability are
              confirmed per quotation.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white">
              Products
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.86rem]">
              {productCategories.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={productPath(product.slug)}
                    className="transition-colors hover:text-white"
                  >
                    {product.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-[0.86rem]">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-white">
              Business enquiries
            </h2>
            <ul className="mt-4 space-y-3 text-[0.86rem]">
              {isConfigured(phone) ? (
                <li>
                  <a
                    href={telHref(phone)}
                    className="inline-flex items-start gap-2 transition-colors hover:text-white"
                  >
                    <Phone className="mt-0.5 shrink-0 text-gold-300" />
                    <span>{phone}</span>
                  </a>
                </li>
              ) : (
                <li className="flex items-start gap-2 text-navy-100/55">
                  <Phone className="mt-0.5 shrink-0 text-gold-300/70" />
                  <span>Phone — to be published</span>
                </li>
              )}

              {isConfigured(email) ? (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-start gap-2 break-all transition-colors hover:text-white"
                  >
                    <Mail className="mt-0.5 shrink-0 text-gold-300" />
                    <span>{email}</span>
                  </a>
                </li>
              ) : (
                <li className="flex items-start gap-2 text-navy-100/55">
                  <Mail className="mt-0.5 shrink-0 text-gold-300/70" />
                  <span>Email — to be published</span>
                </li>
              )}

              {isConfigured(whatsapp) ? (
                <li>
                  <a
                    href={whatsappHref(
                      whatsapp,
                      "Hello Vasper Energy, I would like a quotation for solar equipment.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 transition-colors hover:text-white"
                  >
                    <WhatsApp className="mt-0.5 shrink-0 text-gold-300" />
                    <span>WhatsApp enquiry</span>
                  </a>
                </li>
              ) : null}

              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 shrink-0 text-gold-300/80" />
                <span className="text-navy-100/60">
                  {isConfigured(address)
                    ? address
                    : isConfigured(city)
                      ? city
                      : "Office address — to be published"}
                </span>
              </li>
              <li className="text-[0.78rem] text-navy-100/45">{hours}</li>
            </ul>

            <Link
              href="/contact"
              className="btn btn-gold btn-sm mt-5 w-full sm:w-auto"
            >
              Request Latest Price
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-8 text-[0.73rem] leading-relaxed text-navy-100/45 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p>
              © {year} {siteConfig.name}. All rights reserved. Product
              categories, availability and commercial terms are confirmed at
              the time of quotation.
            </p>
            <p>
              Market statistics are reproduced from the sources below and are
              reported for the periods stated — they are not Vasper Energy
              performance claims.
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {statSources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-white/20 underline-offset-2 transition-colors hover:text-white/80"
                  >
                    {source.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="lg:text-right">
            Sourcing &amp; distribution · India
            <br />
            Built for solar dealers, installers, EPCs and contractors.
          </p>
        </div>
      </div>
    </footer>
  );
}
