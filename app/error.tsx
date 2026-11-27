"use client";

import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-[linear-gradient(180deg,#f8f5ee_0%,#efece4_60%,#fbfaf6_100%)] pt-[var(--nav-offset)]">
      <div className="container-page flex min-h-[60vh] flex-col justify-center py-16">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display-lg mt-4 max-w-xl text-navy-900">
          This page couldn&apos;t load.
        </h1>
        <p className="lead mt-4 max-w-lg">
          The request failed before the page finished rendering. Try again, or
          send your equipment requirement directly.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={reset} className="btn btn-gold">
            Try again
          </button>
          <Link href="/" className="btn btn-outline">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-outline">
            Request a quotation
            <ArrowRight className="btn-arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
