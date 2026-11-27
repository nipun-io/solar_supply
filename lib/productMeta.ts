import type { Metadata } from "next";
import { getProduct, productPath } from "@/lib/content";

/** Page metadata for a category's own top-level route. */
export function productMetadata(slug: string): Metadata {
  const product = getProduct(slug);
  if (!product) return {};
  const path = productPath(product.slug);

  return {
    title: product.seo.title,
    description: product.seo.description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: product.seo.title,
      description: product.seo.description,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}
