import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { FaqAccordion } from "@/components/faq-accordion";
import { faqItems } from "@/config/faq.config";
import { siteConfig } from "@/config/site.config";
import { pageMetadata } from "@/lib/seo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about Steriva bacteriostatic water: what it is, sizes, intended use, certificates of analysis, testing, storage, shipping, and returns. Research / laboratory use only.",
  path: "/faq",
});

/** FAQPage JSON-LD for rich results. */
function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export default function FaqPage() {
  return (
    <div className="container-page py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <PageHeader
        eyebrow="Support"
        title="Frequently asked questions"
        lead="Everything about the product, testing, ordering, and shipping. Still have a question?"
      />

      <div className="mt-10 max-w-3xl">
        <FaqAccordion items={faqItems} />
      </div>

      <div className="mt-10 max-w-3xl rounded-xl border border-border bg-surface-subtle p-6">
        <p className="text-sm text-muted-foreground">
          Can&apos;t find what you need? Email{" "}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="text-accent underline-offset-2 hover:underline"
          >
            {siteConfig.contactEmail}
          </a>{" "}
          or reach us through the contact page.
        </p>
        <Link
          href="/contact"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-4")}
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
