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
import { VialCluster } from "@/components/vial";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

export function ShopExperience({ initialLine }: { initialLine: LineId }) {
  const lines = getLines();
  const [active, setActive] = React.useState<LineId>(initialLine);
  const router = useRouter();
  const pathname = usePathname();
  const line = getLine(active) ?? lines[0];
  const optionRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  function selectLine(id: LineId) {
    setActive(id);
    // Keep the URL shareable without a full navigation.
    router.replace(`${pathname}?line=${id}`, { scroll: false });
  }

  // Arrow-key navigation for the radiogroup (WAI-ARIA roving tabindex).
  function onToggleKeyDown(e: React.KeyboardEvent, index: number) {
    const nav: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };
    let next: number | null = null;
    if (e.key in nav) next = (index + nav[e.key] + lines.length) % lines.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = lines.length - 1;
    if (next === null) return;
    e.preventDefault();
    selectLine(lines[next].id);
    optionRefs.current[next]?.focus();
  }

  return (
    <div>
      {/* Size selector */}
      <div
        role="radiogroup"
        aria-label="Vial size"
        className="inline-flex rounded-lg border border-border bg-surface-subtle p-1"
      >
        {lines.map((l, i) => {
          const selected = l.id === active;
          return (
            <button
              key={l.id}
              ref={(el) => {
                optionRefs.current[i] = el;
              }}
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectLine(l.id)}
              onKeyDown={(e) => onToggleKeyDown(e, i)}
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

      <div className="mb-3 flex items-end justify-between border-b border-border pb-4">
        <VialCluster size={tier.size} volume={line.volume} />
        <span className="rounded-md bg-surface-subtle px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground">
          ×{tier.size} vials
        </span>
      </div>

      <h2 className="text-lg font-semibold tracking-tight">{tier.label}</h2>

      <div className="mt-3">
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
        aria-label={`Add to cart — ${line.volume} ${tier.size}-vial pack`}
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
