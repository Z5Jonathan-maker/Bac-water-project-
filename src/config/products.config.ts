/**
 * products.config.ts — SINGLE SOURCE OF TRUTH for products, packs & pricing.
 * =========================================================================
 * Every price, per-vial figure, badge, and label rendered on the storefront
 * is DERIVED from this file (see src/lib/products.ts). Never hardcode prices
 * in components or pages.
 *
 * ⚠️  PLACEHOLDER PRICING — REPLACE BEFORE LAUNCH
 *     The `priceCents` values below are structurally-correct placeholders so
 *     the storefront renders. Replace each with the real price verified
 *     against Pirate Ship labels from origin ZIP (see launch punch-list).
 *
 * 🔒 The `_marginNote` fields are INTERNAL ONLY. They are never rendered to
 *     customers — they exist purely as a pricing worksheet for the operator.
 */

export type LineId = "10ml" | "3ml";
export type PackSize = 10 | 20 | 30 | 50 | 100 | 200;
export type BadgeKind = "popular" | "value" | "starter";

export interface PackTier {
  /** Number of vials in the pack. */
  size: PackSize;
  /** Total pack price in integer cents (Stripe-ready). Free shipping baked in. */
  priceCents: number;
  /** Optional merchandising badge (config-driven, never hardcoded in UI). */
  badge?: BadgeKind;
  /** INTERNAL pricing worksheet note — NEVER rendered. */
  _marginNote?: string;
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

export const BADGE_LABELS: Record<BadgeKind, string> = {
  starter: "Starter pack",
  popular: "Most popular",
  value: "Best value",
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
      // TODO(pricing): replace placeholder priceCents with verified figures.
      { size: 10, priceCents: 8900, badge: "starter", _marginNote: "placeholder" },
      { size: 20, priceCents: 14900, _marginNote: "placeholder" },
      { size: 30, priceCents: 19900, _marginNote: "placeholder" },
      { size: 50, priceCents: 29900, badge: "popular", _marginNote: "placeholder" },
      { size: 100, priceCents: 49900, _marginNote: "placeholder" },
      { size: 200, priceCents: 89900, badge: "value", _marginNote: "placeholder" },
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
      // 3ML line priced at ~80% of the 10ML line (placeholders — verify).
      { size: 10, priceCents: 7100, badge: "starter", _marginNote: "placeholder" },
      { size: 20, priceCents: 11900, _marginNote: "placeholder" },
      { size: 30, priceCents: 15900, _marginNote: "placeholder" },
      { size: 50, priceCents: 23900, badge: "popular", _marginNote: "placeholder" },
      { size: 100, priceCents: 39900, _marginNote: "placeholder" },
      { size: 200, priceCents: 71900, badge: "value", _marginNote: "placeholder" },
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
