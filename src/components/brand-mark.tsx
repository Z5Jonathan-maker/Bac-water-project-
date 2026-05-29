import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site.config";

/**
 * Steriva mark — a precision hexagon (lab/assay motif) enclosing a sterile
 * droplet. Monoline, single-accent, no emoji. Scales cleanly at any size.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-7", className)}
    >
      <path
        d="M16 2.5 27.7 9v14L16 29.5 4.3 23V9L16 2.5Z"
        className="stroke-accent"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 9c3 3.6 4.8 6.3 4.8 8.8a4.8 4.8 0 1 1-9.6 0C11.2 15.3 13 12.6 16 9Z"
        className="fill-accent"
      />
    </svg>
  );
}

/** Wordmark lockup: mark + tight grotesque logotype. */
export function BrandLockup({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <BrandMark className={markClassName} />
      <span className="text-lg font-semibold tracking-tight text-foreground">
        {siteConfig.brand}
      </span>
    </span>
  );
}
