/**
 * products.config.ts — SINGLE SOURCE OF TRUTH for products, packs & pricing.
 * =========================================================================
 * Every price, per-vial figure, badge, and label rendered on the storefront
 * is DERIVED from this file (see src/lib/products.ts). Never hardcode prices
 * in components or pages. Free shipping is baked into every price — the UI
 * shows "Free Shipping", never a separate shipping line.
 */

export type LineId = "10ml" | "3ml";
export type PackSize = 10 | 20 | 30 | 50 | 100 | 200;
export type BadgeKind = "popular" | "value" | "top" | "max";

export interface PackTier {
  /** Number of vials in the pack. */
  size: PackSize;
  /** Merchandising label shown as the tier's title. */
  label: string;
  /** Total pack price in integer cents (Stripe-ready). Free shipping included. */
  priceCents: number;
  /** Optional badge chip (config-driven, never hardcoded in UI). */
  badge?: BadgeKind;
}

export interface ProductLine {
  id: LineId;
  /** Vial volume label, e.g. "10ML". */
  volume: string;
  name: string;
  /** Short, compliant description — research/lab framing only. */
  summary: string;
  /** Surface order: lower number = surfaced first. 10ML is the hero. */
  order: number;
  primary: boolean;
  tiers: PackTier[];
}

/** Vials available per pack, in display order. */
export const PACK_SIZES: PackSize[] = [10, 20, 30, 50, 100, 200];

/** Badge chip text, by kind. */
export const BADGE_LABELS: Record<BadgeKind, string> = {
  popular: "MOST POPULAR",
  value: "BEST VALUE",
  top: "TOP TIER",
  max: "MAX LAB",
};

export const productLines: ProductLine[] = [
  {
    id: "10ml",
    volume: "10ML",
    name: "10ML Bacteriostatic Water",
    summary:
      "Sterile multi-dose 10ML vials for research and laboratory use. Per-lot tested for endotoxin and microbial contamination.",
    order: 1,
    primary: true,
    tiers: [
      { size: 10, label: "Starter Pack", priceCents: 13500 },
      { size: 20, label: "Most Popular", priceCents: 23900, badge: "popular" },
      { size: 30, label: "Best Value", priceCents: 32900, badge: "value" },
      { size: 50, label: "Bulk Research Supply", priceCents: 52900 },
      { size: 100, label: "Lab Stock Pack", priceCents: 94900, badge: "top" },
      { size: 200, label: "Wholesale Tier", priceCents: 169900, badge: "max" },
    ],
  },
  {
    id: "3ml",
    volume: "3ML",
    name: "3ML Bacteriostatic Water",
    summary:
      "Sterile multi-dose 3ML vials for research and laboratory use. Per-lot tested for endotoxin and microbial contamination.",
    order: 2,
    primary: false,
    tiers: [
      { size: 10, label: "Starter Pack", priceCents: 10900 },
      { size: 20, label: "Most Popular", priceCents: 18900, badge: "popular" },
      { size: 30, label: "Best Value", priceCents: 25900, badge: "value" },
      { size: 50, label: "Bulk Research Supply", priceCents: 41900 },
      { size: 100, label: "Lab Stock Pack", priceCents: 74900, badge: "top" },
      { size: 200, label: "Wholesale Tier", priceCents: 134900, badge: "max" },
    ],
  },
];

/** Shared product specifications (compliant, research-use framing). */
export const productSpecs = [
  { label: "Product", value: "Bacteriostatic Water (sterile)" },
  { label: "Preservative", value: "0.9% Benzyl Alcohol" },
  { label: "Presentation", value: "Sealed multi-dose vial" },
  { label: "Intended use", value: "Research / laboratory use only" },
  { label: "Testing", value: "Endotoxin (LAL, USP <85>) · Microbial" },
  { label: "Testing cadence", value: "Per lot, third-party laboratory" },
  { label: "Origin", value: "Made in USA" },
  { label: "Storage", value: "Per product label & laboratory protocol" },
] as const;
