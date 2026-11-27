import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  onDark = false,
  className = "",
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow ? (
        <Reveal as="p">
          <span
            className={`eyebrow ${onDark ? "eyebrow-on-dark" : ""} ${
              align === "center" ? "eyebrow-plain" : ""
            }`}
          >
            {eyebrow}
          </span>
        </Reveal>
      ) : null}
      <Reveal delay={60}>
        <Heading
          className={`${onDark ? "text-white" : "text-navy-900"} ${
            Heading === "h1" ? "display-xl" : "display-lg"
          } mt-4`}
        >
          {title}
        </Heading>
      </Reveal>
      {body ? (
        <Reveal delay={130}>
          <div
            className={`lead mt-4 ${onDark ? "text-navy-100/75" : ""}`}
          >
            {body}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}

export function CtaButton({
  href,
  children,
  variant = "gold",
  className = "",
  withArrow = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "navy" | "outline" | "outline-light";
  className?: string;
  withArrow?: boolean;
}) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      {children}
      {withArrow ? <ArrowRight className="btn-arrow" /> : null}
    </Link>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.76rem] text-navy-100/60">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-gold-300">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; item: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
