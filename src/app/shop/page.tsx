import type { Metadata } from "next";
import { Truck, ShieldCheck, FileText } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ShopExperience } from "@/components/shop/shop-experience";
import { TrustStrip } from "@/components/trust-strip";
import { pageMetadata } from "@/lib/seo";
import { getPrimaryLine } from "@/lib/products";
import type { LineId } from "@/config/products.config";
import { microcopy } from "@/config/site.config";

export const metadata: Metadata = pageMetadata({
  title: "Shop",
  description:
    "Sterile bacteriostatic water in 10ML and 3ML multi-dose vials, available in six pack sizes. Per-vial pricing shown. Free shipping on every order. Research / laboratory use only.",
  path: "/shop",
});

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ line?: string }>;
}) {
  const params = await searchParams;
  const requested = params.line;
  const initialLine: LineId =
    requested === "3ml" || requested === "10ml"
      ? (requested as LineId)
      : getPrimaryLine().id;

  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Catalog"
        title="Sterile bacteriostatic water"
        lead="Choose a vial size, then a pack tier. Per-vial pricing improves with volume — and shipping is always free."
      />

      <div className="mt-10">
        <ShopExperience initialLine={initialLine} />
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Truck,
            title: "Free shipping",
            body: "Every order, every pack size, domestic US.",
          },
          {
            icon: ShieldCheck,
            title: "Third-party tested",
            body: "Per-lot endotoxin and microbial testing.",
          },
          {
            icon: FileText,
            title: "Documented",
            body: "Batch-specific certificates on the COA hub.",
          },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-5">
            <Icon className="size-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <TrustStrip />
        <p className="mt-6 text-center text-xs text-muted-foreground">
          {microcopy.disclosure}
        </p>
      </div>
    </div>
  );
}
