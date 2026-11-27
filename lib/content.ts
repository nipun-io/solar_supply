/**
 * Business and product content for the Vasper Energy marketing site.
 *
 * All product statements describe sourcing scope and the information a buyer
 * should provide. No model numbers, wattages, certifications, prices, stock
 * levels, customer counts or supplier relationships are asserted: those are
 * confirmed per quotation. Market figures in `marketStats` are sourced and
 * dated; see `statSources`.
 */

export type ProductCategory = {
  slug: string;
  name: string;
  navLabel: string;
  tagline: string;
  summary: string;
  chips: string[];
  image: string;
  imageAlt: string;
  intro: string[];
  scope: { title: string; body: string }[];
  requirementPrompt: string[];
  seo: { title: string; description: string };
};

export const productCategories: ProductCategory[] = [
  {
    slug: "solar-pv-modules",
    name: "Solar PV Modules",
    navLabel: "Solar PV Modules",
    tagline: "DCR and Non-DCR modules, quoted to your volume",
    summary:
      "DCR and Non-DCR modules for rooftop, commercial and utility-scale requirements, sourced against your wattage class, quantity and delivery timeline.",
    chips: ["DCR", "Non-DCR", "Bulk quantities"],
    image: "/images/pv-modules.jpg",
    imageAlt:
      "Rows of monocrystalline solar modules arranged on a mounting structure",
    intro: [
      "Modules are the largest line item in most solar purchases, so the price you buy at decides the margin you can hold in your local market. Vasper Energy collects module options from multiple suppliers and returns a quotation built around the category, quantity and delivery window you specify.",
      "DCR and Non-DCR requirements are treated as separate sourcing briefs because the eligible supply base differs. Tell us which you need, and we will confirm what is available for your quantity rather than quoting a generic list price.",
    ],
    scope: [
      {
        title: "Module category",
        body: "DCR and Non-DCR modules. Cell technology, wattage class and dimensional format are confirmed against availability at the time of quotation.",
      },
      {
        title: "Quantity-led quotation",
        body: "Pricing is prepared for the volume you state — dealer pallets, container loads or project-wise dispatch schedules.",
      },
      {
        title: "Documentation",
        body: "Datasheets, warranty terms and dispatch documents are shared with the quotation where the supplier provides them.",
      },
      {
        title: "Dispatch coordination",
        body: "Delivery terms, packing and transit details are confirmed in writing before an order is placed.",
      },
    ],
    requirementPrompt: [
      "DCR or Non-DCR",
      "Wattage class and module technology you are targeting",
      "Quantity in modules or megawatts",
      "Delivery city or project site",
      "Required dispatch timeline",
    ],
    seo: {
      title: "Solar PV Module Supplier in India — DCR & Non-DCR Modules",
      description:
        "Source DCR and Non-DCR solar PV modules in bulk through Vasper Energy. Share your wattage class, quantity and delivery timeline to receive a competitive module quotation.",
    },
  },
  {
    slug: "solar-kits",
    name: "On-Grid Solar Kits",
    navLabel: "On-Grid Solar Kits",
    tagline: "Complete grid-tied component sets",
    summary:
      "Grid-tied component sets — modules, inverter, structure, cabling and protection — configured to your project requirement instead of assembled piece by piece.",
    chips: ["Residential & C&I", "Kit or components", "Custom BOM"],
    image: "/images/ongrid-kit.jpg",
    imageAlt:
      "Solar inverter, module and mounting components arranged as a grid-tied kit",
    intro: [
      "Assembling an on-grid system usually means buying modules from one supplier, an inverter from another and balance-of-system items from a third. Each order carries its own price negotiation, payment terms and dispatch date.",
      "Vasper Energy quotes on-grid kits as a single requirement, so the components arrive matched to each other and to the system size you are building. Where you already have part of the bill of materials, we quote only what is missing.",
    ],
    scope: [
      {
        title: "Kit composition",
        body: "PV modules, grid-tied inverter, mounting structure, DC and AC cabling, distribution and protection devices, connectors and earthing — confirmed as a bill of materials in the quotation.",
      },
      {
        title: "System sizes",
        body: "Residential, commercial and industrial rooftop requirements. System size, phase and mounting type are confirmed before quoting.",
      },
      {
        title: "Partial kits",
        body: "Already have modules or inverters? Send the balance-of-system list and we will quote the remaining components.",
      },
      {
        title: "Repeat dealer supply",
        body: "Dealers and installers who build the same configuration repeatedly can request repeat quotations against a saved requirement.",
      },
    ],
    requirementPrompt: [
      "System size in kW and phase",
      "Rooftop, ground-mount or hybrid structure",
      "Kit needed in full or only specific components",
      "Number of kits required",
      "Delivery location and timeline",
    ],
    seo: {
      title: "On-Grid Solar Kit Supplier for Dealers & Installers | Vasper Energy",
      description:
        "On-grid solar kits with modules, inverter, structure and balance of system quoted as one requirement. Bulk and repeat supply for solar dealers, installers and EPC teams.",
    },
  },
  {
    slug: "agricultural-solar-solutions",
    name: "Agricultural Solar Pump Kits",
    navLabel: "Agricultural Solar Pump Kits",
    tagline: "Pumping sets quoted to capacity and head",
    summary:
      "Solar pumping kits for agricultural use, quoted against the pump capacity, head and panel configuration your site actually needs.",
    chips: ["Pump kits", "Off-grid pumping", "Dealer quantities"],
    image: "/images/agri-pump.jpg",
    imageAlt:
      "Solar pump array installed beside an agricultural field with an irrigation channel",
    intro: [
      "Agricultural solar requirements are specified by the job the pump has to do: how much water, from what depth, and over what part of the day. A kit quoted without those details usually needs to be reworked.",
      "We ask for capacity, head and site conditions first, then return a configuration and a quotation that matches. Dealers and contractors supplying multiple farmers can submit grouped requirements in one enquiry.",
    ],
    scope: [
      {
        title: "Pump kit configuration",
        body: "Solar pump set, controller or variable frequency drive, module array, mounting structure, cabling and protection — quoted as a full kit or as separate line items.",
      },
      {
        title: "Sizing inputs",
        body: "Pump capacity, total head, water requirement and daily operating hours determine the array and controller specification.",
      },
      {
        title: "Grouped requirements",
        body: "Multiple pump kits for a dealer, contractor or cluster can be quoted together with a single commercial summary.",
      },
      {
        title: "Programme requirements",
        body: "Where a purchase is tied to a government agricultural programme, eligibility and specifications are set by the implementing agency. We quote against the specification you provide.",
      },
    ],
    requirementPrompt: [
      "Pump capacity (HP or kW) and total head",
      "AC or DC pump set",
      "Number of kits required",
      "Whether a structure and cabling are included",
      "Site state and delivery location",
    ],
    seo: {
      title: "Agricultural Solar Pump Kit Supplier in India | Vasper Energy",
      description:
        "Solar pump kits quoted against your capacity, head and site conditions. Kit or component supply for agricultural solar dealers, contractors and group requirements.",
    },
  },
  {
    slug: "off-grid-solar-solutions",
    name: "Off-Grid Solar Solutions",
    navLabel: "Off-Grid Solar Solutions",
    tagline: "Standalone systems with battery backup",
    summary:
      "Standalone solar systems for sites without dependable grid supply, configured around the load profile and backup hours you need.",
    chips: ["Battery-based", "Standalone", "Site-specific"],
    image: "/images/offgrid.jpg",
    imageAlt:
      "Off-grid solar system with battery bank and charge controller in a rural installation",
    intro: [
      "Off-grid systems are sized by load, not by roof area. The battery bank, controller and array have to work together across the hours when the site has no supply, and the cost of getting that wrong sits with the buyer.",
      "Share the load list and the backup hours required, and Vasper Energy will assemble a component set — modules, controller, inverter, battery and protection — with the assumptions written into the quotation.",
    ],
    scope: [
      {
        title: "Load-based sizing",
        body: "Connected load, daily consumption and required backup hours are the inputs we quote against.",
      },
      {
        title: "Component set",
        body: "Modules, charge controller, inverter, battery, mounting structure, cabling and protection, quoted together or in the combination you need.",
      },
      {
        title: "Battery options",
        body: "Battery chemistry and capacity options are presented with their trade-offs, not as a single recommendation.",
      },
      {
        title: "Spares and expansion",
        body: "Additional modules, batteries and controllers can be quoted alongside the initial system for staged rollout.",
      },
    ],
    requirementPrompt: [
      "Load list with running and peak watts",
      "Backup hours required per day",
      "Battery preference, if any",
      "Number of sites or systems",
      "Delivery location and timeline",
    ],
    seo: {
      title: "Off-Grid Solar System Supplier for Business | Vasper Energy",
      description:
        "Off-grid solar solutions sized to your load profile and backup requirement. Modules, controllers, batteries and balance of system sourced through one procurement channel.",
    },
  },
  {
    slug: "customized-solar-solutions",
    name: "Customized Solar Kits",
    navLabel: "Customized Solar Kits",
    tagline: "Built to your bill of materials",
    summary:
      "Send a bill of materials or describe the outcome you need. We source the matching combination of modules, inverters, structures and balance-of-system items.",
    chips: ["Custom BOM", "Mixed categories", "Project-specific"],
    image: "/images/custom-kit.jpg",
    imageAlt:
      "Engineer reviewing a solar bill of materials beside solar modules and components",
    intro: [
      "Project specifications rarely match an off-the-shelf kit. A customized requirement might combine a particular module format with a specific inverter rating, a non-standard structure and a list of protection components.",
      "Rather than sending you back to separate suppliers for each line, we match the requirement across categories and return one quotation with the substitutions and lead times clearly marked.",
    ],
    scope: [
      {
        title: "BOM matching",
        body: "Send your bill of materials in any readable format — spreadsheet, PDF or a written list — and we will map it to available supply.",
      },
      {
        title: "Compatibility review",
        body: "Where a requested combination is technically inconsistent, we flag it before quotation rather than supplying a mismatched set.",
      },
      {
        title: "Substitution options",
        body: "If an item is unavailable, equivalent options are presented with the difference stated so you can decide.",
      },
      {
        title: "Mixed-category quoting",
        body: "Modules, inverters, structures, cables and accessories quoted together under one commercial summary.",
      },
    ],
    requirementPrompt: [
      "Bill of materials or component list",
      "Project type and site location",
      "Quantity per line item",
      "Preferred brands, if any",
      "Required delivery schedule",
    ],
    seo: {
      title: "Customized Solar Kit Supplier for Projects | Vasper Energy",
      description:
        "Custom solar kits sourced to your bill of materials. Send project requirements and receive one quotation across modules, inverters, structures and accessories.",
    },
  },
  {
    slug: "solar-accessories",
    name: "Solar Accessories",
    navLabel: "Solar Accessories",
    tagline: "Balance of system and spares",
    summary:
      "Mounting structures, cables, connectors and protection components supplied alongside kits or as individual line items for ongoing installation work.",
    chips: ["Structures", "Cables & connectors", "Protection"],
    image: "/images/accessories.jpg",
    imageAlt:
      "Solar mounting rails, DC cables, connectors and protection components laid out on a workbench",
    intro: [
      "Accessories are small line items that delay a whole installation when they are missing. Most procurement teams end up sourcing them from a local dealer at short notice and at a premium.",
      "Vasper Energy quotes balance-of-system items on the same enquiry as the main equipment, so a project can be dispatched complete. Standing requirements for installers can be quoted as repeat supply.",
    ],
    scope: [
      {
        title: "Mounting and structure",
        body: "Rails, clamps, fasteners and structure components for rooftop and ground-mount configurations.",
      },
      {
        title: "Cabling and connectors",
        body: "DC and AC cable, connectors and junction accessories in the lengths and quantities your project needs.",
      },
      {
        title: "Protection and earthing",
        body: "Distribution boxes, isolators, surge protection and earthing kits quoted to the system design.",
      },
      {
        title: "Repeat installation supply",
        body: "Installers with steady volumes can request a standing quotation for commonly used accessories.",
      },
    ],
    requirementPrompt: [
      "Item list with quantities",
      "System size the accessories support",
      "Structure type, if applicable",
      "Whether required with a kit or separately",
      "Delivery location and frequency",
    ],
    seo: {
      title: "Solar Accessories & Balance of System Supplier | Vasper Energy",
      description:
        "Source solar mounting structures, DC cables, connectors, distribution and earthing components through one B2B procurement channel.",
    },
  },
];

