import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import {
  productCategories,
  productPath,
  type ProductCategory,
} from "@/lib/content";

export function ProductCard({
  product,
  featured = false,
  delay = 0,
}: {
  product: ProductCategory;
  featured?: boolean;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={`${
        featured ? "sm:col-span-2" : ""
      } h-full`}
    >
      <article className="card card-hover group flex h-full flex-col overflow-hidden">
        <Link
          href={productPath(product.slug)}
          className={`relative block overflow-hidden ${
            featured ? "aspect-[16/9] sm:aspect-[2.2/1]" : "aspect-[16/10]"
          }`}
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 58vw, 100vw"
                : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent opacity-70" />
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
            {product.chips.slice(0, featured ? 3 : 2).map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-white/92 px-2.5 py-1 text-[0.66rem] font-semibold text-navy-900 backdrop-blur"
              >
                {chip}
              </span>
            ))}
          </div>
        </Link>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[1.12rem] font-semibold leading-snug text-navy-900">
              <Link
                href={productPath(product.slug)}
                className="transition-colors hover:text-blue-700"
              >
                {product.name}
              </Link>
            </h3>
            <span className="mt-1 text-navy-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 flex-1 text-[0.88rem] leading-relaxed text-muted">
            {product.summary}
          </p>
          <Link
            href={productPath(product.slug)}
            className="link-arrow mt-5 !text-[0.82rem]"
          >
            Category details
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

export function ProductGrid() {
  return (
    <section
      className="section-y section-surface-light"
      id="products"
      aria-labelledby="products-heading"
    >
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Product categories</p>
            </Reveal>
            <Reveal delay={60}>
              <h2 id="products-heading" className="display-lg mt-4 text-navy-900">
                Equipment for every stage of a solar project.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead mt-4">
                Modules, complete kits and balance of system — sourced as one
                requirement, or quoted line by line if that is what your project
                needs.
              </p>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <Link href="/products" className="btn btn-outline">
              All products
              <ArrowRight className="btn-arrow" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {productCategories.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              featured={index === 0}
              delay={(index % 3) * 80}
            />
          ))}
        </div>

        <Reveal className="mt-6">
          <div className="bg-mesh-navy relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl p-6 shadow-float ring-1 ring-white/10 sm:flex-row sm:items-center sm:p-7">
            <div
              className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full bg-gold-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-10 h-48 w-48 rounded-full bg-blue-500/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative">
              <h3 className="font-display text-[1.1rem] font-semibold text-white">
                Need a combination that isn&apos;t listed?
              </h3>
              <p className="mt-1 max-w-xl text-[0.88rem] text-navy-100/70">
                Send your bill of materials and we will source the matching
                components across categories.
              </p>
            </div>
            <Link
              href="/customized-solar-solutions"
              className="btn btn-gold btn-sm relative shrink-0"
            >
              Customized kits
              <ArrowRight className="btn-arrow h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
