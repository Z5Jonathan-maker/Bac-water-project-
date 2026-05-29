/**
 * coa.config.ts — Certificate of Analysis (COA) registry.
 * -------------------------------------------------------
 * The COA / Testing hub renders directly from this list. It is the trust
 * engine of the brand, so honesty is structural:
 *
 *   • Add an entry ONLY when a real, batch-specific certificate exists.
 *   • `pdf` should point to a file in /public/coa (e.g. "/coa/STR-2406-A.pdf").
 *   • If a lot has no certificate yet, set `pdf: null` and `status: "pending"`
 *     — the hub renders an honest "documentation pending" state. NEVER claim a
 *     downloadable document that does not exist.
 *
 * Leave this array empty to render the global honest empty state.
 */

import type { LineId } from "./products.config";

export type CoaStatus = "published" | "pending";

export interface CoaRecord {
  /** Manufacturer lot / batch number. */
  lot: string;
  line: LineId;
  /** ISO date the lot was tested (YYYY-MM-DD). */
  testDate: string;
  /** Testing methods performed for this lot. */
  methods: string[];
  identity: string;
  storage: string;
  status: CoaStatus;
  /** Path to the downloadable PDF in /public, or null if pending. */
  pdf: string | null;
}

/**
 * Real lots only. This starts empty — drop verified COAs in /public/coa and
 * add their records here. (See README: "Where to drop real COA PDFs".)
 *
 * Example shape (do NOT enable until the PDF and data are real):
 *   {
 *     lot: "STR-2406-A",
 *     line: "10ml",
 *     testDate: "2026-04-12",
 *     methods: ["Endotoxin (LAL, USP <85>)", "Microbial enumeration"],
 *     identity: "Bacteriostatic Water — 0.9% Benzyl Alcohol",
 *     storage: "Per product label & laboratory protocol",
 *     status: "published",
 *     pdf: "/coa/STR-2406-A.pdf",
 *   },
 */
export const coaRecords: CoaRecord[] = [];
