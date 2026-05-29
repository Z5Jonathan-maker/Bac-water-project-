import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CoaHub } from "@/components/coa-hub";
import { CoaMethodology, CoaSpecimen } from "@/components/coa-methodology";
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

      <CoaMethodology />

      <CoaSpecimen />
    </div>
  );
}
