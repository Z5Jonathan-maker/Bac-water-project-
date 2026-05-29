import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { PageHeader } from "@/components/ui/page-header";
import { TrackForm } from "@/components/track-form";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Track Order",
  description:
    "Track your Steriva order. A tracking number is emailed when your order ships.",
  path: "/track-order",
});

export default function TrackOrderPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Orders"
        title="Track your order"
        lead={`A tracking number is emailed when your order ships, typically via ${siteConfig.shipping.carrier}. Enter it below to view the latest status.`}
      />

      <div className="mt-10 max-w-xl rounded-xl border border-border bg-card p-6">
        <TrackForm />
        <p className="mt-4 text-sm text-muted-foreground">
          Can&apos;t find your tracking number? Check your order confirmation
          email, or contact{" "}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="text-accent underline-offset-2 hover:underline"
          >
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </div>

      <div className="mt-8 max-w-xl text-sm text-muted-foreground">
        <p>
          Orders placed before {siteConfig.shipping.cutoff} on a business day
          typically ship the same day, with delivery usually in{" "}
          {siteConfig.shipping.deliveryEstimate}. See{" "}
          <Link
            href="/legal/shipping-returns"
            className="text-accent underline-offset-2 hover:underline"
          >
            Shipping &amp; Returns
          </Link>{" "}
          for details.
        </p>
      </div>
    </div>
  );
}