export function getProduct(slug: string) {
  return productCategories.find((p) => p.slug === slug);
}

/**
 * Canonical URL for a product category. Each category is its own top-level
 * page (e.g. `/solar-kits`), so the slug is the whole path.
 */
export function productPath(slug: string) {
  return `/${slug}`;
}

/* -------------------------------------------------------------------------- */

export const customerProblems = [
  {
    title: "Too many suppliers to coordinate",
    body: "Modules from one vendor, inverters from another, structures and accessories from a third. Each relationship needs its own follow-up, paperwork and payment cycle.",
  },
  {
    title: "Price comparison eats the week",
    body: "Quotations arrive in different formats with different assumptions. Comparing them properly takes time your team would rather spend closing projects.",
  },
  {
    title: "Incomplete requirements stall projects",
    body: "A single missing connector or mismatched inverter rating can hold up an entire installation and put the delivery commitment at risk.",
  },
  {
    title: "Margins are decided at purchase",
    body: "In a competitive local market, your selling price is set by the market. What you control is the price you buy at and how much effort procurement costs you.",
  },
  {
    title: "Availability and terms stay unclear",
    body: "Quantity thresholds, dispatch windows and payment terms are often confirmed late — after you have already quoted your own customer.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Share your requirement",
    body: "Tell us the product category, quantity, specification and delivery location. A written list, a bill of materials or a short brief is enough to start.",
  },
  {
    step: "02",
    title: "We map sourcing options",
    body: "Your requirement is matched against available supply across multiple suppliers, including alternatives where the exact item is constrained.",
  },
  {
    step: "03",
    title: "Receive a quotation",
    body: "You get a commercial summary for your requirement, with assumptions, availability and lead-time notes stated rather than implied.",
  },
  {
    step: "04",
    title: "Confirm and coordinate",
    body: "On confirmation, dispatch and documentation are coordinated with the supplier and communicated to you in writing.",
  },
];

