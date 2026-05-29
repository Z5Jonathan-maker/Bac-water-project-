"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const fieldClass =
  "h-11 w-full rounded-md border border-input bg-surface px-3.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none";

/**
 * Contact form — name, email, message only. No phone collection (compliance).
 * Posts to /api/contact, a documented stub to be wired to email/helpdesk.
 */
export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("done");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-border bg-surface-subtle p-6">
        <p className="flex items-center gap-2 text-sm font-medium text-[var(--color-success)]">
          <Check className="size-4" aria-hidden="true" />
          Message sent — we&apos;ll reply by email shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input id="name" name="name" required className={fieldClass} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={fieldClass}
            autoComplete="email"
          />
        </div>
      </div>
      <div>
        <label htmlFor="orderId" className="mb-1.5 block text-sm font-medium">
          Order number <span className="text-muted-foreground">(optional)</span>
        </label>
        <input id="orderId" name="orderId" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-md border border-input bg-surface p-3.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none"
        />
      </div>
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>
      {status === "error" && (
        <p className="text-sm text-[var(--color-warning)]">
          Something went wrong. Please email us directly instead.
        </p>
      )}
    </form>
  );
}
