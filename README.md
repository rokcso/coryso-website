# Coryso Studio

Marketing site for Coryso Studio, an independent software studio: a home page, a
product hub, one page per product, a graveyard for retired projects, a studio
page, two legal pages and a 404.

## Design intent

The visual language is a deliberate tribute to Apple's Aqua era — pinstripes, gel
buttons, window chrome, navy panel headers. It is a 2007-era web page, **not** a
simulated desktop.

## Stack

Astro 7 with static output (no adapter, no islands, no `client:*` directives),
pnpm for dependencies (`pnpm@11.22.0`), Cloudflare Workers via the `cf` CLI for
deployment. The only client script is the product filter on `/products/`;
everything works with JavaScript disabled.

## Commands

```bash
pnpm install
pnpm dev      # asset pipeline, then dev server on :4321
pnpm build    # asset pipeline, then static build into dist/
pnpm preview  # serve the built output
```

Always use `pnpm build`: the icon pipeline (`scripts/icons.mjs`) only runs through
the package script, and it fails the build on a malformed asset.

## Layout

```
src/
  data/products.json      product records — the only place product facts live
  data/graveyard.json     retired projects
  lib/                    Zod schema, derived helpers, JSON-LD builders, nav
  styles/aqua.css         the whole design system
  components/  layouts/  pages/
  assets/icons/           product icons (SVG preferred, real PNG otherwise)
  assets/brand/           brand mark and Open Graph source
scripts/icons.mjs         asset pipeline, runs before every build
public/                   _redirects, _headers, robots.txt, favicons
```

## Adding a product

1. Drop the icon in `src/assets/icons/` (SVG preferred; a PNG must be a real PNG).
2. Add the record to `src/data/products.json`. Every field is validated, and
   `summary` must be 120–155 characters because it becomes the meta description.
3. Run `pnpm build`. The product page, hub entry, JSON-LD and sitemap entry are
   all generated. A product with no icon gets a deterministic monogram tile.

Retiring a product: set `status: "retired"`, or move it to `graveyard.json`.

## Decision record

Start with `docs/design/99-design-spec.md`; its §1 wins over any other doc there.
