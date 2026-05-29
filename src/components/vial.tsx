import { cn } from "@/lib/utils";

/*
 * Body geometry (viewBox 96×168): straight interior walls run x:26→70,
 * y:44→142, then a rounded base to y:154. The liquid is drawn as a shaped
 * path that follows the silhouette — no <clipPath>/id, so the component is a
 * pure, dependency-free server component and renders safely many times per page.
 */
const TOP = 44;
const BOTTOM = 142;

const BODY =
  "M30 30 q-4 5 -4 14 v98 q0 12 12 12 h20 q12 0 12 -12 V44 q0 -9 -4 -14 Z";

function liquidPath(fill: number) {
  const f = Math.max(0, Math.min(1, fill));
  const level = BOTTOM - f * (BOTTOM - TOP);
  return `M26 ${level} H70 V${BOTTOM} q0 12 -12 12 H38 q-12 0 -12 -12 Z`;
}

/**
 * Precision vial illustration — the product motif. Monoline glass body with a
 * crimp cap, shaped liquid fill, graduation ticks, and a label band carrying
 * the volume in mono. Decorative (text labels accompany it in the DOM).
 */
export function Vial({
  volume,
  fill = 0.62,
  className,
}: {
  volume?: string;
  fill?: number;
  className?: string;
}) {
  const level = BOTTOM - Math.max(0, Math.min(1, fill)) * (BOTTOM - TOP);

  return (
    <svg
      viewBox="0 0 96 168"
      fill="none"
      aria-hidden="true"
      className={cn("h-20 w-auto", className)}
    >
      {/* Liquid */}
      <path d={liquidPath(fill)} className="fill-accent-soft" />
      <rect x="26" y={level - 1.5} width="44" height="3" className="fill-accent" opacity="0.45" />

      {/* Glass body */}
      <path d={BODY} className="stroke-foreground" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Neck + crimp cap */}
      <path d="M34 30 v-8 h28 v8" className="stroke-foreground" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="30" y="6" width="36" height="14" rx="2.5" className="fill-foreground" />
      <rect x="34" y="9" width="28" height="3" rx="1.5" className="fill-background" opacity="0.35" />

      {/* Graduation ticks */}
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

/** How many vials to draw for a pack size (visual cue, not literal count). */
export function packVisualCount(size: number): 1 | 2 | 3 {
  if (size <= 10) return 1;
  if (size <= 30) return 2;
  return 3;
}

/**
 * A cluster of vials that grows with pack size — bigger packs read as bigger
 * visually. Back vials sit lower-opacity and offset for depth; the front vial
 * carries the volume label.
 */
export function VialCluster({
  size,
  volume,
  className,
}: {
  size: number;
  volume?: string;
  className?: string;
}) {
  const n = packVisualCount(size);
  const width = 56 + (n - 1) * 13;

  return (
    <div className={cn("relative h-16", className)} style={{ width }}>
      {Array.from({ length: n }, (_, i) => {
        const isFront = i === n - 1;
        return (
          <span
            key={i}
            className={cn("absolute bottom-0", isFront ? "opacity-100" : "opacity-40")}
            style={{ left: `${i * 13}px`, zIndex: i }}
          >
            <Vial volume={isFront ? volume : undefined} className="h-16" />
          </span>
        );
      })}
    </div>
  );
}
