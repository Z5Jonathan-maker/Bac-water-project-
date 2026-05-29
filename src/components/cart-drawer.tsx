"use client";

import * as React from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { resolveSku, formatTierPrice } from "@/lib/products";
import { formatUSD } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Vial } from "@/components/vial";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, setQty, removeItem, subtotalCents, count } =
    useCart();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const restoreFocusRef = React.useRef<HTMLElement | null>(null);

  // Close on Escape.
  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  // Lock body scroll while open.
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  // Focus management: move focus into the drawer, trap Tab, restore on close.
  React.useEffect(() => {
    if (!isOpen) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;

    const getFocusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    getFocusable()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const els = getFocusable();
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      restoreFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-[1px]"
        onClick={closeCart}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-lg"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <ShoppingCart className="size-5 text-accent" aria-hidden="true" />
            Your cart{count > 0 ? ` (${count})` : ""}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="inline-flex size-9 items-center justify-center rounded-md hover:bg-surface-subtle"
            aria-label="Close cart"
          >
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-sm text-muted-foreground">Your cart is empty.</p>
            <Link
              href="/shop"
              onClick={closeCart}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {items.map((item) => {
                const resolved = resolveSku(item.sku);
                if (!resolved) return null;
                const { line, tier } = resolved;
                return (
                  <li key={item.sku} className="flex gap-3 py-4">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-md border border-border bg-surface-subtle">
                      <Vial className="h-10" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {line.volume} · {tier.size}-vial pack
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {formatTierPrice(tier)} each
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="inline-flex items-center rounded-md border border-input">
                          <button
                            type="button"
                            onClick={() => setQty(item.sku, item.qty - 1)}
                            className="inline-flex size-8 items-center justify-center rounded-l-md hover:bg-surface-subtle"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(item.sku, item.qty + 1)}
                            className="inline-flex size-8 items-center justify-center rounded-r-md hover:bg-surface-subtle"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.sku)}
                          className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-subtle hover:text-foreground"
                          aria-label={`Remove ${line.volume} ${tier.size}-vial pack`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-semibold tabular-nums">
                      {formatUSD(tier.priceCents * item.qty)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-border px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold tabular-nums">
                  {formatUSD(subtotalCents)}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Shipping is free. Taxes calculated at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className={cn(buttonVariants({ size: "lg" }), "mt-4 w-full")}
              >
                Proceed to checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "mt-1 w-full",
                )}
              >
                View full cart
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
