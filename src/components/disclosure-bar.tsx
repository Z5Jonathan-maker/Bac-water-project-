import { microcopy } from "@/config/site.config";

/** Persistent research-use disclosure strip shown above the header. */
export function DisclosureBar() {
  return (
    <div className="bg-foreground text-background">
      <p className="container-page py-2 text-center text-xs font-medium tracking-wide">
        {microcopy.disclosure}
      </p>
    </div>
  );
}
