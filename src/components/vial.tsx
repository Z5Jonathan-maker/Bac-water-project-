import { cn } from "@/lib/utils";

/**
 * Precision vial illustration — the product motif. Monoline glass body with a
 * crimp cap, liquid fill, graduation ticks, and a label band carrying the
 * volume in mono. Uses design tokens (currentColor / accent) so it inherits
 * the palette. Decorative by default (text labels accompany it in the DOM).
 */
export function Vial({
  volume,
  fill = 0.62,
  className,
}: {
  volume?: string;
  /** Liquid fill ratio 0–1. */
  fill?: number;
  className?: string;
}) {
  // Body interior spans y: 34 → 150 (height 116). Liquid grows from the bottom.
  const top = 34;
  const bottom = 150;
  const liquidY = bottom - (bottom - top) * Math.max(0, Math.min(1, fill));

  return (
    <svg
      viewBox="0 0 96 168"
      fill="none"
      aria-hidden="true"
      className={cn("h-20 w-auto", className)}
    >
      <defs>
        <clipPath id="vial-body">
          <path d="M30 30 q-4 5 -4 14 v98 q0 12 12 12 h20 q12 0 12 -12 V44 q0 -9 -4 -14 Z" />
        </clipPath>
      </defs>

      {/* Liquid fill (clipped to body) */}
      <g clipPath="url(#vial-body)">
        <rect x="20" y={liquidY} width="56" height={bottom - liquidY + 6} className="fill-accent-soft" />
        <rect x="20" y={liquidY} width="56" height="3" className="fill-accent" opacity="0.5" />
      </g>

      {/* Glass body outline */}
      <path
        d="M30 30 q-4 5 -4 14 v98 q0 12 12 12 h20 q12 0 12 -12 V44 q0 -9 -4 -14 Z"
        className="stroke-foreground"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Neck */}
      <path d="M34 30 v-8 h28 v8" className="stroke-foreground" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Crimp cap */}
      <rect x="30" y="6" width="36" height="14" rx="2.5" className="fill-foreground" />
      <rect x="34" y="9" width="28" height="3" rx="1.5" className="fill-background" opacity="0.35" />

      {/* Graduation ticks on the upper-right of the glass */}
      <g className="stroke-muted-foreground" strokeWidth="1.5" strokeLinecap="round" opacity="0.7">
        <line x1="62" y1="52" x2="70" y2="52" />
        <line x1="66" y1="64" x2="70" y2="64" />
        <line x1="62" y1="76" x2="70" y2="76" />
      </g>

      {/* Label band */}
      <rect x="22" y="96" width="52" height="34" rx="2" className="fill-card stroke-border" strokeWidth="1.5" />
      <line x1="22" y1="103" x2="74" y2="103" className="stroke-accent" strokeWidth="2.5" />
      {volume && (
        <text
          x="48"
          y="121"
          textAnchor="middle"
          className="fill-foreground"
          style={{ fontFamily: "var(--font-mono)", fontSize: "15px", fontWeight: 600, letterSpacing: "0.02em" }}
        >
          {volume}
        </text>
      )}
    </svg>
  );
}
