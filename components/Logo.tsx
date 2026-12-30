import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

type LogoProps = {
  /** `light` renders the wordmark for dark surfaces (navy header/footer). */
  variant?: "dark" | "light";
  className?: string;
  href?: string;
  /** Hides the wordmark, leaving the symbol only (favicon-scale placements). */
  markOnly?: boolean;
};

/**
 * Vasper Energy lockup: the supplied symbol plus the wordmark.
 * The mark is transparent vector, so the same asset sits on white, ivory and
 * navy without a recoloured duplicate.
 */
export function Logo({
  variant = "dark",
  className = "",
  href = "/",
  markOnly = false,
}: LogoProps) {
  const onDark = variant === "light";

  return (
    <Link
      href={href}
      // Accessible name matches the visible wordmark; the mark-only variant has
      // no text, so it keeps an explicit label.
      aria-label={markOnly ? "Vasper Energy — home" : undefined}
      className={`group inline-flex items-center gap-2.5 rounded-md ${className}`}
    >
      <BrandMark
        width={markOnly ? 32 : 30}
        height={markOnly ? 32 : 36}
        className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
      />

      {markOnly ? null : (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[1.14rem] font-semibold tracking-[-0.02em] ${
              onDark ? "text-white" : "text-navy-900"
            }`}
          >
            Vasper
          </span>
          <span
            className={`mt-1 text-[0.56rem] font-bold uppercase tracking-[0.32em] ${
              onDark ? "text-gold-300" : "text-muted"
            }`}
          >
            Energy
          </span>
        </span>
      )}
    </Link>
  );
}
