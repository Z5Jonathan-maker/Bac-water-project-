# COA PDFs

Drop real, batch-specific Certificate of Analysis PDFs in this folder, e.g.
`STR-2406-A.pdf`. Then register each one in `src/config/coa.config.ts` so it
appears on the COA / Testing hub.

NEVER add a record to `coa.config.ts` that points to a file that does not
exist here — the hub must never claim a document it cannot serve.
