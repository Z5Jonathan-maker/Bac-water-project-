/**
 * stripe.ts — Server-only Stripe client.
 * Keys are read from environment variables and must NEVER be hardcoded.
 * See README + .env.example for required vars.
 */
import "server-only";
import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;

/**
 * Returns a configured Stripe client, or null if no key is set. The checkout
 * route degrades gracefully (clear error) when Stripe isn't configured yet,
 * so the rest of the site builds and runs without keys during development.
 */
export function getStripe(): Stripe | null {
  if (!secretKey) return null;
  return new Stripe(secretKey, {
    // Pin a version for predictable behavior; bump intentionally.
    apiVersion: "2026-05-27.dahlia",
    appInfo: { name: "Steriva Storefront" },
  });
}

export const isStripeConfigured = Boolean(secretKey);
