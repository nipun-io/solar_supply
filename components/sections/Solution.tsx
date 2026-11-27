import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";
import { ArrowRight, Check } from "@/components/icons";
import { processSteps } from "@/lib/content";

const sourcingInputs = [
  "Product category",
  "Specification or BOM",
  "Quantity",
  "Delivery location",
  "Dispatch timeline",
];

export function Solution() {
  return (
    <section
      className="section-y section-surface-ivory border-y border-line"
      aria-labelledby="solution-heading"
    >
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="How Vasper Energy works"
            title={
              <span id="solution-heading">
                Simplify your solar equipment procurement.
              </span>
            }
            body="One requirement, one channel. We turn a scattered sourcing exercise into a quotation you can compare and act on."
          />
          <Reveal delay={180}>
            <Link href="/contact" className="link-arrow shrink-0">
              Start a requirement
              <ArrowRight />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <ol className="grid gap-4 sm:grid-cols-2">
            {processSteps.map((step, index) => (
              <Reveal
                as="li"
                key={step.step}
                delay={index * 80}
                className="card card-hover relative overflow-hidden p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-4 font-display text-[4.5rem] font-semibold leading-none text-navy-900/[0.055]"
                >
                  {step.step}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 font-display text-[0.72rem] font-semibold text-gold-300">
                  {step.step}
                </span>
                <h3 className="mt-4 text-[1.02rem] font-semibold text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={120} className="relative">
            <div className="bg-mesh-navy h-full rounded-2xl p-6 text-white shadow-card ring-1 ring-white/10 sm:p-7">
              <p className="eyebrow eyebrow-on-dark">Before we quote</p>
              <h3 className="mt-3 font-display text-[1.22rem] font-semibold leading-snug">
                A useful quotation starts with five details.
              </h3>
              <ul className="mt-5 space-y-3">
                {sourcingInputs.map((input) => (
                  <li
                    key={input}
                    className="flex items-center gap-2.5 border-b border-white/10 pb-3 text-[0.86rem] text-navy-100/85 last:border-0 last:pb-0"
                  >
                    <Check className="h-4 w-4 shrink-0 text-gold-300" />
                    {input}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.76rem] leading-relaxed text-navy-100/55">
                Availability, lead time and commercial terms are confirmed with
                the quotation — not assumed upfront.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
