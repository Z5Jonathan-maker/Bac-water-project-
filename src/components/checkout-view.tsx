"use client";

import * as React from "react";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { resolveSku } from "@/lib/products";
import { formatUSD } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { microcopy } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function CheckoutView() {
  const { items, subtotalCents, count } = useCart();
  const [intent, setIntent] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function proceed() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ sku: i.sku, qty: i.qty })),
          intentConfirmed: intent,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setError(
        data.error ||
          "Unable to start checkout right now. Please try again shortly.",
      );
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface-subtle p-12 text-center">
        <p className="text-sm text-muted-foreground">
          Your cart is empty, so there&apos;s nothing to check out.
        </p>
        <Link href="/shop" className={cn(buttonVariants(), "mt-6")}>
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      {/* Intent + payment */}
      <div>
        <ol className="space-y-6">
          <li className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-base font-semibold">Review your order</h2>
            <ul className="mt-4 divide-y divide-border">
              {items.map((item) => {
                const resolved = resolveSku(item.sku);
                if (!resolved) return null;
                const { line, tier } = resolved;
                return (
                  <li
                    key={item.sku}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span>
                      {line.volume} · {tier.size}-vial pack
                      <span className="text-muted-foreground"> × {item.qty}</span>
                    </span>
                    <span className="font-medium tabular-nums">
                      {formatUSD(tier.priceCents * item.qty)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>

          <li className="rounded-xl border border-border bg-card p-6">
            <h2 className="text-base font-semibold">Confirm intended use</h2>
            <label className="mt-4 flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={intent}
                onChange={(e) => setIntent(e.target.checked)}
                className="mt-0.5 size-4 rounded border-input accent-[var(--color-accent)]"
                aria-describedby="intent-note"
              />
              <span>{microcopy.intentCheckbox}</span>
            </label>
            <p id="intent-note" className="mt-2 pl-7 text-xs text-muted-foreground">
              {microcopy.disclosure}
            </p>
          </li>
        </ol>

        {error && (
          <p
            role="alert"
            className="mt-6 rounded-md border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/10 px-4 py-3 text-sm text-[var(--color-warning)]"
          >
            {error}
          </p>
        )}
      </div>

      {/* Summary + pay */}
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
            <dd className="text-muted-foreground">Calculated at payment</dd>
          </div>
        </dl>
        <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatUSD(subtotalCents)}</span>
        </div>

        <Button
          onClick={proceed}
          disabled={!intent || loading}
          size="lg"
          className="mt-6 w-full"
        >
          <Lock className="size-4" />
          {loading ? "Redirecting…" : "Proceed to secure payment"}
        </Button>
        {!intent && (
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Confirm intended use to continue.
          </p>
        )}
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Payments processed securely. Cards are never stored on our servers.
        </p>
        <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
          Visa · Mastercard · Amex · Discover
        </p>
      </aside>
    </div>
  );
}
