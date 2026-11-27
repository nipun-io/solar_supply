"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { ChevronDown, Close, Mail, Menu, Phone } from "@/components/icons";
import { navLinks, isConfigured, siteConfig, telHref } from "@/lib/site";
import { productCategories, productPath } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLLIElement | null>(null);
  const productsButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!productsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProductsOpen(false);
        productsButtonRef.current?.focus();
      }
    };
    const onPointer = (event: MouseEvent) => {
      if (
        productsRef.current &&
        !productsRef.current.contains(event.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [productsOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navItem = (active: boolean) =>
    `relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.86rem] font-medium transition-colors duration-200 ${
      active
        ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
        : "text-white/72 hover:bg-white/8 hover:text-white"
    }`;

  const contactLinks = (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] text-navy-100/80">
      {isConfigured(siteConfig.contact.phone) ? (
        <a
          className="inline-flex items-center gap-1.5 hover:text-white"
          href={telHref(siteConfig.contact.phone)}
        >
          <Phone className="text-gold-300" />
          {siteConfig.contact.phone}
        </a>
      ) : null}
      {isConfigured(siteConfig.contact.email) ? (
        <a
          className="inline-flex items-center gap-1.5 break-all hover:text-white"
          href={`mailto:${siteConfig.contact.email}`}
        >
          <Mail className="shrink-0 text-gold-300" />
          {siteConfig.contact.email}
        </a>
      ) : null}
    </div>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-900"
      >
        Skip to content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="container-page">
          <div
            data-scrolled={scrolled}
            className={`nav-island pointer-events-auto mx-auto flex items-center gap-2 rounded-full px-3 transition-all duration-500 ease-[var(--ease-out-soft)] sm:gap-3 sm:px-4 ${
              scrolled
                ? "mt-2 h-[3.55rem] max-w-[70rem] sm:mt-2.5 sm:h-[3.7rem] sm:px-3.5"
                : "mt-2.5 h-[3.55rem] max-w-[78rem] sm:mt-4 sm:h-[4.1rem]"
            }`}
          >
            <div className="shrink-0 pl-0.5">
              <Logo variant="light" />
            </div>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="ml-1 flex items-center gap-0.5">
                <li
                  ref={productsRef}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <div className="flex items-center gap-0.5">
                    <Link
                      href="/products"
                      aria-current={
                        isActive("/products") ? "page" : undefined
                      }
                      className={navItem(isActive("/products"))}
                    >
                      Solar products
                    </Link>
                    <button
                      ref={productsButtonRef}
                      type="button"
                      aria-expanded={productsOpen}
                      aria-controls="products-menu"
                      aria-haspopup="true"
                      aria-label="Show product categories"
                      onClick={() => setProductsOpen((open) => !open)}
                      className="inline-flex h-7 w-6 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <ChevronDown
                        className={`transition-transform duration-300 ${
                          productsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <div
                    id="products-menu"
                    hidden={!productsOpen}
                    className="absolute left-0 top-full w-[34rem] pt-4"
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/60 bg-white shadow-[var(--shadow-float)]">
                      <div className="bg-[linear-gradient(120deg,#fff8e8,#ffffff_60%)] px-4 py-2.5">
                        <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-gold-700">
                          Product categories
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-0.5 p-2">
                        {productCategories.map((product) => (
                          <Link
                            key={product.slug}
                            href={productPath(product.slug)}
                            className="group rounded-xl px-3 py-2.5 transition-colors hover:bg-[linear-gradient(120deg,#fdf8ec,#f5f7fb)]"
                          >
                            <span className="block text-[0.86rem] font-semibold text-navy-900">
                              {product.name}
                            </span>
                            <span className="mt-0.5 block text-[0.74rem] leading-snug text-muted">
                              {product.tagline}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-3 bg-[linear-gradient(90deg,#f5f7fb,#fff8e8)] px-4 py-2.5">
                        <span className="text-[0.78rem] text-navy-700">
                          Not sure which category?
                        </span>
                        <Link
                          href="/products"
                          className="text-[0.78rem] font-semibold text-navy-900 underline decoration-navy-900/25 underline-offset-2 hover:text-blue-700"
                        >
                          Compare all products
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>

                {navLinks
                  .filter((link) => link.href !== "/products")
                  .map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={navItem(isActive(link.href))}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              {isConfigured(siteConfig.contact.phone) ? (
                <a
                  href={telHref(siteConfig.contact.phone)}
                  className="hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.78rem] font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white xl:inline-flex"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-300" />
                  {siteConfig.contact.phone}
                </a>
              ) : null}

              <Link
                href="/contact"
                className="btn btn-gold btn-sm hidden !rounded-full sm:inline-flex"
              >
                Request Latest Price
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors lg:hidden ${
                  mobileOpen
                    ? "border-white/25 bg-white/15 text-white"
                    : "border-white/20 text-white hover:bg-white/10"
                }`}
              >
                {mobileOpen ? <Close /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile navigation */}
          <div
            id="mobile-nav"
            hidden={!mobileOpen}
            className="pointer-events-auto mt-2 lg:hidden"
          >
            <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-[1.6rem] border border-white/12 bg-[linear-gradient(160deg,#0b142b_0%,#152346_60%,#0a1226_100%)] p-3 shadow-[var(--shadow-float)] backdrop-blur-xl">
              <nav aria-label="Mobile">
                <ul className="space-y-0.5">
                  <li>
                    <Link
                      href="/products"
                      className="block rounded-xl px-3 py-2.5 text-[0.95rem] font-medium text-white hover:bg-white/8"
                    >
                      All solar products
                    </Link>
                  </li>
                  {productCategories.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={productPath(product.slug)}
                        className="block rounded-xl px-6 py-2 text-[0.88rem] text-navy-100/75 hover:bg-white/8 hover:text-white"
                      >
                        {product.name}
                      </Link>
                    </li>
                  ))}
                  {navLinks
                    .filter((link) => link.href !== "/products")
                    .map((link) => (
                      <li key={link.href} className="pt-0.5">
                        <Link
                          href={link.href}
                          className="block rounded-xl px-3 py-2.5 text-[0.95rem] font-medium text-white hover:bg-white/8"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </nav>

              <div className="mt-3 flex flex-col gap-2.5 border-t border-white/10 pt-3">
                <Link
                  href="/contact"
                  className="btn btn-gold w-full !rounded-full"
                >
                  Request Latest Price
                </Link>
                {contactLinks}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
