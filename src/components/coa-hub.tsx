import { FileText, FileClock, Download, FlaskConical } from "lucide-react";
import { coaRecords, type CoaRecord } from "@/config/coa.config";
import { getLine } from "@/lib/products";
import { microcopy } from "@/config/site.config";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * COA / Testing hub — the structural trust engine. Renders real per-lot
 * certificates from coa.config.ts, with an honest empty state when none exist
 * yet. Never claims a downloadable document that isn't present.
 */
export function CoaHub() {
  const published = coaRecords.filter((r) => r.status === "published");
  const pending = coaRecords.filter((r) => r.status === "pending");

  if (coaRecords.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-10">
      {published.length > 0 && (
        <section aria-label="Published certificates">
          <ul className="grid gap-4 md:grid-cols-2">
            {published.map((rec) => (
              <CoaCard key={rec.lot} record={rec} />
            ))}
          </ul>
        </section>
      )}

      {pending.length > 0 && (
        <section aria-label="Pending lots">
          <h2 className="mb-3 text-sm font-semibold text-muted-foreground">
            Lots in testing
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {pending.map((rec) => (
              <CoaCard key={rec.lot} record={rec} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function CoaCard({ record }: { record: CoaRecord }) {
  const line = getLine(record.line);
  const isPublished = record.status === "published" && record.pdf;

  return (
    <li className="flex flex-col rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-sm font-semibold text-foreground">
            Lot {record.lot}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {line?.volume} · Tested {record.testDate}
          </p>
        </div>
        {isPublished ? (
          <Badge variant="success">
            <FileText className="size-3.5" aria-hidden="true" /> Published
          </Badge>
        ) : (
          <Badge variant="warning">
            <FileClock className="size-3.5" aria-hidden="true" /> Pending
          </Badge>
        )}
      </div>

      <dl className="mt-4 space-y-2 text-sm">
        <Row label="Identity" value={record.identity} />
        <Row label="Methods" value={record.methods.join(" · ")} />
        <Row label="Storage" value={record.storage} />
      </dl>

      {isPublished ? (
        <a
          href={record.pdf!}
          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-5")}
          target="_blank"
          rel="noopener noreferrer"
          download
        >
          <Download className="size-4" /> Download certificate (PDF)
        </a>
      ) : (
        <p className="mt-5 text-xs text-muted-foreground">
          Certificate publishes when third-party testing for this lot completes.
        </p>
      )}
    </li>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="w-20 shrink-0 text-muted-foreground">{label}</dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-border bg-surface-subtle p-10 text-center">
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent-soft">
        <FlaskConical className="size-6 text-accent" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-semibold">Documentation pending per lot</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        {microcopy.coaEmptyState}
      </p>
      <p className="mx-auto mt-4 max-w-md text-xs text-muted-foreground">
        Every released lot is tested by a third-party laboratory for endotoxin
        (LAL, USP&nbsp;&lt;85&gt;) and microbial contamination. Certificates are
        posted here, batch by batch, as each lot clears.
      </p>
    </div>
  );
}
