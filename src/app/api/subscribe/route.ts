import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Email subscribe — STUB. Validates input and requires explicit consent.
 *
 * TODO(launch): wire this to a real email service provider (e.g. an ESP API).
 * It currently does not persist anything. Do not advertise a list you cannot
 * actually deliver to.
 */
export async function POST(req: Request) {
  let body: { email?: string; consent?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = (body.email || "").trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!emailOk) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }
  if (!body.consent) {
    return NextResponse.json({ error: "Consent is required." }, { status: 400 });
  }

  // No-op until an ESP is connected. Intentionally does not store the address.
  return NextResponse.json({ ok: true });
}
