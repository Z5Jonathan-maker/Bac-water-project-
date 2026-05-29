"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Check, Plus } from "lucide-react";
import type { LineId, PackTier, ProductLine } from "@/config/products.config";
import { BADGE_LABELS } from "@/config/products.config";
import {
  formatTierPrice,
  formatPerVial,
  getLines,
  getLine,
} from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

export function ShopExperience({ initialLine }: { initialLine: LineId }) {
  const lines = getLines();
  const [active, setActive] = React.useState<LineId>(initialLine);
  const router = useRouter();
  const pathname = usePathname();
  const line = getLine(active) ?? lines[0];

  function selectLine(id: LineId) {
    setActive(id);
    // Keep the URL shareable without a full navigation.
    router.replace(`${pathname}?line=${id}`, { scroll: false });
  }

  return (
    <div>
      {/* Size selector */}
      <div
        role="radiogroup"
        aria-label="Vial size"
        className="inline-flex rounded-lg border border-border bg-surface-subtle p-1"
      >
        {lines.map((l) => {
          const selected = l.id === active;
          return (
            <button
              key={l.id}
              role="radio"
              aria-checked={selected}
              onClick={() => selectLine(l.id)}
              className={cn(
                "rounded-md px-5 py-2 text-sm font-medium transition-colors",
                selected
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.volume}
              {l.primary && (
                <span className="ml-2 hidden text-xs text-accent sm:inline">
                  Hero line
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
        {line.summary}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {line.tiers.map((tier) => (
          <PricingCard key={tier.size} line={line} tier={tier} />
        ))}
      </div>
    </div>
  );
}

function PricingCard({ line, tier }: { line: ProductLine; tier: PackTier }) {
  const { addItem } = useCart();
  const [added, setAdded] = React.useState(false);
  const featured = tier.badge === "popular";

  function add() {
    addItem(line.id, tier.size, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-xl border bg-card p-6 transition-shadow hover:shadow-md",
        featured ? "border-accent shadow-sm" : "border-border",
      )}
    >
      {tier.badge && (
        <Badge
          variant={featured ? "default" : "soft"}
          className="absolute -top-2.5 left-6"
        >
          {BADGE_LABELS[tier.badge]}
        </Badge>
      )}

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight">{tier.label}</h3>
        <span className="shrink-0 font-mono text-xs text-muted-foreground">
          {tier.size}-pack · {line.volume}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-3xl font-semibold tracking-tight tabular-nums">
          {formatTierPrice(tier)}
        </p>
        <p className="mt-1 text-sm text-accent">{formatPerVial(tier)}</p>
      </div>

      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <Check className="size-4 text-accent" aria-hidden="true" />
          {tier.size} × {line.volume} sterile vials
        </li>
        <li className="flex items-center gap-2">
          <Check className="size-4 text-accent" aria-hidden="true" />
          Per-lot tested · documentation
        </li>
        <li className="flex items-center gap-2">
          <Check className="size-4 text-accent" aria-hidden="true" />
          Free shipping
        </li>
      </ul>

      <Button
        onClick={add}
        variant={featured ? "default" : "outline"}
        className="mt-6 w-full"
        aria-label={`Add ${line.volume} ${tier.size}-vial pack to cart`}
      >
        {added ? (
          <>
            <Check className="size-4" /> Added
          </>
        ) : (
          <>
            <Plus className="size-4" /> Add to cart
          </>
        )}
      </Button>
    </div>
  );
}
