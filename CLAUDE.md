# CLAUDE.md

Guidance for working in this repository.

## What this is

The marketing site for Coryso Studio, a small independent software studio. Sixteen
static pages: a home page, a product hub, one page per live product, a graveyard
for retired projects, a studio page, two legal pages and a 404.

The visual language is a deliberate tribute to Apple's Aqua era: pinstripes, gel
buttons, window chrome, navy panel headers. It is a 2007-era web page, **not** a
simulated desktop. Read `docs/design/00-brief.md` before changing anything visual.

**Everything in this repository is written in English**, including comments,
documentation and commit messages. Do not add non-English content.

## Commands

```bash
npm install
npm run dev      # asset pipeline, then dev server on :4321
npm run build    # asset pipeline, then static build into dist/
npm run preview  # serve the built output
```

`dist/` is gitignored and is **not** committed. Cloudflare Pages builds the site
and publishes `dist/` as its output directory.

## Architecture

```
src/
  data/products.json     9 product records — the only place product facts live
  data/graveyard.json    5 retired projects
  lib/catalog.ts         Zod schema + derived helpers (icons, monograms, site)
  lib/jsonld.ts          structured data builders, one @graph per page
  lib/nav.ts             primary navigation, single source
  lib/format.ts          date and number formatting
  styles/aqua.css        the whole design system: tokens, materials, components
  components/            Window, TabBar, GelButton, ProductIcon, ProductCard, ...
  layouts/Base.astro     head, header, footer, the one optional script
  pages/                 routes
scripts/icons.mjs        asset pipeline (runs before every build)
public/                  _redirects, _headers, robots.txt, favicons
docs/design/             the design and decision record
```

### Content flows one way

`products.json` → Zod validation at build time → every page, `<meta description>`
and JSON-LD node. There is exactly one description field: `summary`. It feeds the
visible text, the meta description and the structured data, so the three cannot
drift apart. `src/lib/catalog.ts` fails the build when a record is invalid, when
two products share a summary, or when two products share feature text (shared
text is boilerplate, not a fact).

### Rules that are enforced, not suggested

- **No client JavaScript** except the product filter, which is inlined (~600 bytes)
  and only on `/products/`. Everything must work with JS disabled.
- **No `client:*` directives**, no UI framework integrations, no view transitions.
- **No webfonts.** The stack is `Lucida Grande, Lucida Sans Unicode, Tahoma,
  Segoe UI`. Layout must not depend on font metrics.
- **No emoji as icons.** A product without an icon asset gets a deterministic
  monogram tile with a hue hashed from its name.
- **No fake controls.** Anything that looks clickable must be clickable. The
  traffic lights on a window frame are rendered in the dimmed "inactive window"
  style precisely so they never suggest an action.
- **Contrast is a hard gate.** Body text ≥ 4.5:1, large text ≥ 3:1. Use the
  `--aq-*` tokens; never hard-code a hex value in a component.

### Asset pipeline

`scripts/icons.mjs` runs before every build. It resizes product icons to 96×96
WebP, copies SVGs unchanged, re-emits the brand mark and the Open Graph image at
their advertised sizes, and **fails the build** if a file is an ICO wearing a
`.png` extension. Add new product icons to `src/assets/icons/` and reference the
filename (without a path) in `products.json`.

## Adding or changing a product

1. Add the icon to `src/assets/icons/` (SVG preferred; PNG must be a real PNG).
2. Add the record to `src/data/products.json`. Every field is validated; `summary`
   must be 120–155 characters because it becomes the meta description.
3. Write `features` as three distinct facts. Do not reuse a sentence from another
   product — the build rejects it.
4. Run `npm run build`. The product page, the hub entry, the JSON-LD and the
   sitemap entry are all generated.

Retiring a product: set `status: "retired"`, or move it to `graveyard.json` and
delete the entry. The nav counts, the home page and the dock all read from the
data, so nothing else needs editing.

## Deployment

Cloudflare Pages, static output, no adapter. `public/_redirects` keeps the old
hand-written URLs (`/pages/*.html`) pointing at their new homes with a single
permanent hop. `public/_headers` sets security headers and long-lived caching for
Astro's fingerprinted `/_astro/*` assets only — `/icons/*` and `/assets/*` are not
fingerprinted and must not be cached immutably.

## Documentation

`docs/design/` holds the decision record, in this order:

| File | Contents |
|---|---|
| `00-brief.md` | charter: goals, constraints, design arguments, rulings R1–R7 |
| `10-visual-language.md` | tokens, material recipes, type scale, component specs |
| `20-ia-wireframes.md` | sitemap, URLs, navigation, wireframes, interactions |
| `30-seo-a11y.md` | metadata, structured data, crawling, performance, WCAG checklist |
| `40-stack.md` | stack decision and the reasoning behind it |
| `50-copy.md` | voice rules and the final copy |
| `99-design-spec.md` | **start here** — rulings, component placement, build order, gates |

When a document disagrees with `99-design-spec.md` §1, §1 wins.

The static mockup the implementation was ported from has been removed: its
stylesheet was a second copy of `src/styles/aqua.css` and would have drifted.
The built site is now the reference.