export const valueProps = [
  {
    title: "Competitive sourcing, not a fixed catalogue",
    body: "Your requirement is quoted against current supply options rather than a published price list, so the commercial terms reflect the quantity and category you are buying.",
    icon: "sourcing",
  },
  {
    title: "Multiple categories, one channel",
    body: "Modules, kits, pumps, off-grid systems and accessories can be requested together, reducing the number of suppliers your team has to manage.",
    icon: "layers",
  },
  {
    title: "Built for bulk and project quantities",
    body: "Dealer volumes, container requirements and project-wise dispatch schedules are quoted as their own brief, with quantity reflected in the terms.",
    icon: "bulk",
  },
  {
    title: "Customized requirements welcome",
    body: "A bill of materials, a non-standard combination or a project-specific kit is quoted as specified — with substitutions flagged before you commit.",
    icon: "custom",
  },
  {
    title: "A quotation you can act on",
    body: "Assumptions, availability and lead times are stated in writing, so procurement decisions do not rest on a verbal estimate.",
    icon: "document",
  },
  {
    title: "Business-to-business by default",
    body: "The process is designed around dealer, installer, EPC and contractor workflows — quantity, specification and repeat supply, not one-off retail orders.",
    icon: "handshake",
  },
];

export const buyerRoles = [
  {
    role: "Business owner or dealer",
    need: "Purchase price and margin headroom",
    body: "Start with the category and quantity you turn over regularly. Repeat requirements can be quoted as standing supply so you are not re-negotiating from scratch each month.",
    href: "/bulk-procurement",
    linkLabel: "Bulk procurement",
  },
  {
    role: "Procurement manager",
    need: "Availability, terms and dispatch",
    body: "Send the full bill of materials with quantities and a required dispatch date. The quotation states what is available, what is substituted and when it ships.",
    href: "/contact",
    linkLabel: "Request a quotation",
  },
  {
    role: "Technical evaluator or installer",
    need: "Compatibility and kit composition",
    body: "Every category page lists what a kit includes and which inputs drive the configuration, so specifications can be checked before a commercial discussion.",
    href: "/products",
    linkLabel: "Review product scope",
  },
];

