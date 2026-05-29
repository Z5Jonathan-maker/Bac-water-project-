import { describe, it, expect } from "vitest";
import {
  getPrimaryLine,
  getLine,
  getTier,
  perVialCents,
  formatTierPrice,
  formatPerVial,
  lowestPerVialCents,
  skuFor,
  resolveSku,
} from "@/lib/products";

describe("pricing derivation", () => {
  it("treats the 10ML line as the hero/primary line", () => {
    expect(getPrimaryLine().id).toBe("10ml");
  });

  it("computes per-vial price as price ÷ vials, rounded to the cent", () => {
    const tier = getTier("10ml", 200)!; // $1,699 / 200
    expect(tier.priceCents).toBe(169900);
    expect(perVialCents(tier)).toBe(850); // 169900/200 = 849.5 -> 850
  });

  it("formats totals and per-vial figures as USD", () => {
    const tier = getTier("10ml", 10)!; // $135 / 10
    expect(formatTierPrice(tier)).toBe("$135.00");
    expect(formatPerVial(tier)).toBe("$13.50 / vial");
  });

  it("derives the lowest per-vial price for a line", () => {
    const line = getLine("3ml")!;
    // 3ML 200-pack: $1,349 / 200 = $6.745 -> 675¢
    expect(lowestPerVialCents(line)).toBe(675);
  });

  it("round-trips a SKU back to its line and tier", () => {
    const sku = skuFor("3ml", 100);
    expect(sku).toBe("STR-3ML-100");
    const resolved = resolveSku(sku);
    expect(resolved?.line.id).toBe("3ml");
    expect(resolved?.tier.size).toBe(100);
  });

  it("returns undefined for an unknown SKU", () => {
    expect(resolveSku("STR-10ML-999")).toBeUndefined();
    expect(resolveSku("garbage")).toBeUndefined();
  });

  it("offers six pack tiers per line", () => {
    expect(getLine("10ml")!.tiers).toHaveLength(6);
    expect(getLine("3ml")!.tiers).toHaveLength(6);
  });
});
