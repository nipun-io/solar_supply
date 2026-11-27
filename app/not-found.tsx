import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { productCategories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="bg-[linear-gradient(180deg,#f8f5ee_0%,#efece4_60%,#fbfaf6_100%)] pt-[var(--nav-offset)]">
      <div className="container-page flex min-h-[65vh] flex-col justify-center py-16">
        <p className="eyebrow">404</p>
        <h1 className="display-lg mt-4 max-w-xl text-navy-900">
          That page isn&apos;t here.
        </h1>
        <p className="lead mt-4 max-w-lg">
          The link may have changed. Start from the product categories or send us
          your requirement directly.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-gold">
            Back to home
            <ArrowRight className="btn-arrow" />
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Request a quotation
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6 text-[0.85rem]">
          {productCategories.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/${product.slug}`}
                className="text-navy-800 underline decoration-line underline-offset-4 hover:text-blue-700"
              >
                {product.navLabel}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
