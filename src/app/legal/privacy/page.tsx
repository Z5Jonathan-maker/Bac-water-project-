import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Prose } from "@/components/ui/prose";
import { LegalReviewNotice } from "@/components/legal-notice";
import { siteConfig } from "@/config/site.config";
import { LEGAL_LAST_UPDATED } from "@/config/legal.config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Steriva collects, uses, and protects your information. We collect only what we need to process orders and operate the Site.",
  path: "/legal/privacy",
});

const B = siteConfig.brand;
const EMAIL = siteConfig.contactEmail;

export default function PrivacyPage() {
  return (
    <div className="container-page py-14">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        lead={`Last updated: ${LEGAL_LAST_UPDATED}`}
      />
      <div className="mt-10">
        <LegalReviewNotice />
        <Prose>
          <h2>1. Overview</h2>
          <p>
            This policy explains what information {B} collects, how we use it, and
            your choices. We collect only what we need to process orders and
            operate the Site.
          </p>

          <h2>2. Information We Collect</h2>
          <ul>
            <li>
              <strong>Order information:</strong> name, shipping address, email,
              and order details you provide at checkout.
            </li>
            <li>
              <strong>Payment information:</strong> processed securely by our
              payment processor (e.g., Stripe). We do not store full card numbers
              on our servers.
            </li>
            <li>
              <strong>Marketing information:</strong> if you opt in, your email
              address for our researcher list.
            </li>
            <li>
              <strong>Technical information:</strong> standard log and analytics
              data (e.g., IP, browser, pages viewed) to operate and improve the
              Site.
            </li>
          </ul>

          <h2>3. How We Use Information</h2>
          <p>
            To process and ship orders, provide customer support, send
            transactional messages, send marketing emails only where you have
            opted in, prevent fraud, and comply with law.
          </p>

          <h2>4. Marketing Consent</h2>
          <p>
            We send marketing email only to people who have explicitly opted in.
            You can unsubscribe at any time using the link in any marketing email.
            We do not send marketing SMS and do not collect phone numbers for
            marketing.
          </p>

          <h2>5. Sharing</h2>
          <p>
            We share information only with service providers who help us operate
            (payment processing, shipping carriers, email/analytics providers) and
            as required by law. We do not sell your personal information.
          </p>

          <h2>6. Data Retention</h2>
          <p>
            We retain order records as needed for business and legal purposes and
            delete or anonymize data when no longer needed.
          </p>

          <h2>7. Security</h2>
          <p>
            We use reasonable technical and organizational measures to protect
            your information. No method of transmission is perfectly secure.
          </p>

          <h2>8. Your Rights</h2>
          <p>
            Depending on your jurisdiction (e.g., California/CCPA, EU/UK), you may
            have rights to access, correct, delete, or restrict use of your data.
            To exercise these, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We
            will respond as required by applicable law.
          </p>

          <h2>9. Cookies</h2>
          <p>
            We use cookies for cart functionality and analytics. You can control
            cookies through your browser settings.
          </p>

          <h2>10. Children</h2>
          <p>
            The Site is intended for business and research procurement and is not
            directed to children. We do not knowingly collect data from children.
          </p>

          <h2>11. Changes</h2>
          <p>
            We may update this policy; the “last updated” date reflects the latest
            version.
          </p>

          <h2>12. Contact</h2>
          <p>
            Privacy questions: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </Prose>
      </div>
    </div>
  );
}
