import type { Metadata } from "next";
import Link from "next/link";
import { Mail, FileText, Truck } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/config/site.config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Steriva about orders, certificates of analysis, shipping, or returns. We respond by email.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        lead="Questions about an order, a certificate of analysis, or shipping? Send us a message and we'll reply by email."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-2xl">
          <ContactForm />
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <Mail className="size-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold">Email us</h2>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-1 block text-sm text-accent underline-offset-2 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <FileText className="size-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold">Looking for a COA?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Per-lot certificates live on the{" "}
              <Link href="/coa" className="text-accent underline-offset-2 hover:underline">
                COA / Testing hub
              </Link>
              .
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <Truck className="size-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold">Order status</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Track shipments on the{" "}
              <Link
                href="/track-order"
                className="text-accent underline-offset-2 hover:underline"
              >
                Track Order
              </Link>{" "}
              page.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
