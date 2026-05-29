import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Contact form — STUB. Validates input only.
 *
 * TODO(launch): forward submissions to the branded inbox (e.g. via an email
 * API or helpdesk). It currently does not send or persist anything.
 */
export async function POST(req: Request) {
  let body: { name?: string; email?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailOk || !message) {
    return NextResponse.json(
      { error: "Please provide your name, a valid email, and a message." },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true });
}
