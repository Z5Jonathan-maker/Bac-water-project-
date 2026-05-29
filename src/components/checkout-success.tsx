"use client";

import * as React from "react";
import { useCart } from "@/lib/cart-context";

/** Clears the cart once, after a confirmed return from the payment processor. */
export function ClearCartOnMount() {
  const { clear } = useCart();
  React.useEffect(() => {
    clear();
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
