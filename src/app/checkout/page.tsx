import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CheckoutView } from "@/components/checkout-view";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Checkout",
    description: "Confirm intended use and complete your Steriva order securely.",
    path: "/checkout",
  }),
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Checkout"
        title="Complete your order"
        lead="Confirm your intended use, then continue to our secure payment processor."
      />
      <CheckoutView />
    </div>
  );
}
