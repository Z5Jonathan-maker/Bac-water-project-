import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { LegalReviewNotice } from "@/components/legal-notice";
import { siteConfig } from "@/config/site.config";
import { LEGAL_LAST_UPDATED } from "@/config/legal.config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shipping & Returns",
  description:
    "Steriva shipping and returns policy. Free shipping on every order; sterile research materials cannot be returned once opened.",
  path: "/legal/shipping-returns",
});

const EMAIL = siteConfig.contactEmail;
const { carrier, cutoff, deliveryEstimate, returnWindowDays, refundWindow, country } =
  { ...siteConfig.shipping, country: siteConfig.country };

export default function ShippingReturnsPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Legal"
        title="Shipping & Returns Policy"
        lead={`Last updated: ${LEGAL_LAST_UPDATED}`}
      />
      <div className="mt-10">
        <LegalReviewNotice />
        <Prose>
          <h2>Shipping</h2>
          <ul>
            <li>
              <strong>Free shipping</strong> on every order, all pack sizes,
              domestic {country}.
            </li>
            <li>
              <strong>Processing time:</strong> orders placed before {cutoff} on a
              business day typically ship the same day; otherwise the next
              business day.
            </li>
            <li>
              <strong>Delivery:</strong> typically {deliveryEstimate} via {carrier}{" "}
              after dispatch. Delivery windows are estimates, not guarantees.
            </li>
            <li>
              <strong>Tracking:</strong> a tracking number is emailed when your
              order ships. Track via the Track Order page.
            </li>
            <li>
              <strong>Address accuracy:</strong> you are responsible for providing
              a correct shipping address. We are not liable for orders lost due to
              an incorrect address.
            </li>
          </ul>

          <h2>Returns</h2>
          <p>
            Because our products are sterile research materials, we cannot accept
            returns of opened or used product for safety and integrity reasons.
          </p>
          <ul>
            <li>
              <strong>Damaged or defective on arrival:</strong> contact us within{" "}
              {returnWindowDays} days of delivery with photos at{" "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and we will replace the
              affected product or issue a refund.
            </li>
            <li>
              <strong>Wrong item / shipping error:</strong> if we shipped the
              wrong product, we will correct it at no cost to you.
            </li>
            <li>
              <strong>Unopened product:</strong> if you need to return an
              unopened, undamaged order, contact us within {returnWindowDays} days;
              approved returns may be subject to a restocking fee and return
              shipping is the buyer&apos;s responsibility.
            </li>
            <li>
              <strong>Refunds:</strong> approved refunds are issued to the original
              payment method within {refundWindow} of our receiving/confirming the
              return.
            </li>
          </ul>

          <h2>Contact</h2>
          <p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </Prose>
      </div>
    </div>
  );
}
