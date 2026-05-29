"use client";

import * as React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Email capture with EXPLICIT consent + privacy link (required for compliance).
 * Posts to /api/subscribe — a documented stub that must be wired to a real
 * email service provider before launch. No SMS, no phone collection.
 */
export function NewsletterSignup() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent: true }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="flex items-center gap-2 text-sm text-[var(--color-success)]">
        <Check className="size-4" aria-hidden="true" />
        Thanks — you&apos;re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@lab.org"
          className="h-11 flex-1 rounded-md border border-input bg-surface px-3.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none"
        />
        <Button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Submitting…" : "Subscribe"}
        </Button>
      </div>
      <label className="flex items-start gap-2 text-xs text-muted-foreground">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-4 rounded border-input accent-[var(--color-accent)]"
        />
        <span>
          I consent to receive occasional research-supply updates by email and have
          read the{" "}
          <Link href="/legal/privacy" className="text-accent underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          . Unsubscribe anytime.
        </span>
      </label>
      {status === "error" && (
        <p className="text-xs text-[var(--color-warning)]">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  );
}
