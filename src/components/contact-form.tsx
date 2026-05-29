"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-md border bg-surface px-3.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (!data.name.trim()) e.name = "Please enter your name.";
  if (!data.email.trim()) e.email = "Please enter your email.";
  else if (!EMAIL_RE.test(data.email.trim())) e.email = "Enter a valid email address.";
  if (!data.message.trim()) e.message = "Please enter a message.";
  return e;
}

/**
 * Contact form — name, email, message only. No phone collection (compliance).
 * Inline, accessible field validation. Posts to /api/contact (documented stub).
 */
export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [errors, setErrors] = React.useState<Errors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      orderId: String(fd.get("orderId") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Focus the first invalid field for keyboard/AT users.
      const first = (Object.keys(found) as (keyof Errors)[])[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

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

  function clearError(field: keyof Errors) {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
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
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          autoComplete="name"
          error={errors.name}
          onInput={() => clearError("name")}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          onInput={() => clearError("email")}
        />
      </div>
      <Field id="orderId" label="Order number" optional />
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          onInput={() => clearError("message")}
          className={cn(
            fieldBase,
            "p-3.5",
            errors.message ? "border-[var(--color-warning)]" : "border-input",
          )}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-[var(--color-warning)]">
            {errors.message}
          </p>
        )}
      </div>
      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send message"}
      </Button>
      {status === "error" && (
        <p role="alert" className="text-sm text-[var(--color-warning)]">
          Something went wrong. Please email us directly instead.
        </p>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  optional,
  error,
  onInput,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  error?: string;
  onInput?: () => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional && <span className="text-muted-foreground"> (optional)</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        onInput={onInput}
        className={cn(
          fieldBase,
          "h-11",
          error ? "border-[var(--color-warning)]" : "border-input",
        )}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-[var(--color-warning)]">
          {error}
        </p>
      )}
    </div>
  );
}
