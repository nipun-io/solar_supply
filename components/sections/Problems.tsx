import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/ui";
import { customerProblems } from "@/lib/content";

export function Problems() {
  return (
    <section
      className="section-y section-surface-light relative"
      aria-labelledby="problems-heading"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="The procurement reality"
            title={
              <span id="problems-heading">
                Solar procurement shouldn&apos;t slow your business down.
              </span>
            }
            body="Equipment sourcing is not the work you set out to do — it is the work that stands between you and the project. These are the friction points we hear from solar businesses."
          />
          <Reveal delay={200}>
            <div className="mt-8 rounded-xl border border-line bg-[linear-gradient(140deg,#fff8e8,#f3f0e7_70%)] p-5">
              <p className="text-[0.86rem] leading-relaxed text-navy-800">
                <span className="font-semibold text-navy-900">
                  What usually happens:
                </span>{" "}
                five suppliers, three quotation formats, two weeks of follow-up,
                and one component still missing on dispatch day.
              </p>
            </div>
          </Reveal>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {customerProblems.map((problem, index) => (
            <Reveal
              as="li"
              key={problem.title}
              delay={index * 70}
              className="group grid gap-2 py-6 sm:grid-cols-[auto_1fr] sm:gap-6"
            >
              <span className="font-display text-[0.78rem] font-semibold text-gold-600 sm:pt-1.5">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[1.08rem] font-semibold text-navy-900">
                  {problem.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-[0.92rem] leading-relaxed text-muted">
                  {problem.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
