import { Beaker, FlaskConical, Microscope, FileCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const steps = [
  {
    icon: Beaker,
    n: "01",
    title: "Lot sampling",
    body: "Representative units are pulled from each manufactured lot under controlled conditions before release.",
  },
  {
    icon: FlaskConical,
    n: "02",
    title: "Endotoxin — LAL, USP <85>",
    body: "Bacterial endotoxin is quantified by Limulus Amebocyte Lysate assay against the USP <85> method.",
  },
  {
    icon: Microscope,
    n: "03",
    title: "Microbial testing",
    body: "Each lot is examined for microbial contamination by a third-party laboratory.",
  },
  {
    icon: FileCheck,
    n: "04",
    title: "Certificate issued",
    body: "Results are recorded on a batch-specific certificate and published here when the lot clears.",
  },
];

/** How each lot is tested — gives the trust hub real substance pre-launch. */
export function CoaMethodology() {
  return (
    <section className="mt-16">
      <h2 className="text-xl font-semibold tracking-tight">How every lot is tested</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Testing is performed by an independent laboratory. We publish the
        resulting certificate per lot — never a generic claim.
      </p>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, n, title, body }) => (
          <li
            key={n}
            className="relative rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent-soft">
                <Icon className="size-5 text-accent" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">{n}</span>
            </div>
            <h3 className="mt-4 text-sm font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/**
 * Example certificate format — shows buyers exactly what a per-lot COA
 * contains. Clearly marked as a specimen; result values are intentionally
 * blank ("—") so nothing implies a real measurement.
 */
export function CoaSpecimen() {
  const rows = [
    ["Endotoxin (LAL)", "USP <85>", "< 0.25 EU/mL", "—"],
    ["Microbial contamination", "USP <61>", "Conforms", "—"],
    ["Appearance", "Visual", "Clear, colorless", "—"],
    ["pH", "USP <791>", "4.5 – 7.0", "—"],
  ];

  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Certificate format
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            What you receive for every released lot. The layout below is an
            example of the document structure.
          </p>
        </div>
        <Badge variant="outline" className="font-mono uppercase">
          Example — not a real lot
        </Badge>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card font-mono text-sm">
        {/* Document header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-subtle px-5 py-4">
          <span className="font-sans text-base font-semibold">
            Certificate of Analysis
          </span>
          <span className="text-xs text-muted-foreground">Steriva Labs · Specimen</span>
        </div>

        {/* Field grid */}
        <dl className="grid grid-cols-2 gap-x-8 gap-y-3 border-b border-border px-5 py-5 sm:grid-cols-3">
          {[
            ["Product", "Bacteriostatic Water"],
            ["Lot No.", "SPECIMEN"],
            ["Volume", "10ML / 3ML"],
            ["Mfg. date", "—"],
            ["Test date", "—"],
            ["Preservative", "0.9% Benzyl Alcohol"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                {k}
              </dt>
              <dd className="mt-0.5 text-foreground">{v}</dd>
            </div>
          ))}
        </dl>

        {/* Results table */}
        <div className="overflow-x-auto px-5 py-5">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="py-2 pr-4 font-medium">Test</th>
                <th scope="col" className="py-2 pr-4 font-medium">Method</th>
                <th scope="col" className="py-2 pr-4 font-medium">Specification</th>
                <th scope="col" className="py-2 font-medium">Result</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([test, method, spec, result]) => (
                <tr key={test} className="border-b border-border/60 last:border-0">
                  <td className="py-2.5 pr-4 text-foreground">{test}</td>
                  <td className="py-2.5 pr-4 text-muted-foreground">{method}</td>
                  <td className="py-2.5 pr-4 text-muted-foreground">{spec}</td>
                  <td className="py-2.5 text-muted-foreground">{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-border px-5 py-4 text-xs text-muted-foreground">
          Result values are populated from third-party testing on each released
          lot. Specifications shown are illustrative of the document format.
        </div>
      </div>
    </section>
  );
}
