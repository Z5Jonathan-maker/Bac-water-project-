"use client";

import * as React from "react";
import type { LineId, PackSize } from "@/config/products.config";
import { resolveSku, skuFor } from "@/lib/products";

export interface CartItem {
  sku: string;
  lineId: LineId;
  size: PackSize;
  qty: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD"; lineId: LineId; size: PackSize; qty: number }
  | { type: "SET_QTY"; sku: string; qty: number }
  | { type: "REMOVE"; sku: string }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; items: CartItem[] };

const STORAGE_KEY = "steriva.cart.v1";
const MAX_QTY = 99;

function reducer(state: CartState, action: CartAction): CartState {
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

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotalCents: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (lineId: LineId, size: PackSize, qty?: number) => void;
  setQty: (sku: string, qty: number) => void;
  removeItem: (sku: string) => void;
  clear: () => void;
}

const CartContext = React.createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, { items: [] });
  const [isOpen, setIsOpen] = React.useState(false);
  // Skip the very first persist pass so we never overwrite stored data with
  // the initial empty state before hydration completes (uses a ref to avoid
  // setState inside an effect).
  const firstPersist = React.useRef(true);

  // Hydrate from localStorage on mount.
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        // Drop any SKUs that no longer exist in the catalog.
        const valid = parsed.filter((i) => resolveSku(i.sku));
        if (valid.length) dispatch({ type: "HYDRATE", items: valid });
      }
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  // Persist on every change after the initial mount pass.
  React.useEffect(() => {
    if (firstPersist.current) {
      firstPersist.current = false;
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const { count, subtotalCents } = React.useMemo(() => {
    let count = 0;
    let subtotalCents = 0;
    for (const item of state.items) {
      const resolved = resolveSku(item.sku);
      if (!resolved) continue;
      count += item.qty;
      subtotalCents += resolved.tier.priceCents * item.qty;
    }
    return { count, subtotalCents };
  }, [state.items]);

  const value: CartContextValue = {
    items: state.items,
    count,
    subtotalCents,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addItem: (lineId, size, qty = 1) => {
      dispatch({ type: "ADD", lineId, size, qty });
      setIsOpen(true);
    },
    setQty: (sku, qty) => dispatch({ type: "SET_QTY", sku, qty }),
    removeItem: (sku) => dispatch({ type: "REMOVE", sku }),
    clear: () => dispatch({ type: "CLEAR" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
