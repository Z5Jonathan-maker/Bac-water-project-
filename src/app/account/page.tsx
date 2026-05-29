import type { Metadata } from "next";
import Link from "next/link";
import { Receipt, Truck, Mail, ShoppingCart } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Account",
  description:
    "Manage your Steriva orders. We use secure guest checkout — receipts and tracking are emailed for every order.",
  path: "/account",
});

const cards = [
  {
    icon: Receipt,
    title: "Receipts & invoices",
    body: "A payment receipt is emailed by our processor immediately after checkout. Keep it for your records and reorders.",
  },
  {
    icon: Truck,
    title: "Order tracking",
    body: "A tracking number is emailed when your order ships. Look it up any time on the Track Order page.",
    href: "/track-order",
    cta: "Track an order",
  },
  {
    icon: Mail,
    title: "Order help",
    body: "Need to update an address, ask about a lot, or report an issue? Email us and reference your order number.",
    href: "/contact",
    cta: "Contact support",
  },
];

export default function AccountPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Account"
        title="Your orders"
        lead={`${siteConfig.brand} uses secure guest checkout — no password to manage. Every order's receipt and tracking are sent to your email.`}
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cards.map(({ icon: Icon, title, body, href, cta }) => (
          <div
            key={title}
            className="flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-accent-soft">
              <Icon className="size-5 text-accent" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold">{title}</h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{body}</p>
            {href && cta && (
              <Link
                href={href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "mt-5 self-start",
                )}
              >
                {cta}
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Link href="/shop" className={cn(buttonVariants())}>
          <ShoppingCart className="size-4" /> Start an order
        </Link>
      </div>
    </div>
  );
}
