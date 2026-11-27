import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { ArrowUpRight } from "@/components/icons";
import { marketStats, statSources } from "@/lib/content";

export function Market() {
  return (
    <section
      className="bg-mesh-navy relative overflow-hidden text-white"
      aria-labelledby="market-heading"
    >
      <div
        className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(80%_70%_at_20%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-gold-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page section-y relative">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">Market context</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="market-heading" className="display-lg mt-4 text-white">
                India is adding solar capacity at project speed.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-4 max-w-lg text-[1rem] leading-relaxed text-navy-100/70">
                Demand for modules, kits and balance of system follows installed
                capacity. These are the published national figures — the context
                in which your procurement decisions are being made.
              </p>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="text-[0.84rem] leading-relaxed text-navy-100/55 lg:text-right">
              Reporting periods differ by source and are stated with each figure.
              Installed capacity is not the same as generation or manufacturing
              capacity.
            </p>
          </Reveal>
        </div>

        <dl className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {marketStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 90}>
              <div className="border-t border-white/15 pt-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <p className="font-display text-[2.1rem] font-semibold leading-none tracking-tight text-gold-300 sm:text-[2.4rem]">
                    <CountUp value={stat.value} decimals={stat.decimals} />
                    <span className="text-[1.05rem] font-medium text-gold-300/90">
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="mt-3 text-[0.86rem] font-medium leading-snug text-white">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-[0.75rem] leading-relaxed text-navy-100/55">
                    {stat.period}
                  </p>
                  <a
                    href={stat.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[0.72rem] text-blue-300 underline decoration-white/25 underline-offset-2 hover:text-white"
                  >
                    {stat.source}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <Reveal delay={120}>
          <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-[0.72rem] text-navy-100/50 md:flex-row md:items-start md:justify-between">
            <p className="max-w-xl">
              Figures are reproduced from government and agency publications for
              the stated periods. They describe the Indian solar market, not
              Vasper Energy&apos;s own performance or capacity.
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
              {statSources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/20 underline-offset-2 hover:text-white/80"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
