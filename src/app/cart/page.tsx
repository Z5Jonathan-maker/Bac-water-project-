import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { CartView } from "@/components/cart-view";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Cart",
    description: "Review your Steriva order before checkout.",
    path: "/cart",
  }),
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <div className="container-page py-14">
      <PageHeader title="Your cart" />
      <CartView />
    </div>
  );
}
