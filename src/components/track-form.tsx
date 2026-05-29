"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

/**
 * Track Order — opens the carrier's tracking page for the entered number.
 * Tracking numbers are emailed when an order ships (USPS Ground Advantage).
 */
export function TrackForm() {
  const [value, setValue] = React.useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tn = value.trim();
    if (!tn) return;
    const url = `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(tn)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      <label htmlFor="tracking" className="sr-only">
        Tracking number
      </label>
      <input
        id="tracking"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        inputMode="numeric"
        placeholder="Enter your tracking number"
        className="h-11 flex-1 rounded-md border border-input bg-surface px-3.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none"
      />
      <Button type="submit">Track shipment</Button>
    </form>
  );
}
