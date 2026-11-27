/**
 * Central business configuration.
 *
 * Contact details are the business's published details. Every contact UI
 * element checks `isConfigured()`, so any value left empty renders a clearly
 * marked placeholder instead of an invented phone number or email address.
 */

export const siteConfig = {
  name: "Vasper Energy",
  /** Replace with the production domain before launch (used by canonicals, sitemap, OG tags). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.vasperenergy.com",
  shortDescription:
    "B2B solar equipment sourcing and distribution for dealers, installers, EPC companies and project contractors in India.",
  contact: {
    phone: "+91 63944 97098",
    email: "nipunjain899@gmail.com",
    // Digits only, with country code, format example: "919876543210"
    whatsapp: "",
    address:
      "Jain Medicals, SN Towers, Kodickikkanhalli Main Rd, Bommanahalli, Bangalore, 560068",
    city: "Bangalore",
    hours: "Monday to Saturday, 10:00–18:00 IST",
  },
} as const;

/** True only when a real (non-placeholder) value has been configured. */
export function isConfigured(value: string | undefined | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !/x{3,}|placeholder|your[-_ ]?/i.test(trimmed);
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function whatsappHref(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(
    message,
  )}`;
}

export const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Bulk Procurement", href: "/bulk-procurement" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
