# Dubai Gallery Perfumery — Sample Storefront

A production-quality **sample frontend** for Dubai Gallery Perfumery, a family-run
third-party fragrance retailer in Houston, TX. Built to demonstrate the full
customer experience (browse → cart → checkout) and the owner's admin console —
**without a live backend**: commerce is simulated in the browser so the site can
be reviewed end-to-end with zero setup.

**Live demo:** deploy on Vercel (see [Deployment](#deployment)) · **Owner console:** `/admin`

---

## What's inside

| Area | Route | Notes |
|---|---|---|
| Home | `/` | Hero, trust bar, best sellers, collections, story, testimonials, wholesale/B2B section |
| Shop | `/shop` | Search, filters (family / gender / house / brand / collection), sorting incl. "Biggest Savings" |
| Product pages | `/product/[slug]` | Notes pyramid, sizes, compare-at pricing, related products, Product JSON-LD |
| Collections | `/collections` | Chanel Wardrobe, Designer Classics, Arabian & Oud, Niche & Rare Finds |
| Cart & checkout | `/cart`, `/checkout` | Drawer + full cart, 3-step checkout with validation and simulated Stripe payment |
| About | `/about` | Brand story, values, timeline, showroom info |
| Owner console | `/admin` | Dashboard KPIs + revenue chart, product management (prices/stock/visibility/add/delete), orders, settings |

### Key characteristics

- **Light mode is the primary theme**; a header toggle switches to dark. Append
  `?theme=dark` or `?theme=light` to any URL to force and persist a theme
  (useful when demoing).
- **Frontend-only by design.** The cart lives in `localStorage`, checkout
  simulates a Stripe round-trip (no card data leaves the browser), and the
  admin console persists edits to `localStorage`, seeded from the static
  catalog. Every place a real API belongs is a single, obvious swap point.
- **SEO-first:** per-page metadata + Open Graph, `Store`/`Product`/`Breadcrumb`
  structured data, `sitemap.xml`, `robots.txt`, statically generated product
  pages.
- **Image discipline:** all photography is Unsplash. Photos with a legible
  brand label are only used for that exact product; unbranded bottle
  photography covers products with no accurate photo available (Arabian
  houses, attars, discovery set). Replace with real product photography for
  production.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css`)
- framer-motion (scroll reveals, drawers, transitions) · lucide-react (icons)
- No database, no server state — sample mode

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

Requires Node 18.18+ (developed on Node 20).

### Environment variables

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, sitemap, JSON-LD | `http://localhost:3000` |

Set it to the deployed URL in production (e.g. `https://dubai-gallery.vercel.app`).

## Project structure

```
src/
  app/                 # routes (App Router)
    admin/             # owner console (always dark theme, noindex)
    checkout/          # 3-step checkout + success page
    product/[slug]/    # SSG product pages + JSON-LD
  components/          # UI (home sections, shop, product, admin shell, cart)
  context/
    CartContext.tsx    # cart state (localStorage)
    AdminStore.tsx     # admin products/orders (localStorage, seeded from catalog)
  lib/
    products.ts        # THE catalog — products, collections, images, prices
    adminData.ts       # deterministic mock orders + revenue series
    format.ts          # USD formatting, discount %
    types.ts           # shared types
```

**To edit the inventory** (names, prices, stock, images): everything lives in
[`src/lib/products.ts`](src/lib/products.ts). The admin console can also edit
products at runtime, but those edits are per-browser (sample mode) — the file
is the source of truth.

## Theming

Semantic tokens are defined once in `globals.css` (`--night` = background,
`--ivory` = foreground, `--gold` = accent, …) with light values on `:root` and
dark overrides under `[data-theme="dark"]` / `.theme-dark`. Photo-backed
sections (hero, collection cards, CTA banner) intentionally keep fixed dark
scrims with light text in both themes.

## Deployment

The site is a standard Next.js app — Vercel deploys it with zero config:

1. Push this repo to GitHub.
2. In [vercel.com/new](https://vercel.com/new), import the repository
   (framework auto-detects as Next.js — keep defaults).
3. Add env var `NEXT_PUBLIC_SITE_URL` = your production URL, deploy.

## Wiring a real backend (later)

- **Checkout:** replace the simulated delay in
  `src/app/checkout/page.tsx → placeOrder()` with a Stripe Payment Intent +
  order-creation call.
- **Admin:** replace the `localStorage` bodies in
  `src/context/AdminStore.tsx` with API calls; the component contracts stay
  the same.
- **Forms:** the wholesale form (`ContactStrip.tsx`) and newsletter form
  (`Footer.tsx`) simulate a request — point them at real endpoints.
- Shipping rules to mirror server-side: free U.S. shipping ≥ $100, else $10.

---

Sample project — not affiliated with any fragrance brand shown. Product names
and imagery are placeholders for demonstration; swap in licensed product
photography before commercial use.
