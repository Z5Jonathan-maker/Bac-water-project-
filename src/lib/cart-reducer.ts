/**
 * cart-reducer.ts — Pure cart state logic, isolated from React so it can be
 * unit-tested directly (see cart-reducer.test.ts).
 */
import type { LineId, PackSize } from "@/config/products.config";
import { skuFor } from "@/lib/products";

export interface CartItem {
  sku: string;
  lineId: LineId;
  size: PackSize;
  qty: number;
}

export interface CartState {
  items: CartItem[];
}

export type CartAction =
  | { type: "ADD"; lineId: LineId; size: PackSize; qty: number }
  | { type: "SET_QTY"; sku: string; qty: number }
  | { type: "REMOVE"; sku: string }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

export const STORAGE_KEY = "steriva.cart.v1";
export const MAX_QTY = 99;

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { items: action.items };
    case "ADD": {
      const sku = skuFor(action.lineId, action.size);
      const existing = state.items.find((i) => i.sku === sku);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.sku === sku
              ? { ...i, qty: Math.min(MAX_QTY, i.qty + action.qty) }
              : i,
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { sku, lineId: action.lineId, size: action.size, qty: action.qty },
        ],
      };
    }
    case "SET_QTY":
      return {
        items: state.items
          .map((i) =>
            i.sku === action.sku
              ? { ...i, qty: Math.max(0, Math.min(MAX_QTY, action.qty)) }
              : i,
          )
          .filter((i) => i.qty > 0),
      };
    case "REMOVE":
      return { items: state.items.filter((i) => i.sku !== action.sku) };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}
