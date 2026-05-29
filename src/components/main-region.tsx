"use client";

import * as React from "react";
import { useCart } from "@/lib/cart-context";

/**
 * Wraps the page chrome (header/main/footer) and marks it `inert` while the
 * cart dialog is open — removing it from the tab order and the accessibility
 * tree so the drawer behaves as a real modal for assistive technology.
 */
export function MainRegion({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isOpen } = useCart();
  return (
    <div inert={isOpen || undefined} className={className}>
      {children}
    </div>
  );
}
