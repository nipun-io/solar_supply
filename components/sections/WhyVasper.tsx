import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";
import { ArrowRight, FeatureIcon } from "@/components/icons";
import { buyerRoles, valueProps } from "@/lib/content";

export function WhyVasper() {
  return (
    <section
      className="section-y section-surface-ivory"
      aria-labelledby="why-heading"
    >
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Why Vasper Energy"
              title={
                <span id="why-heading">
                  A smarter sourcing partner for solar businesses.
                </span>
              }
              body="We are not a marketplace and not an installer. We are the procurement desk that finds, compares and quotes solar equipment for the trade."
            />

            <Reveal delay={200}>
              <div className="mt-8 rounded-xl border border-line bg-white p-5 shadow-xs">
                <p className="font-display text-[0.95rem] font-semibold text-navy-900">
                  What we will not claim
                </p>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                  Lowest price, guaranteed delivery or verified supplier
                  rankings. Sourcing outcomes depend on category, quantity and
                  availability — so we quote specifics and state the terms.
                </p>
              </div>
            </Reveal>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {valueProps.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={(index % 2) * 70 + 40}
                className="card card-hover group p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-blue-700 transition-colors duration-300 group-hover:bg-navy-900 group-hover:text-gold-300">
                  <FeatureIcon name={item.icon} />
                </span>
                <h3 className="mt-4 font-display text-[1rem] font-semibold leading-snug text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-[1.35rem] font-semibold text-navy-900">
              Built around how solar businesses actually buy
            </h3>
            <p className="max-w-md text-[0.86rem] text-muted">
              Different people in the same purchase need different information.
              Start where your question sits.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {buyerRoles.map((role, index) => (
              <Reveal key={role.role} delay={index * 80}>
                <div className="flex h-full flex-col rounded-xl border border-line bg-white p-5">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-blue-700">
                    {role.role}
                  </p>
                  <p className="mt-2 font-display text-[0.98rem] font-semibold text-navy-900">
                    {role.need}
                  </p>
                  <p className="mt-2 flex-1 text-[0.84rem] leading-relaxed text-muted">
                    {role.body}
                  </p>
                  <Link
                    href={role.href}
                    className="link-arrow mt-4 !text-[0.8rem]"
                  >
                    {role.linkLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
