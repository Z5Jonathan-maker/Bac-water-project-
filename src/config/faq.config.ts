/**
 * faq.config.ts — FAQ content (Section 4, used verbatim; cutoff/return values
 * are interpolated from site.config.ts so they never contradict other pages).
 */
import { siteConfig } from "./site.config";

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What is bacteriostatic water?",
    answer:
      "Bacteriostatic water is sterile water containing a small amount of benzyl alcohol as a preservative, which inhibits the growth of bacteria and allows a sealed multi-dose vial to be accessed over time under proper laboratory protocol. Our product is supplied as a sterile multi-dose vial for research and laboratory use only.",
  },
  {
    question: "What sizes do you offer?",
    answer:
      "Two vial sizes — 10ML and 3ML — each available in 10, 20, 30, 50, 100, and 200-vial packs. Per-vial pricing improves as pack size increases.",
  },
  {
    question: "Is this for human use?",
    answer:
      "No. All products are for research and laboratory use only and are not for human or animal consumption. Please see our Terms & Compliance page.",
  },
  {
    question: "Do I need a prescription or license to order?",
    answer:
      "Our products are sold as standalone sterile research materials. At checkout you confirm the purchase is for research/laboratory use. You are responsible for ensuring your purchase and use comply with the laws of your jurisdiction.",
  },
  {
    question: "Do you provide a Certificate of Analysis (COA)?",
    answer:
      "Yes — per-lot documentation is published on our COA / Testing page, including lot number, test date, and testing method. Per-lot certificates are published as each lot is released; see the COA / Testing page for current availability.",
  },
  {
    question: "How is the product tested?",
    answer:
      "Per-lot testing covers endotoxin (LAL, USP <85>) and microbial contamination, performed by a third-party lab. Certificates are posted by lot.",
  },
  {
    question: "How should I store it?",
    answer:
      "Store according to the product label and your laboratory protocol. Keep vials sealed in their packaging until use, and protect from unnecessary heat and direct light.",
  },
  {
    question: "How much is shipping?",
    answer: "Shipping is free on every order and pack size.",
  },
  {
    question: "How fast will my order arrive?",
    answer: `Orders placed before ${siteConfig.shipping.cutoff} on a business day typically ship same day, with delivery usually in ${siteConfig.shipping.deliveryEstimate}. A tracking number is emailed when your order ships.`,
  },
  {
    question: "What is your return policy?",
    answer:
      "Because the product is a sterile research material, we cannot accept returns of opened product. Damaged, defective, or incorrectly shipped orders are replaced or refunded — see Shipping & Returns.",
  },
  {
    question: "How do I contact you?",
    answer: `Email ${siteConfig.contactEmail} or use the Contact page.`,
  },
];
