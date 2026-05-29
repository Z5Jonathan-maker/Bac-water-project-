import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight",
  {
    variants: {
      variant: {
        default: "border-transparent bg-accent text-accent-foreground",
        soft: "border-accent-soft bg-accent-soft text-accent-strong",
        outline: "border-border bg-surface text-muted-foreground",
        success: "border-transparent bg-[var(--color-success)]/10 text-[var(--color-success)]",
        warning: "border-transparent bg-[var(--color-warning)]/10 text-[var(--color-warning)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
