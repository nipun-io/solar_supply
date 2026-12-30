import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimised images are immutable per URL; let browsers cache them for 31 days.
    minimumCacheTTL: 2678400,
  },
  /**
   * Canonical route structure — every navigation option has its own page:
   *
   *   /products                              (index)
   *   /solar-pv-modules
   *   /solar-kits
   *   /agricultural-solar-solutions
   *   /off-grid-solar-solutions
   *   /customized-solar-solutions
   *   /solar-accessories
   *   /bulk-procurement  ·  /about  ·  /contact
   *
   * The aliases below (older nested URLs and ad/marketing URLs) resolve
   * permanently (308) to those pages.
   */
  async redirects() {
    return [
      { source: "/solar-products", destination: "/products", permanent: true },

      // Categories that previously lived under /products/[slug]
      {
        source: "/products/solar-pv-modules",
        destination: "/solar-pv-modules",
        permanent: true,
      },
      {
        source: "/products/solar-kits",
        destination: "/solar-kits",
        permanent: true,
      },
      {
        source: "/products/agricultural-solar",
        destination: "/agricultural-solar-solutions",
        permanent: true,
      },
      {
        source: "/products/off-grid-solar",
        destination: "/off-grid-solar-solutions",
        permanent: true,
      },
      {
        source: "/products/customized-solar",
        destination: "/customized-solar-solutions",
        permanent: true,
      },
      {
        source: "/products/solar-accessories",
        destination: "/solar-accessories",
        permanent: true,
      },

      // Marketing and legacy aliases
      {
        source: "/solar-panels",
        destination: "/solar-pv-modules",
        permanent: true,
      },
      {
        source: "/solar-modules",
        destination: "/solar-pv-modules",
        permanent: true,
      },
      { source: "/solar-kit", destination: "/solar-kits", permanent: true },
      {
        source: "/on-grid-solar-kits",
        destination: "/solar-kits",
        permanent: true,
      },
      {
        source: "/agricultural-solar",
        destination: "/agricultural-solar-solutions",
        permanent: true,
      },
      {
        source: "/solar-pump-kits",
        destination: "/agricultural-solar-solutions",
        permanent: true,
      },
      {
        source: "/customized-solar",
        destination: "/customized-solar-solutions",
        permanent: true,
      },
      {
        source: "/custom-solar-kits",
        destination: "/customized-solar-solutions",
        permanent: true,
      },
      {
        source: "/off-grid-solar",
        destination: "/off-grid-solar-solutions",
        permanent: true,
      },
      {
        source: "/bulk-solar-procurement",
        destination: "/bulk-procurement",
        permanent: true,
      },
      {
        source: "/about-vasper-energy",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/request-a-quotation",
        destination: "/contact",
        permanent: true,
      },
      { source: "/request-quote", destination: "/contact", permanent: true },
      {
        source: "/request-a-quote",
        destination: "/contact",
        permanent: true,
      },
      { source: "/contact-us", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
