# Steriva — Bacteriostatic Water Storefront

A production-grade e-commerce storefront for a sterile bacteriostatic water
lab-supply brand. Built to read like a precision scientific-instrument company
and to pass an automated payment-processor website review: consistent
research-/laboratory-use framing, a real per-lot COA hub, honest claims, and
clean legal pages.

> **For research / laboratory use only. Not for human consumption.**

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first design tokens) + shadcn-style components
- **Stripe Checkout** for payments (server-side, env-driven)
- **Lucide** icons (no emoji), `next/font` (Inter UI + JetBrains Mono for
  lot/technical data)
- Server Components by default; accessible to WCAG AA (focus states, keyboard
  nav, semantic landmarks, `prefers-reduced-motion`, skip link)

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

Build / serve / check:

```bash
npm run build
npm start
npx tsc --noEmit             # typecheck
npx eslint .                 # lint
```

The site runs **without** Stripe keys — checkout returns a clear "payments not
configured" message until `STRIPE_SECRET_KEY` is set, so you can develop and
demo everything else first.

---

## Environment variables

See `.env.example`. Copy it to `.env.local` (gitignored — never commit real keys).

| Variable               | Required | Purpose                                                        |
| ---------------------- | -------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | prod     | Canonical URLs, sitemap, OG tags, Stripe redirect base.        |
| `STRIPE_SECRET_KEY`    | checkout | Server Stripe key. Use `sk_test_…` in dev, `sk_live_…` in prod.|
| `STRIPE_WEBHOOK_SECRET`| optional | For a future webhook handler (order fulfillment hooks).        |

---

## Design-token system

All visual design flows from one place: **`src/app/globals.css`**.

- A `@theme inline` block maps Tailwind utilities to CSS variables.
- `:root` defines the raw values: colors (ink/surface/accent), the single
  restrained accent (`--accent: #0e7490`, clinical teal), radius scale, and
  elevation/shadow tokens.
- Fonts are wired as `--font-inter` / `--font-jetbrains` in
  `src/app/layout.tsx` and exposed as `--font-sans` / `--font-mono`.

To **rebrand the accent or palette**, edit the `:root` values once. To change
the **brand name, contact email, navigation, jurisdiction, shipping details, or
compliance microcopy**, edit **`src/config/site.config.ts`** — it is the single
source of truth for brand/standing copy. The brand wordmark/mark lives in
`src/components/brand-mark.tsx`.

---

## Product data & pricing (source of truth)

**`src/config/products.config.ts`** is the single source of truth for products,
packs, and pricing. Every price, per-vial figure, badge, and label on the site
is **derived** from it (helpers in `src/lib/products.ts`) — nothing is
hardcoded in components.

- Two lines (`10ml` hero, `3ml` secondary), each in six pack tiers
  (10/20/30/50/100/200).
- Prices are stored in **integer cents** (`priceCents`) — Stripe-ready.
- `_marginNote` fields are **internal only** and are never rendered.

> ⚠️ **Prices are placeholders.** Replace each `priceCents` with the real price
> verified against Pirate Ship labels from your origin ZIP before launch (see
> punch-list). Per-vial values, "from" labels, badges, and Stripe line items all
> update automatically once you edit this file.

---

## COA / Testing hub (trust engine)

The COA hub renders directly from **`src/config/coa.config.ts`**.

1. Drop a real, batch-specific certificate PDF into **`public/coa/`**
   (e.g. `public/coa/STR-2406-A.pdf`).
2. Add a matching record to `coaRecords` in `coa.config.ts` (lot number, line,
   test date, methods, identity, storage, `status`, and the `pdf` path).

- Lots with `status: "pending"` / `pdf: null` render an honest "documentation
  pending" state.
- With **no** records at all, the hub shows the global honest empty state.
- **Never** add a record pointing to a PDF that isn't in `public/coa/` — the hub
  must never claim a document it can't serve. Keep claims consistent across the
  home page, COA hub, and FAQ.

