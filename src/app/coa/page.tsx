import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CoaHub } from "@/components/coa-hub";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "COA / Testing",
  description:
    "Per-lot certificates of analysis for Steriva bacteriostatic water: lot number, test date, methods (endotoxin LAL USP <85>, microbial), identity, and storage. Published batch by batch.",
  path: "/coa",
});

export default function CoaPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Documentation"
        title="COA / Testing hub"
        lead="Batch-specific certificates of analysis for every released lot — endotoxin (LAL, USP <85>) and microbial testing by a third-party laboratory. Documents are published per lot as each batch clears."
      />

      <div className="mt-10">
        <CoaHub />
      </div>

      <section className="mt-14 rounded-xl border border-border bg-surface-subtle p-6">
        <h2 className="text-base font-semibold">What each certificate covers</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Lot number", "The specific manufacturing batch the document certifies."],
            ["Test date", "When third-party testing was performed for the lot."],
            ["Methods", "Endotoxin (LAL, USP <85>) and microbial enumeration."],
            ["Identity & storage", "Product identity and recommended storage."],
          ].map(([label, body]) => (
            <div key={label}>
              <dt className="text-sm font-semibold">{label}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
