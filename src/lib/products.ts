/**
 * products.ts — Derivation helpers over products.config.ts.
 * All per-vial figures, formatted prices, and lookups live here so that
 * config stays declarative and components never compute pricing inline.
 */
import {
  productLines,
  type LineId,
  type PackSize,
  type ProductLine,
  type PackTier,
} from "@/config/products.config";
import { formatUSD } from "@/lib/utils";

/** Lines sorted by surface order (hero first). */
export function getLines(): ProductLine[] {
  return [...productLines].sort((a, b) => a.order - b.order);
}

export function getLine(id: LineId): ProductLine | undefined {
  return productLines.find((l) => l.id === id);
}

/** The primary (hero) line — defaults to the first if none flagged. */
export function getPrimaryLine(): ProductLine {
  return productLines.find((l) => l.primary) ?? getLines()[0];
}

export function getTier(lineId: LineId, size: PackSize): PackTier | undefined {
  return getLine(lineId)?.tiers.find((t) => t.size === size);
}

/** Per-vial price in cents, rounded to the nearest cent. */
export function perVialCents(tier: PackTier): number {
  return Math.round(tier.priceCents / tier.size);
}

/** Formatted total pack price, e.g. "$89.00". */
export function formatTierPrice(tier: PackTier): string {
  return formatUSD(tier.priceCents);
}

/** Formatted per-vial price, e.g. "$8.90 / vial". */
export function formatPerVial(tier: PackTier): string {
  return `${formatUSD(perVialCents(tier))} / vial`;
}

/** Lowest per-vial price across a line (for "from" labelling). */
export function lowestPerVialCents(line: ProductLine): number {
  return Math.min(...line.tiers.map(perVialCents));
}

/** Stable, human-readable SKU for a line+size, used as cart key & Stripe ref. */
export function skuFor(lineId: LineId, size: PackSize): string {
  return `STR-${lineId.toUpperCase()}-${size}`;
}

/** Resolve a SKU back to its line + tier (for cart/checkout validation). */
export function resolveSku(
  sku: string,
): { line: ProductLine; tier: PackTier } | undefined {
  for (const line of productLines) {
    for (const tier of line.tiers) {
      if (skuFor(line.id, tier.size) === sku) return { line, tier };
    }
  }
  return undefined;
}
