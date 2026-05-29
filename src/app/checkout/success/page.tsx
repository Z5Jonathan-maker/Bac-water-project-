import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Mail, Truck } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { ClearCartOnMount } from "@/components/checkout-success";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Order confirmed",
    description: "Thank you for your Steriva order.",
    path: "/checkout/success",
  }),
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <div className="container-page py-20">
      <ClearCartOnMount />
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent-soft">
          <CheckCircle2 className="size-7 text-accent" aria-hidden="true" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">
          Order confirmed
        </h1>
        <p className="mt-3 text-muted-foreground">
          Thank you — your order has been received. A receipt has been emailed to
          you, and a tracking number will follow when your order ships.
        </p>

        <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <Mail className="size-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold">Check your email</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your payment receipt is on its way from our processor.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <Truck className="size-5 text-accent" aria-hidden="true" />
            <h2 className="mt-3 text-sm font-semibold">Shipping</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Orders before {siteConfig.shipping.cutoff} typically ship same day.
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            Back to home
          </Link>
          <Link href="/track-order" className={cn(buttonVariants())}>
            Track order
          </Link>
        </div>
      </div>
    </div>
  );
}
