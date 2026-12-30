import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Check } from "@/components/icons";

const assurancePoints = [
  "Quotation against your quantity",
  "DCR and Non-DCR module options",
  "Kits and balance of system",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f8f5ee_0%,#efece4_44%,#f6f2e8_100%)] pt-[var(--nav-offset)]">
      <div className="hero-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(to_top,#f6f2e8,rgba(246,242,232,0))]"
        aria-hidden="true"
      />
      <div
        className="grid-lines absolute inset-0 opacity-70 [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-page relative grid gap-12 pb-16 pt-9 sm:pt-12 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:gap-12 lg:pb-24 lg:pt-16">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-navy-900/12 bg-white/80 px-3.5 py-1.5 text-[0.73rem] font-semibold tracking-wide text-navy-800 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              B2B solar sourcing &amp; distribution · India
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="display-xl mt-6 text-navy-900">
              Solar procurement,{" "}
              <span className="relative inline-block whitespace-nowrap">
                made simpler.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 12"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-gold-500"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8c60-6 132-7 296-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="lead mt-6 max-w-xl">
              Source solar equipment, explore competitive quotations, and
              procure customized solar solutions for your business. Vasper
              Energy helps solar dealers, installers and EPC companies simplify
              their sourcing process.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/contact" className="btn btn-gold">
                Request Latest Price
                <ArrowRight className="btn-arrow" />
              </Link>
              <Link href="/products" className="btn btn-outline">
                Explore Products
              </Link>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6 text-[0.82rem] text-navy-800">
              {assurancePoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-blue-500" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Layered product-marketing composition */}
        <Reveal delay={180} variant="clip" className="relative">
          <div
            className="absolute -right-4 -top-5 hidden h-32 w-32 rounded-full border border-gold-500/40 sm:block"
            aria-hidden="true"
          />
          <div className="relative rounded-[1.7rem] bg-[linear-gradient(150deg,#22345c_0%,#111c3b_45%,#0b142b_100%)] p-2.5 shadow-float ring-1 ring-white/10 sm:p-3">
            <div className="relative overflow-hidden rounded-[1.15rem]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/pv-modules.jpg"
                  alt="Solar PV modules mounted on aluminium racks at an outdoor installation"
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,#0b142b_0%,rgba(11,20,43,0.55)_28%,rgba(11,20,43,0.05)_60%,transparent_100%)]" />
              </div>
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-navy-950/70 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-300 backdrop-blur">
                  Sourcing desk
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-semibold text-navy-900">
                  Qty · Terms · Dispatch
                </span>
              </div>
            </div>

            {/* Quotation preview panel */}
            <div className="relative z-10 -mt-16 mx-1 rounded-xl border border-line bg-white p-4 shadow-card sm:-mt-20 sm:mx-3 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-[0.92rem] font-semibold text-navy-900">
                    Requirement summary
                  </p>
                  <p className="mt-0.5 text-[0.7rem] text-muted">
                    Illustrative enquiry format
                  </p>
                </div>
                <span className="rounded-full bg-gold-50 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-gold-800 ring-1 ring-gold-300/60">
                  B2B quote
                </span>
              </div>

              <dl className="mt-4 space-y-2.5 text-[0.78rem]">
                {[
                  ["Category", "DCR PV modules"],
                  ["Quantity", "1,200 modules"],
                  ["Delivery", "Jaipur, Rajasthan"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-3"
                  >
                    <dt className="text-muted">{label}</dt>
                    <span
                      aria-hidden="true"
                      className="mb-1 flex-1 border-b border-dashed border-line"
                    />
                    <dd className="font-semibold text-navy-900">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-lg bg-[linear-gradient(90deg,#f5f7fb,#fff8e8)] px-3 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-navy-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  Quotation prepared for review
                </span>
                <span className="text-[0.66rem] text-muted">Sample</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-2.5 pb-1.5 pt-3 text-[0.68rem] text-navy-100/60">
              <span>Multiple supplier options</span>
              <span className="text-gold-300">Bulk &amp; project quantities</span>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-card md:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M3 17V9m5 8V5m5 12v-6m5 6V7" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-[0.72rem] leading-tight text-navy-800">
              <span className="block font-semibold">Six product categories</span>
              <span className="block text-muted">One procurement channel</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
