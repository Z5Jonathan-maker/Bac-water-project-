/**
 * seo.ts — Metadata helpers and JSON-LD structured-data builders.
 * Guarantees every page ships complete, non-empty OpenGraph + Twitter meta.
 */
import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { getLines, lowestPerVialCents } from "@/lib/products";
import { formatUSD } from "@/lib/utils";

const baseUrl = siteConfig.url;

interface PageMetaInput {
  title: string;
  description: string;
  /** Route path, e.g. "/shop". Used for canonical + OG url. */
  path: string;
}

/**
 * Build complete per-page metadata. OG/Twitter images resolve to the
 * route-level opengraph-image (set at the app root), so every page shares
 * a real, non-empty image automatically.
 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = `${baseUrl}${path}`;
  const fullTitle = `${title} · ${siteConfig.brand}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.brand,
      title: fullTitle,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

/** Organization JSON-LD for the homepage. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    alternateName: siteConfig.brand,
    url: baseUrl,
    email: siteConfig.contactEmail,
    description: siteConfig.description,
    areaServed: siteConfig.country,
  };
}

/** WebSite JSON-LD for the homepage. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.brand,
    url: baseUrl,
  };
}

/** Product JSON-LD for each product line (uses lowest per-vial as offer floor). */
export function productJsonLd() {
  return getLines().map((line) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: line.name,
    description: line.summary,
    brand: { "@type": "Brand", name: siteConfig.brand },
    category: "Laboratory Supplies",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: (Math.min(...line.tiers.map((t) => t.priceCents)) / 100).toFixed(2),
      highPrice: (Math.max(...line.tiers.map((t) => t.priceCents)) / 100).toFixed(2),
      offerCount: line.tiers.length,
      availability: "https://schema.org/InStock",
    },
    // Human-readable note for richer context (not a schema field consumer).
    additionalProperty: {
      "@type": "PropertyValue",
      name: "From",
      value: `${formatUSD(lowestPerVialCents(line))} / vial`,
    },
  }));
}
