import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { Breadcrumbs } from "@/components/ui";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
  aside?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  aside,
}: PageHeroProps) {
  return (
    <section className="bg-mesh-navy relative overflow-hidden text-white">
      <div
        className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(to_right,rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(90%_100%_at_80%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(242,198,111,0.45),transparent)]"
        aria-hidden="true"
      />

      <div className="container-page relative pb-10 pt-[calc(var(--nav-offset)+1.5rem)] sm:pb-14 sm:pt-[calc(var(--nav-offset)+2rem)] lg:pb-16 lg:pt-[calc(var(--nav-offset)+2.25rem)]">
        <Breadcrumbs items={crumbs} />

        <div className="mt-7 grid gap-9 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow-on-dark">{eyebrow}</p>
            </Reveal>
            <Reveal delay={70}>
              <h1 className="display-lg mt-4 max-w-2xl text-white">{title}</h1>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-navy-100/75">
                {lead}
              </div>
            </Reveal>
            {children ? (
              <Reveal delay={210}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {children}
                </div>
              </Reveal>
            ) : null}
          </div>
          {aside ? <div className="lg:pb-1">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
