import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site.config";

export const alt = `${siteConfig.brand} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded, non-empty share image generated for every page by default. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
            <path
              d="M16 2.5 27.7 9v14L16 29.5 4.3 23V9L16 2.5Z"
              stroke="#0e7490"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M16 9c3 3.6 4.8 6.3 4.8 8.8a4.8 4.8 0 1 1-9.6 0C11.2 15.3 13 12.6 16 9Z"
              fill="#0e7490"
            />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 600, color: "#0b1220" }}>
            {siteConfig.brand}
          </span>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 26,
              color: "#0e7490",
              letterSpacing: 4,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Research / Laboratory Use Only
          </span>
          <span
            style={{
              fontSize: 64,
              fontWeight: 600,
              color: "#0b1220",
              lineHeight: 1.1,
              marginTop: 20,
              maxWidth: 980,
            }}
          >
            Sterile bacteriostatic water, documented per lot.
          </span>
        </div>

        {/* Footer strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            fontSize: 24,
            color: "#51606e",
          }}
        >
          <span>Third-Party Tested</span>
          <span style={{ color: "#e2e8ed" }}>·</span>
          <span>Per-Lot COAs</span>
          <span style={{ color: "#e2e8ed" }}>·</span>
          <span>Free Shipping</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
