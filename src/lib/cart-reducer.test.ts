import { describe, it, expect } from "vitest";
import { cartReducer, MAX_QTY, type CartState } from "@/lib/cart-reducer";

const empty: CartState = { items: [] };

describe("cartReducer", () => {
  it("adds a new item with the derived SKU", () => {
    const next = cartReducer(empty, { type: "ADD", lineId: "10ml", size: 50, qty: 1 });
    expect(next.items).toHaveLength(1);
    expect(next.items[0]).toMatchObject({ sku: "STR-10ML-50", size: 50, qty: 1 });
  });

  it("merges quantity when the same SKU is added again", () => {
    let s = cartReducer(empty, { type: "ADD", lineId: "10ml", size: 50, qty: 1 });
    s = cartReducer(s, { type: "ADD", lineId: "10ml", size: 50, qty: 2 });
    expect(s.items).toHaveLength(1);
    expect(s.items[0].qty).toBe(3);
  });

  it("keeps different sizes as separate line items", () => {
    let s = cartReducer(empty, { type: "ADD", lineId: "10ml", size: 50, qty: 1 });
    s = cartReducer(s, { type: "ADD", lineId: "3ml", size: 50, qty: 1 });
    expect(s.items).toHaveLength(2);
  });

  it("caps quantity at MAX_QTY when adding", () => {
    let s = cartReducer(empty, { type: "ADD", lineId: "10ml", size: 10, qty: 90 });
    s = cartReducer(s, { type: "ADD", lineId: "10ml", size: 10, qty: 90 });
    expect(s.items[0].qty).toBe(MAX_QTY);
  });

  it("clamps SET_QTY within [0, MAX_QTY] and removes at zero", () => {
    let s = cartReducer(empty, { type: "ADD", lineId: "10ml", size: 20, qty: 5 });
    s = cartReducer(s, { type: "SET_QTY", sku: "STR-10ML-20", qty: 999 });
    expect(s.items[0].qty).toBe(MAX_QTY);
    s = cartReducer(s, { type: "SET_QTY", sku: "STR-10ML-20", qty: 0 });
    expect(s.items).toHaveLength(0);
  });

  it("removes a specific SKU and clears all", () => {
    let s = cartReducer(empty, { type: "ADD", lineId: "10ml", size: 30, qty: 1 });
    s = cartReducer(s, { type: "ADD", lineId: "3ml", size: 30, qty: 1 });
    s = cartReducer(s, { type: "REMOVE", sku: "STR-10ML-30" });
    expect(s.items.map((i) => i.sku)).toEqual(["STR-3ML-30"]);
    s = cartReducer(s, { type: "CLEAR" });
    expect(s.items).toHaveLength(0);
  });

  it("replaces state on HYDRATE", () => {
    const s = cartReducer(empty, {
      type: "HYDRATE",
      items: [{ sku: "STR-10ML-100", lineId: "10ml", size: 100, qty: 2 }],
    });
    expect(s.items).toHaveLength(1);
    expect(s.items[0].qty).toBe(2);
  });

  it("does not mutate the previous state", () => {
    const before = cartReducer(empty, { type: "ADD", lineId: "10ml", size: 50, qty: 1 });
    const snapshot = JSON.stringify(before);
    cartReducer(before, { type: "ADD", lineId: "10ml", size: 50, qty: 1 });
    expect(JSON.stringify(before)).toBe(snapshot);
  });
});
