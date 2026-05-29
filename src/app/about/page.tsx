import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical, FileText, ShieldCheck, Factory } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site.config";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Steriva supplies sterile, third-party-tested bacteriostatic water for research and laboratory environments — with batch-specific documentation and free shipping.",
  path: "/about",
});

const principles = [
  {
    icon: FlaskConical,
    title: "Research-grade, plainly stated",
    body: "Our products are sterile bacteriostatic water for research and laboratory use only. We describe them accurately — no medical claims, no overreach.",
  },
  {
    icon: FileText,
    title: "Documentation is the product",
    body: "Per-lot certificates of analysis are published as each batch clears. If a document doesn't exist yet, we say so rather than imply otherwise.",
  },
  {
    icon: ShieldCheck,
    title: "Third-party testing",
    body: "Every released lot is tested for endotoxin (LAL, USP <85>) and microbial contamination by an independent laboratory.",
  },
  {
    icon: Factory,
    title: "Made in the USA",
    body: "Sterile multi-dose vials, produced domestically, shipped free on every order and pack size.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="About"
        title="A precision lab-supply brand built on documentation."
        lead={`${siteConfig.brand} exists to make sterile bacteriostatic water easy to procure for research and laboratory work — with the paperwork to back every lot. We keep our language accurate and our certificates honest.`}
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {principles.map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent-soft">
              <Icon className="size-5 text-accent" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {body}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-muted-foreground">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Our standard
        </h2>
        <p>
          Bacteriostatic water is sterile water with a small amount of benzyl
          alcohol as a preservative, supplied in sealed multi-dose vials for
          research and laboratory use. It is a standard laboratory diluent, and
          we treat it as the precision supply it is.
        </p>
        <p>
          That means consistent intended-use language, accurate sterility claims,
          and a testing hub that reflects reality lot by lot. We don&apos;t
          fabricate certifications, comparison tables, or testimonials.
        </p>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/shop" className={cn(buttonVariants())}>
          Shop products
        </Link>
        <Link
          href="/coa"
          className={cn(buttonVariants({ variant: "outline" }))}
        >
          View testing &amp; COAs
        </Link>
      </div>
    </div>
  );
}
