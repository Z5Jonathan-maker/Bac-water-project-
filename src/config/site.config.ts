/**
 * site.config.ts — Brand, contact, navigation, and compliance microcopy.
 * ----------------------------------------------------------------------
 * This is the single source of truth for brand identity and standing copy.
 * Legal/jurisdiction values flagged with TODO must be confirmed by counsel
 * before launch (see README launch punch-list).
 */

export const siteConfig = {
  /* ---- Brand identity ---- */
  brand: "Steriva",
  legalName: "Steriva Labs",
  /** Billing descriptor MUST exactly match the brand customers see at checkout
   * to minimize "I don't recognize this charge" disputes. Set this in Stripe. */
  billingDescriptor: "STERIVA",
  tagline: "Sterile bacteriostatic water for research & laboratory use.",
  description:
    "Steriva supplies sterile, third-party-tested bacteriostatic water in multi-dose vials for research and laboratory environments. Per-lot certificates of analysis. Free shipping on every order.",

  /* ---- URLs & contact ---- */
  // TODO(launch): point this at the live production domain.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://steriva.com",
  domain: "steriva.com",
  // Branded address only — never a personal inbox. TODO(launch): provision + monitor.
  contactEmail: "contact@steriva.com",

  /* ---- Jurisdiction (legal pages) ---- */
  governingState: "Florida", // confirmed by owner; attorney review still required
  venue: "the state or federal courts located in Florida",
  country: "United States",

  /* ---- Shipping reference (mirrored in Shipping & Returns) ---- */
  shipping: {
    carrier: "USPS Ground Advantage", // TODO(launch): confirm against real labels
    cutoff: "12:00 PM ET", // TODO(launch): confirm fulfillment cutoff
    deliveryEstimate: "2–3 business days",
    returnWindowDays: 7,
    refundWindow: "5–10 business days",
    // TODO(launch): origin ZIP for Pirate Ship label/rate verification.
    originZip: "[ORIGIN ZIP]",
  },

  /* ---- Social — intentionally empty. Add ONLY real, live accounts.
   * Empty array => no dead links rendered anywhere. ---- */
  social: [] as { label: string; href: string }[],
} as const;

/* ---- Primary navigation (header) ---- */
export const mainNav = [
  { label: "Shop", href: "/shop" },
  { label: "COA / Testing", href: "/coa" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/* ---- Footer link groups (working links only) ---- */
export const footerNav = [
  {
    title: "Products",
    links: [
      { label: "10ML Vials", href: "/shop?line=10ml" },
      { label: "3ML Vials", href: "/shop?line=3ml" },
      { label: "COA / Testing", href: "/coa" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Track Order", href: "/track-order" },
      { label: "Account", href: "/account" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Terms & Compliance", href: "/legal/terms" },
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Shipping & Returns", href: "/legal/shipping-returns" },
    ],
  },
] as const;

/* ---- Compliance & standing microcopy (Section 5) ---- */
export const microcopy = {
  /** Persistent research-use disclosure (footer + product). */
  disclosure: "For research / laboratory use only. Not for human consumption.",
  /** Single intent-confirmation checkbox at checkout. */
  intentCheckbox: "I confirm this purchase is for research / laboratory use only.",
  heroSubline:
    "Sterile multi-dose vials for research and laboratory environments. Per-lot documentation. Free shipping on every order.",
  trustStrip: [
    "Made in USA",
    "Lab Verified",
    "Third-Party Tested",
    "Same-Day Ship",
    "Free Shipping",
  ],
  /** Shown on COA hub when no certificate exists for a lot yet. */
  coaEmptyState:
    "Per-lot certificates are published as each lot is released. Documentation pending for current lot.",
} as const;
