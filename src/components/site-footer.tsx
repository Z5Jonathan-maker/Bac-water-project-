import Link from "next/link";
import { Mail } from "lucide-react";
import { BrandLockup } from "@/components/brand-mark";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { siteConfig, footerNav, microcopy } from "@/config/site.config";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-subtle">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <BrandLockup />
            <p className="mt-4 text-sm text-muted-foreground">
              {siteConfig.tagline}
            </p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <Mail className="size-4" aria-hidden="true" />
              {siteConfig.contactEmail}
            </a>

            <div className="mt-8">
              <h3 className="text-sm font-semibold text-foreground">
                Researcher updates
              </h3>
              <p className="mb-3 mt-1 text-sm text-muted-foreground">
                New lot certificates and restock notices. No spam.
              </p>
              <NewsletterSignup />
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-foreground">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="rounded-md bg-muted px-4 py-3 text-center text-xs font-medium text-muted-foreground">
            {microcopy.disclosure}
          </p>
          <div className="mt-4 flex flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
            <p>
              © {year} {siteConfig.legalName}. All rights reserved.
            </p>
            <p>Made in USA · Research / laboratory use only.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
