import { cn } from "@/lib/utils";

/**
 * Long-form content wrapper for legal pages. Manual styles (no typography
 * plugin) keep the bundle lean while staying readable and accessible.
 */
export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl text-[15px] leading-7 text-foreground",
        "[&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight",
        "[&_h2:first-child]:mt-0",
        "[&_p]:mt-3 [&_p]:text-muted-foreground",
        "[&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:text-muted-foreground",
        "[&_li]:marker:text-border",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_a]:text-accent [&_a]:underline-offset-2 hover:[&_a]:underline",
        className,
      )}
    >
      {children}
    </div>
  );
}
