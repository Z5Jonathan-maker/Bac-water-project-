"use client";

import Link from "next/link";
import { Plus, Minus, Trash2, ArrowRight, ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { resolveSku, formatTierPrice } from "@/lib/products";
import { formatUSD } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { microcopy } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function CartView() {
  const { items, setQty, removeItem, subtotalCents, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-subtle py-20 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-accent-soft">
          <ShoppingCart className="size-6 text-accent" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add sterile bacteriostatic water to get started.
        </p>
        <Link href="/shop" className={cn(buttonVariants(), "mt-6")}>
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-border rounded-xl border border-border bg-card">
        {items.map((item) => {
          const resolved = resolveSku(item.sku);
          if (!resolved) return null;
          const { line, tier } = resolved;
          return (
            <li key={item.sku} className="flex flex-wrap gap-4 p-5">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-md border border-border bg-surface-subtle">
                <span className="font-mono text-sm font-medium text-accent">
                  {line.volume}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">
                  {line.volume} · {tier.size}-vial pack
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {formatTierPrice(tier)} each
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="inline-flex items-center rounded-md border border-input">
                    <button
                      type="button"
                      onClick={() => setQty(item.sku, item.qty - 1)}
                      className="inline-flex size-9 items-center justify-center rounded-l-md hover:bg-surface-subtle"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-10 text-center text-sm tabular-nums">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(item.sku, item.qty + 1)}
                      className="inline-flex size-9 items-center justify-center rounded-r-md hover:bg-surface-subtle"
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.sku)}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <Trash2 className="size-4" /> Remove
                  </button>
                </div>
              </div>
              <p className="font-semibold tabular-nums">
                {formatUSD(tier.priceCents * item.qty)}
              </p>
            </li>
          );
        })}
      </ul>

      <aside className="h-fit rounded-xl border border-border bg-card p-6">
        <h2 className="text-base font-semibold">Order summary</h2>
        <dl className="mt-4 space-y-2.5 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">
              Subtotal ({count} item{count === 1 ? "" : "s"})
            </dt>
            <dd className="font-medium tabular-nums">{formatUSD(subtotalCents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Shipping</dt>
            <dd className="font-medium text-[var(--color-success)]">Free</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Tax</dt>
            <dd className="text-muted-foreground">Calculated at checkout</dd>
          </div>
        </dl>
        <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-semibold">
          <span>Estimated total</span>
          <span className="tabular-nums">{formatUSD(subtotalCents)}</span>
        </div>
        <Link href="/checkout" className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}>
          Checkout <ArrowRight className="size-4" />
        </Link>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          {microcopy.disclosure}
        </p>
      </aside>
    </div>
  );
}