/* -------------------------------------------------------------------------- */

export const marketStats = [
  {
    value: 171.05,
    decimals: 2,
    suffix: " GW",
    label: "Total installed solar capacity in India",
    period: "Cumulative as on 30 September 2026",
    source: "MNRE, Physical Progress",
    sourceUrl: "https://mnre.gov.in/en/physical-progress",
  },
  {
    value: 44.61,
    decimals: 2,
    suffix: " GW",
    label: "Solar capacity added in a single financial year",
    period: "FY 2025–26 (1 April 2025 – 31 March 2026)",
    source: "MNRE / PIB release, 8 April 2026",
    sourceUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=2250039",
  },
  {
    value: 33.41,
    decimals: 2,
    suffix: " GW",
    label: "Grid-connected rooftop solar capacity",
    period: "Cumulative as on 30 September 2026",
    source: "MNRE, Physical Progress",
    sourceUrl: "https://mnre.gov.in/en/physical-progress",
  },
  {
    value: 16.3,
    decimals: 1,
    suffix: " GW",
    label: "Distributed solar added, including rooftop and PM-KUSUM",
    period: "FY 2025–26, 36% of the year's solar additions",
    source: "MNRE / PIB release, 8 April 2026",
    sourceUrl: "https://pib.gov.in/PressReleasePage.aspx?PRID=2250039",
  },
];

