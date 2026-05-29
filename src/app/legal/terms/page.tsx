import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { LegalReviewNotice } from "@/components/legal-notice";
import { siteConfig } from "@/config/site.config";
import { LEGAL_LAST_UPDATED } from "@/config/legal.config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Compliance",
  description:
    "Steriva Terms of Service & Compliance Policy. Products are sterile bacteriostatic water for research / laboratory use only.",
  path: "/legal/terms",
});

const B = siteConfig.brand;
const EMAIL = siteConfig.contactEmail;

export default function TermsPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service & Compliance Policy"
        lead={`Last updated: ${LEGAL_LAST_UPDATED}`}
      />
      <div className="mt-10">
        <LegalReviewNotice />
        <Prose>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing {B} (“we,” “us,” “the Site”) or placing an order, you
            agree to these Terms. If you do not agree, do not use the Site.
          </p>

          <h2>2. Intended Use — Research / Laboratory Only</h2>
          <p>
            All products sold by {B} are sterile bacteriostatic water intended
            strictly for research and laboratory use. Products are not sold for,
            and must not be used for, human or animal consumption, injection, or
            any therapeutic, diagnostic, or clinical purpose. By purchasing, you
            represent that you are acquiring the product for legitimate research
            or laboratory applications and that you will handle and store it in
            accordance with your facility&apos;s protocols and all applicable law.
          </p>

          <h2>3. No Medical Claims</h2>
          <p>
            {B} makes no representation that its products are safe or effective
            for any medical use. Nothing on the Site constitutes medical advice.
            Product descriptions, certificates of analysis, and specifications are
            provided for informational and research-procurement purposes only.
          </p>

          <h2>4. Buyer Responsibility & Compliance</h2>
          <p>
            You are solely responsible for ensuring that your purchase,
            possession, and use of the product complies with all federal, state,
            and local laws and regulations applicable to you and your
            jurisdiction. You agree not to resell, relabel, or distribute the
            product for human or animal use.
          </p>

          <h2>5. Eligibility</h2>
          <p>
            You represent that you have the legal capacity to enter into this
            agreement and that all information you provide is accurate.
          </p>

          <h2>6. Orders & Acceptance</h2>
          <p>
            All orders are subject to acceptance and product availability. We
            reserve the right to refuse or cancel any order, including orders we
            reasonably believe are intended for prohibited use, and to limit
            quantities.
          </p>

          <h2>7. Pricing</h2>
          <p>
            Prices are listed in USD and include standard domestic shipping. We
            may change prices at any time; the price at checkout governs your
            order.
          </p>

          <h2>8. Disclaimer of Warranties</h2>
          <p>
            Products are provided “as is” to the maximum extent permitted by law.
            Except for the sterility and specification representations stated on
            the applicable certificate of analysis, we disclaim all warranties,
            express or implied, including merchantability and fitness for a
            particular purpose.
          </p>

          <h2>9. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, {B}&apos;s total liability for
            any claim arising from a product or these Terms shall not exceed the
            amount you paid for the product giving rise to the claim. We are not
            liable for any indirect, incidental, or consequential damages,
            including any damages arising from misuse of the product.
          </p>

          <h2>10. Indemnification</h2>
          <p>
            You agree to indemnify and hold {B} harmless from any claim arising
            out of your use, handling, resale, or misuse of the product, or your
            violation of these Terms or applicable law.
          </p>

          <h2>11. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the State of{" "}
            {siteConfig.governingState}, without regard to conflict-of-law
            principles. Any dispute shall be resolved in {siteConfig.venue}.
          </p>

          <h2>12. Changes</h2>
          <p>
            We may update these Terms at any time. Continued use of the Site after
            changes constitutes acceptance.
          </p>

          <h2>13. Contact</h2>
          <p>
            Questions about these Terms: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </Prose>
      </div>
    </div>
  );
}
