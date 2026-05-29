import { AlertTriangle } from "lucide-react";

/**
 * Attorney-review banner shown atop legal templates. These pages are starting
 * templates, not legal advice (see packet Section 3).
 */
export function LegalReviewNotice() {
  return (
    <div className="mb-8 flex items-start gap-3 rounded-lg border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/10 px-4 py-3 text-sm text-[var(--color-warning)]">
      <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>
        <strong className="font-semibold">Template pending legal review.</strong>{" "}
        This page is a starting template, not legal advice. Have an attorney
        licensed in your state review and finalize it before launch.
      </p>
    </div>
  );
}