export const statSources = [
  {
    label: "MNRE — Physical Progress (cumulative capacity as on 30 September 2026)",
    href: "https://mnre.gov.in/en/physical-progress",
  },
  {
    label: "PIB / MNRE — Solar capacity achievements, FY 2025–26 (8 April 2026)",
    href: "https://pib.gov.in/PressReleasePage.aspx?PRID=2250039",
  },
  {
    label: "IEA — India Renewable Energy Market Report 2026",
    href: "https://www.iea.org/reports/india-renewable-energy-market-report-2026",
  },
];

/* -------------------------------------------------------------------------- */

export const faqs = [
  {
    q: "What is Vasper Energy?",
    a: "Vasper Energy is an Indian B2B solar equipment sourcing and distribution business. We aggregate solar products from multiple suppliers and help solar businesses procure equipment through competitive quotations and sourcing support.",
  },
  {
    q: "Who can purchase from Vasper Energy?",
    a: "We work with solar dealers, distributors, wholesalers, installers, EPC companies, agricultural solar businesses and project contractors procuring solar equipment for resale, installation or project execution. Enquiries are business purchases rather than single-unit retail orders.",
  },
  {
    q: "Does Vasper Energy support bulk procurement?",
    a: "Yes. Bulk and project-based requirements are a core part of what we quote. Pricing and terms depend on the category, quantity and delivery schedule, so the more specifically you describe the requirement, the more useful the quotation.",
  },
  {
    q: "Can I request a customized solar kit?",
    a: "Yes. Send a bill of materials or describe the system you need to build. We match the requirement across categories — modules, inverters, structures, cabling and protection — and return one quotation. Where a requested combination is unavailable or technically inconsistent, we flag it before you commit.",
  },
  {
    q: "How can I get the latest solar equipment prices?",
    a: "Submit an enquiry with your product category, specification, quantity and delivery location. Solar equipment pricing moves with module supply, duties and quantity, so we quote against your specific requirement rather than publishing a static price list.",
  },
  {
    q: "Do prices vary by quantity and location?",
    a: "Yes. Unit pricing depends on order quantity, product category, dispatch location and delivery terms. Quotations state the assumptions behind the price so you can compare like for like.",
  },
  {
    q: "How do I submit a business enquiry?",
    a: "Use the quotation form on this site with your business details and requirement, or write to us using the contact details published on the contact page. Our team responds with the information needed to prepare a quotation.",
  },
  {
    q: "Is Vasper Energy a solar installation company?",
    a: "No. We are an equipment sourcing and distribution business serving the trade. We supply equipment to dealers, installers, EPC companies and contractors; installation and site execution remain with your team or your customer.",
  },
];

/* -------------------------------------------------------------------------- */

export const businessTypes = [
  "Solar dealer",
  "Distributor / wholesaler",
  "Solar installer",
  "EPC company",
  "Agricultural solar business",
  "Project contractor",
  "Other business",
];

export const quantityBands = [
  "Single kit / small quantity",
  "Dealer volume",
  "Bulk / container",
  "Project-scale requirement",
  "Repeat supply",
  "Not sure yet",
];