---

## Compliance posture (structural, not decoration)

- Consistent "Research / Laboratory Use Only" framing site-wide; persistent
  disclosure in the header bar and footer.
- A single **intent-confirmation checkbox** at checkout — the API rejects
  checkout unless it is confirmed. No age gate (none applies).
- **Zero** references to peptides, syringes, drug reconstitution, dosing,
  efficacy, or human administration. Keep it that way (see punch-list sweep).
- Sterility/testing claims only: "sterile", "third-party tested",
  "endotoxin (LAL, USP <85>)", "microbial". No fabricated certifications,
  comparison tables, or testimonials.
- Email capture requires **explicit consent + privacy link**; no SMS, no phone
  collection. Branded contact email only (`contact@steriva.com`).

### Stripe billing descriptor (read this)

The statement descriptor customers see on their card **must exactly match the
brand name** (`Steriva`) to minimize "I don't recognize this charge" disputes —
the top chargeback driver in this category. The checkout session sets a
`statement_descriptor_suffix` from `siteConfig.billingDescriptor`, but the
**primary descriptor is governed by your Stripe account settings** — set it to
`STERIVA` in the Stripe Dashboard. Keep chargebacks under 1%.

---

## Project structure

```
src/
  app/
    page.tsx                     Home
    shop/                        Shop (line toggle + tiers + add-to-cart)
    coa/                         COA / Testing hub
    faq/  about/  contact/       Content pages
    track-order/  account/       Order pages (guest checkout)
    cart/  checkout/  .../success Cart & checkout flow (intent checkbox)
    legal/{terms,privacy,shipping-returns}/   Legal pages (verbatim content)
    api/{checkout,subscribe,contact}/         Route handlers
    sitemap.ts  robots.ts        SEO
    opengraph-image.tsx  twitter-image.tsx    Dynamic share images
  components/                    UI + sections (ui/ holds primitives)
  config/                        site / products / coa / faq / legal (sources of truth)
  lib/                           utils, products (derivation), stripe, seo, cart-context
public/coa/                      Drop real COA PDFs here
```

## SEO

Complete, non-empty OpenGraph + Twitter metadata on every page (via
`pageMetadata()` in `src/lib/seo.ts`), a dynamic branded OG/Twitter image,
`sitemap.xml`, `robots.txt`, and JSON-LD (Organization, WebSite, Product,
FAQPage). Transactional routes (`/cart`, `/checkout`, `/account`) are
`noindex`.

---

## What I need from you before launch (punch-list)

1. **Pricing** — replace placeholder `priceCents` in `products.config.ts` with
   real prices verified against Pirate Ship labels (set the **origin ZIP** in
   `site.config.ts`).
2. **COA PDFs** — add real per-lot PDFs to `public/coa/` + records in
   `coa.config.ts`, or confirm the honest "pending" state is acceptable at
   launch (no contradictions across pages).
3. **Legal review** — have a **Florida**-licensed attorney review all three
   legal pages; the governing-law state is set to Florida (confirm) and a
   review banner is shown on each page.
4. **Branded email** — provision and monitor `contact@steriva.com` (no personal
   inbox anywhere).
5. **Stripe** — set `STRIPE_SECRET_KEY`; set the **billing descriptor to
   `STERIVA`** in the Dashboard.
6. **Backup processor** — research/apply to a high-risk processor that
   underwrites research-supply merchants before you need it.
7. **Wire stubs** — `/api/subscribe` and `/api/contact` are validated stubs;
   connect them to a real ESP / inbox.
8. **Verify** — `npm run build`, then run Lighthouse (target 95+ on
   performance, a11y, SEO, best-practices) and test a shared link's OG preview.
9. **Confirm** the FAQ/shipping cutoff (`12:00 PM ET`) and return window
   (`7` days) in `site.config.ts` match your real operations.

---

*Legal pages are starting templates, not legal advice. Have an attorney
licensed in your state review and finalize them before launch.*
