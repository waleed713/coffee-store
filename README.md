# Artificer Coffee Roasters — Astro storefront

A multi-page, responsive specialty coffee storefront concept built with Astro.

## Run locally

```bash
npm install
npm run dev
```

Use Node.js **22.23.4 or newer** (Node 24 LTS is suitable). Build the static site with:

```bash
npm run build
npm run preview
```

## Pages

- `/` — editorial homepage with cinematic video hero
- `/shop/` — coffee catalogue with search, category/origin filters, sorting and compare (up to 3 products)
- `/products/[slug]/` — product detail pages
- `/gear/` — brewing gear and merchandise
- `/cart/` — localStorage demo cart with quantity controls and remove actions
- `/about/`, `/origins/`, `/brew-guide/`, `/journal/`, `/contact/`, `/faq/`
- Custom 404 page

## Before going live

This is a front-end demo, not a production commerce backend. The catalogue data is centralized in `src/data/products.ts`; verify every name, price, size, origin and tasting note against the real product list. The contact and newsletter forms do not transmit or store submissions. Checkout does not collect payment. Connect a secure order backend, payment provider, shipping/tax rules, inventory, email service and privacy/terms policies before taking real orders. Configure the actual domain in `astro.config.mjs` (`site`) to enable canonical URLs and verify SEO metadata after deployment.

The brand story, city directory, sample editorial entries and sample testimonial on the homepage are concept content and should be replaced with approved business information before launch.
