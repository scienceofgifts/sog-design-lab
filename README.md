# Science of Gifts Collection Design Kit

A small, visual reference export for prototyping a collection page in Google AI Studio. This is not a runnable app and contains no credentials or environment files.

## Files

- `src/styles/site-theme.css` — centralized typography, color, spacing, and surface tokens.
- `src/index.css` — global stylesheet entry point and Tailwind token bridge.
- `src/components/ProductCard.tsx` — existing reusable product card; utility classes are styled through Tailwind and shared theme roles.
- `src/components/EditorialDiscoveryHubView.tsx` — reusable discovery and browse interface showing existing editorial navigation and product-card patterns.
- `src/layouts/BaseLayout.astro` — main website layout, global styling entry and shared page chrome.
- `src/pages/gifts-for-men/index.astro` — current public landing route as a compact structural reference; it delegates page rendering to the shared editorial hub template.
- `sample-products.json` — 12 public catalog examples (7 merchandise, 5 affiliate) with titles, prices, categories, discovery metadata, and existing public image URLs.

## Design conventions

The site pairs editorial serif headings with clean sans-serif interface text, a warm off-white canvas, restrained navy/blue accents, subtle borders, rounded white surfaces, generous spacing, and responsive Tailwind layouts. Product cards emphasize product imagery, title, price, concise editorial context, and clear actions. Discovery navigation groups products by recipient, interest, budget, and occasion. Preserve accessible labels and clear hierarchy in prototypes.

The package intentionally omits filters embedded in the full Gift Finder because that file is coupled to search, catalog, and commerce behavior. The reusable hub interface is included as the lighter visual reference.
