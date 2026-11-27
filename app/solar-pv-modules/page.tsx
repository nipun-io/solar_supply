import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/ProductDetail";
import { getProduct } from "@/lib/content";
import { productMetadata } from "@/lib/productMeta";

const slug = "solar-pv-modules";

export const metadata: Metadata = productMetadata(slug);

export default function SolarPvModulesPage() {
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
