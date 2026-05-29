import Link from "next/link";
import {
  ArrowRight,
  FileText,
  FlaskConical,
  Microscope,
  PackageCheck,
} from "lucide-react";
import { microcopy } from "@/config/site.config";
import { productSpecs } from "@/config/products.config";
import { faqItems } from "@/config/faq.config";
import { getLines, lowestPerVialCents } from "@/lib/products";
import { formatUSD } from "@/lib/utils";
import { organizationJsonLd, websiteJsonLd, productJsonLd } from "@/lib/seo";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrustStrip } from "@/components/trust-strip";
import { FaqAccordion } from "@/components/faq-accordion";
import { Vial } from "@/components/vial";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const lines = getLines();
  const jsonLd = [organizationJsonLd(), websiteJsonLd(), ...productJsonLd()];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-accent-soft/40 to-surface">
        <div className="bg-blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <Badge variant="soft">
              <FlaskConical className="size-3.5" aria-hidden="true" />
              Research / Laboratory Use Only
            </Badge>
            <h1 className="mt-5 font-display text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Sterile bacteriostatic water,{" "}
              <span className="text-accent">documented per lot.</span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              {microcopy.heroSubline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className={cn(buttonVariants({ size: "lg" }))}>
                Shop vials <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/coa"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                <FileText className="size-4" /> View testing &amp; COAs
              </Link>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              {microcopy.disclosure}
            </p>
          </div>

          {/* Product + spec card visual */}
          <div className="flex flex-col items-center gap-6">
            <Vial volume="10ML" className="h-44" />
            <div className="w-full rounded-2xl border border-border bg-card p-6 shadow-md">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  Specification
                </span>
                <Microscope className="size-5 text-muted-foreground" aria-hidden="true" />
              </div>
              <dl className="mt-4 space-y-3">
                {productSpecs.slice(0, 5).map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 text-sm"
                  >
                    <dt className="text-muted-foreground">{spec.label}</dt>
                    <dd className="text-right font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="container-page pb-12">
          <TrustStrip />
        </div>
      </section>

      {/* Product overview */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <SectionLabel n="01">Catalog</SectionLabel>
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              Two lines. Six pack sizes. Better per-vial value at volume.
            </h2>
            <p className="mt-3 text-muted-foreground">
              The 10ML line is our hero presentation. Need a smaller format?
              Switch to 3ML on the shop page. Per-vial pricing is shown on every
              tier.
            </p>
          </div>
          <Link href="/shop" className={cn(buttonVariants({ variant: "ghost" }))}>
            All pack sizes <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {lines.map((line) => (
            <div
              key={line.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-7"
            >
              <div className="flex items-start justify-between">
                <Vial volume={line.volume} className="h-28" />
                {line.primary && <Badge variant="soft">Hero line</Badge>}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{line.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {line.summary}
              </p>
              <div className="mt-5 flex items-end justify-between border-t border-border pt-5">
                <div>
                  <p className="text-xs text-muted-foreground">From</p>
                  <p className="text-xl font-semibold tabular-nums">
                    {formatUSD(lowestPerVialCents(line))}{" "}
                    <span className="text-sm font-normal text-muted-foreground">
                      / vial
                    </span>
                  </p>
                </div>
                <Link
                  href={`/shop?line=${line.id}`}
                  className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                >
                  Shop {line.volume}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COA / testing proof — dark feature band */}
      <section className="relative overflow-hidden bg-foreground text-background">
        <div className="bg-blueprint pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
        <div className="container-page relative grid gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-xs font-medium text-accent">02</span>
              <span className="h-px w-8 bg-accent" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-background/60">
                Verification
              </span>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              Per-lot certificates, not marketing claims.
            </h2>
            <p className="mt-3 text-background/70">
              Every released lot is tested by a third-party laboratory. Each
              certificate lists the lot number, test date, methods, identity, and
              storage — published batch by batch as lots clear.
            </p>
            <Link
              href="/coa"
              className={cn(
                buttonVariants(),
                "mt-6 bg-background text-foreground hover:bg-background/90",
              )}
            >
              <FileText className="size-4" /> Open the COA / Testing hub
            </Link>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: FlaskConical,
                title: "Endotoxin (LAL, USP <85>)",
                body: "Bacterial endotoxin testing on every released lot.",
              },
              {
                icon: Microscope,
                title: "Microbial testing",
                body: "Checked for microbial contamination per lot.",
              },
              {
                icon: FileText,
                title: "Batch-specific COAs",
                body: "Lot number, test date, method, identity, storage.",
              },
              {
                icon: PackageCheck,
                title: "Sterile presentation",
                body: "Sealed multi-dose vials, made in the USA.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-xl border border-background/15 bg-background/5 p-5"
              >
                <Icon className="size-5 text-accent" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-background/65">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Full specs — technical mono data table */}
      <section className="container-page py-20">
        <SectionLabel n="03">Specification</SectionLabel>
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Specifications
          </h2>
          <span className="hidden font-mono text-xs uppercase tracking-widest text-muted-foreground sm:block">
            Spec sheet
          </span>
        </div>
        <div className="mt-8 overflow-hidden rounded-xl border border-border">
          <table className="w-full text-sm">
            <caption className="sr-only">Product specifications</caption>
            <tbody>
              {productSpecs.map((spec, i) => (
                <tr
                  key={spec.label}
                  className={cn(
                    "border-b border-border last:border-0",
                    i % 2 === 1 && "bg-surface-subtle/60",
                  )}
                >
                  <th
                    scope="row"
                    className="w-2/5 px-5 py-3.5 text-left align-top font-medium text-muted-foreground"
                  >
                    {spec.label}
                  </th>
                  <td className="px-5 py-3.5 font-mono text-foreground">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="border-t border-border bg-surface-subtle">
        <div className="container-page py-20">
          <SectionLabel n="04">Support</SectionLabel>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              Frequently asked
            </h2>
            <Link href="/faq" className={cn(buttonVariants({ variant: "ghost" }))}>
              All questions <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-8">
            <FaqAccordion items={faqItems.slice(0, 5)} />
          </div>
        </div>
      </section>

      {/* Final CTA — confident accent band */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-2xl bg-accent px-8 py-16 text-center text-accent-foreground">
          <div className="bg-blueprint pointer-events-none absolute inset-0 opacity-15" aria-hidden="true" />
          <h2 className="relative font-display text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Order sterile, documented bacteriostatic water.
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-accent-foreground/80">
            Free shipping on every order and pack size. Per-lot documentation.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Link
              href="/shop"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-background text-foreground hover:bg-background/90",
              )}
            >
              Shop now <ArrowRight className="size-4" />
            </Link>
          </div>
          <p className="relative mt-6 text-xs text-accent-foreground/70">
            {microcopy.disclosure}
          </p>
        </div>
      </section>
    </>
  );
}

/** Editorial section marker: number · rule · label (mono, technical). */
function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="font-mono text-xs font-medium text-accent">{n}</span>
      <span className="h-px w-8 bg-accent" />
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {children}
      </span>
    </div>
  );
}
