import { ShieldCheck, FlaskConical, BadgeCheck, Truck, PackageCheck } from "lucide-react";
import { microcopy } from "@/config/site.config";
import { cn } from "@/lib/utils";

const ICONS = [PackageCheck, FlaskConical, BadgeCheck, Truck, ShieldCheck];

/** Compact, scannable trust strip. Items are config-driven. */
export function TrustStrip({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-8 gap-y-3",
        className,
      )}
    >
      {microcopy.trustStrip.map((item, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <li
            key={item}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
          >
            <Icon className="size-4 text-accent" aria-hidden="true" />
            {item}
          </li>
        );
      })}
    </ul>
  );
}
