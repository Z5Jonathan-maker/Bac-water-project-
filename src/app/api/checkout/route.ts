import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { resolveSku } from "@/lib/products";
import { siteConfig } from "@/config/site.config";

export const runtime = "nodejs";

interface CheckoutBody {
  items?: { sku: string; qty: number }[];
  intentConfirmed?: boolean;
}

export async function POST(req: Request) {
  let body: CheckoutBody;
  try {
    body = (await req.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Compliance gate: the research/lab intent must be confirmed.
  if (!body.intentConfirmed) {
    return NextResponse.json(
      { error: "Please confirm this purchase is for research / laboratory use." },
      { status: 400 },
    );
  }

  if (!body.items?.length) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    // Honest, non-leaky message while keys aren't configured (e.g. local dev).
    return NextResponse.json(
      {
        error:
          "Payments aren't configured yet. Set STRIPE_SECRET_KEY to enable checkout.",
      },
      { status: 503 },
    );
  }

  // Build line items from the SERVER-side catalog — never trust client prices.
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const { sku, qty } of body.items) {
    const resolved = resolveSku(sku);
    if (!resolved) {
      return NextResponse.json(
        { error: `Unknown product: ${sku}` },
        { status: 400 },
      );
    }
    const quantity = Math.max(1, Math.min(99, Math.floor(qty)));
    lineItems.push({
      quantity,
      price_data: {
        currency: "usd",
        unit_amount: resolved.tier.priceCents,
        product_data: {
          name: `${resolved.line.name} — ${resolved.tier.size}-vial pack`,
          description: "Research / laboratory use only. Not for human consumption.",
          metadata: { sku },
        },
      },
    });
  }

  const origin = req.headers.get("origin") || siteConfig.url;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      // Free domestic shipping baked into price; collect a US shipping address.
      shipping_address_collection: { allowed_countries: ["US"] },
      billing_address_collection: "auto",
      phone_number_collection: { enabled: false },
      automatic_tax: { enabled: false },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout`,
      metadata: {
        intended_use: "research_laboratory_only",
        intent_confirmed: "true",
      },
      payment_intent_data: {
        // The descriptor customers see must match the brand to reduce disputes.
        // Final descriptor is also governed by Stripe account settings.
        statement_descriptor_suffix: siteConfig.billingDescriptor.slice(0, 22),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("[checkout] Stripe error:", err);
    return NextResponse.json(
      { error: "Could not create a checkout session. Please try again." },
      { status: 502 },
    );
  }
}
