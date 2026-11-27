import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Plus } from "@/components/icons";
import { faqs } from "@/lib/content";

export function FaqSection() {
  return (
    <section
      className="section-y section-surface-ivory"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="eyebrow">Questions</p>
          </Reveal>
          <Reveal delay={60}>
            <h2 id="faq-heading" className="display-lg mt-4 text-navy-900">
              Answers before you enquire.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted">
              If your question is about a specific category, quantity or project,
              a short enquiry is faster than a general answer.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-6 rounded-xl border border-line bg-white p-5">
              <p className="font-display text-[0.95rem] font-semibold text-navy-900">
                Still deciding?
              </p>
              <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted">
                Send the requirement you are working on. A quotation is the
                clearest way to compare options.
              </p>
              <Link href="/contact" className="btn btn-navy btn-sm mt-4">
                Request Latest Price
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq, index) => (
            <Reveal key={faq.q} delay={index * 40}>
              <details className="faq-item group py-1" name="vasper-faq">
                <summary className="flex items-start justify-between gap-5 py-5 text-left">
                  <h3 className="text-[0.98rem] font-semibold text-navy-800 transition-colors group-hover:text-navy-900">
                    {faq.q}
                  </h3>
                  <span className="faq-icon mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-white text-navy-700">
                    <Plus />
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-10 text-[0.9rem] leading-relaxed text-muted">
                  {faq.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
