# AGENTS.md

Guidance for working in this repository. `README.md` covers the human-facing
overview; this file holds the conventions, the enforced rules and the gotchas.

## What this is

The marketing site for Coryso Studio, a small independent software studio:
a home page, a product hub, one page per live product, a graveyard, a studio
page, two legal pages and a 404 — seventy-six pages today in five languages, but
the count is derived from the data, never hard-coded.

The visual language is a deliberate tribute to Apple's Aqua era: pinstripes, gel
buttons, window chrome, navy panel headers. It is a 2007-era web page, **not** a
simulated desktop. Read `docs/design/99-design-spec.md` before changing anything
visual; its §1 ruling table beats every other document and every later instinct.

**Everything in this repository is written in English** — comments, documentation
and commit messages. That rule is about the repository, not the product: the site
itself ships in English, Simplified Chinese, Traditional Chinese, Japanese and
Korean, and those four live in data and string tables with a `<locale>` in the
filename. Never write Chinese, Japanese or Korean in a comment.

### Five languages

English is at `/`; Simplified Chinese, Traditional Chinese, Japanese and Korean
under `/zh/`, `/zh-hant/`, `/ja/` and `/ko/`.
One template per page lives in `src/views/`; `src/pages/<locale>/` holds
four-line route files that render it with a `locale` prop. Anything that writes a
URL, a label or a date takes a `locale`. `docs/design/70-i18n.md` is the whole
model.

## Commands

```bash
pnpm install
pnpm dev      # asset pipeline, then dev server on :4321
pnpm build    # asset pipeline, then static build into dist/
pnpm preview  # serve the built output
pnpm deploy   # build, then `cf deploy ./dist`
pnpm i18n:stamps          # report translation drift (the build runs this too)
pnpm i18n:stamps --apply <locale>:<key>   # re-read one record, then stamp it
```

Always build through the package script: the icon pipeline only runs there, and
it fails the build on a malformed asset. Never run `astro build` directly.

`dist/` is gitignored and never committed.

## Architecture

```
src/
  data/products.json      9 product records — the only place product facts live
  data/products.<locale>.json   their prose, by slug (zh · zh-hant · ja · ko)
  data/graveyard.json     5 retired projects
  data/graveyard.<locale>.json  their text, by name (zh · zh-hant · ja · ko)
  data/i18n-stamps.json   the English each translation was made from, hashed
  i18n/config.ts          the locale list, lang/hreflang/og tags, sentence enders
  i18n/paths.ts           pathFor() — the only way to build an internal URL
  i18n/ui.ts              every label, in every language
  i18n/legal.ts           the privacy policy and the terms, in every language
  lib/catalog.ts          Zod schema + derived helpers (icons, monograms, site)
  lib/jsonld.ts           structured data builders, one @graph per page
  lib/nav.ts              primary navigation, single source
  lib/voice.ts            the studio's own copy, per language
  lib/format.ts           date formatting, per language
  styles/aqua.css         the whole design system: tokens, materials, components
  components/             Window, TabBar, LanguageSwitch, GelButton, ...
  views/                  one template per page, rendered once per language
  layouts/Base.astro      head, header, footer
  pages/                  routes: English at the root, one folder per language
scripts/icons.mjs         asset pipeline (runs before every build)
public/                   _redirects, _headers, robots.txt, favicons
docs/design/              the design and decision record
```

### Content flows one way

`products.json` → Zod validation at build time → every page, `<meta description>`
and JSON-LD node. There is exactly one description field, `summary`: it feeds the
visible text, the meta description and the structured data, so the three cannot
drift apart. `src/lib/catalog.ts` fails the build when a record is invalid, when
two products share a summary, or when two products share feature text (shared text
is boilerplate, not a fact). Every one of those rules runs per language, and the
build also fails when a product is translated in one language and not another,
when any two versions list a different number of features, and when the English
has been edited since a translation was made — a stamp in
`src/data/i18n-stamps.json` holds the fingerprint of the English text each
translation was made from, so a copy edit stops the build instead of shipping
translations that describe an older product.

## Rules that are enforced, not suggested

- **No client JavaScript** except the product filter: ~600 bytes, inlined, only on
  the five `/products/` hub pages, and progressive — every entry stays visible
  and the count stays correct with JS disabled. The script holds no prose: its
  two strings arrive as `data-count-*` attributes, formatted for the page.
- **No `client:*` directives**, no UI framework integrations, no view transitions.
- **No hardcoded internal URLs.** Every in-site link goes through
  `pathFor(locale, '/products/')`, including breadcrumbs and JSON-LD. A literal
  `href="/zh/…"` has no English twin; a literal `href="/products/…"` drops a
  Chinese reader back into English.
- **No per-language branch in a template.** A `locale === 'ja' ? … : …` in a view
  means a string escaped the string table. Where the language really does change
  the result — how a sentence ends, how a date is written — the difference is
  data (`SENTENCE_END`, `MONTH_FORMAT`) and the template reads the table. All five
  versions are the same component, and that is what keeps them identical.
- **No webfonts.** The stack is `Lucida Grande, Lucida Sans Unicode, Tahoma,
  Segoe UI` followed by the system CJK faces; `html:lang(ja)`, `html:lang(ko)` and
  `html:lang(zh-Hant)` override the `--aq-font` token, because one stack cannot
  serve three writing systems — and the two Chinese variants need their own
  faces, since PingFang SC draws the shared codepoints with mainland glyph forms.
  Layout must not depend on font metrics: no `line-height: normal`, controls carry
  absolute px line-height and a `min-height`. Letter-spacing is 0 for
  zh/zh-hant/ja/ko, Korean takes `word-break: keep-all`, both Chinese variants and
  Japanese take `line-break: strict` — see the block in `aqua.css` and
  `70-i18n.md` §4.
- **No emoji as icons.** A product without an icon asset gets a deterministic
  monogram tile with a hue hashed from its name (two products currently rely on
  this). The 🌻 in a graveyard epitaph is prose punctuation, not an icon.
- **No fake controls.** Anything that looks clickable must be clickable. The
  traffic lights on a window frame are rendered in the dimmed "inactive window"
  style, and are `aria-hidden`, precisely so they never suggest an action.
- **Contrast is a hard gate.** Body text ≥ 4.5:1, large text ≥ 3:1. Use the
  `--aq-*` tokens; a raw hex value in a component is a bug.
- **`voice.ts` copy is carried over verbatim** by the owner's instruction. It is
  brand voice: keep it out of `<meta description>` and JSON-LD, which stay factual.

### Asset pipeline

`scripts/icons.mjs` runs before every build and writes into `public/icons/` and
`public/assets/` — both gitignored, both fully regenerated, so edit the sources in
`src/assets/` and nothing else:

- product icons → 128×128 WebP (3.2× the 40px tile, still sharp at 200% zoom)
- SVGs are **rasterised, not copied**: an SVG loaded through `<img>` resolves its
  own `prefers-color-scheme` against the viewer's OS, which shipped an invisible
  icon on a dark-mode machine. Rasterising settles the theme once, at build time.
- brand mark → 192×192, Open Graph image → 1200×630, at the sizes the markup
  advertises.

The pipeline **fails the build** when a file is an ICO wearing a `.png` extension,
or when a rasterised SVG draws nothing (a `var(--x)` fill librsvg could not
resolve). Add a product icon to `src/assets/icons/` and reference the filename,
without a path, in `products.json`.

## Adding or changing a product

1. Add the icon to `src/assets/icons/` (SVG preferred; PNG must be a real PNG).
2. Add the record to `src/data/products.json`. Every field is validated; `summary`
   must be 120–155 characters because it becomes the meta description.
3. Add the text to `products.zh.json`, `products.zh-hant.json`, `products.ja.json`
   and `products.ko.json`, keyed by the same slug: `tagline`, `summary`,
   `features` (the same number as the English record), `metaTitle`, `cta`. Facts —
   slug, name, url, icon, launch month, kind, platform — are *not* repeated there;
   they have one source. Length bounds are per language (`catalog.ts`).
4. Write `features` as three distinct facts. Do not reuse a sentence from another
   product — the build rejects it, in any language.
5. Stamp what you wrote: `pnpm i18n:stamps --apply zh:<slug>` for each language,
   one record at a time. The build refuses an unstamped translation, and it also
   refuses a stamp whose translation is byte-for-byte what was already stamped —
   so editing the English means re-reading the translation, not re-running the
   command. `--force` is for the honest exception (an English fix that lands in a
   word this language does not use) and has to be typed out deliberately.
6. Run `pnpm build`. The product page, the hub entry, the JSON-LD and the sitemap
   entry are all generated, in every language; no other file needs editing.

Retiring a product: set `status: "retired"`, or move it to `graveyard.json` (and
its text to `graveyard.<locale>.json`, keyed by project name) and delete the
entry. The nav counts, the home page, the notice block and the hub all read from
the data.

## Deployment

A Cloudflare **Worker serving static assets only**, deployed with Cloudflare's
`cf` CLI to `coryso.com` (`cloudflare.config.ts`; the account ID arrives as
`CLOUDFLARE_ACCOUNT_ID`, never in the file). Astro emits static output with no
adapter, so there is no entrypoint and no server logic anywhere.

`public/_redirects` keeps the old hand-written URLs (`/pages/*.html`) pointing at
their new homes with a single permanent hop. `public/_headers` sets security
headers, and caching for Astro's fingerprinted `/_astro/*` assets only — `/icons/*`
and `/assets/*` are not fingerprinted, so they get a day and revalidate rather than
an immortal cache that would pin a stale icon in every returning browser.

`cf deploy ./dist` takes the directory positionally, because
`cloudflare.config.ts` deliberately has no `assets.directory`: the directory is
build output, and the command is handed the build output.

### The runbook

```bash
pnpm build                             # asset pipeline, then every page into dist/
pnpm exec cf deploy ./dist --dry-run   # parses the config, uploads nothing
pnpm deploy                            # build again, then upload
```

`--dry-run` is the preflight worth running every time: it catches a config that
no longer parses and an asset directory that is not what the markup expects, and
it writes the resolved Build Output to `.cloudflare/output/` (git ignored) so the
`assets` settings can be read back before a real upload.

Non-interactive runs supply `CLOUDFLARE_ACCOUNT_ID`; an interactive session
resolves the account itself. If a deploy fails on authentication, the OAuth token
has aged out — `cf auth login` refreshes it, and the deploy command is unchanged.

### What the platform does with the two dotfiles

`_headers` and `_redirects` are read natively by Workers static assets, provided
they sit in the uploaded directory — which `public/` guarantees, because Astro
copies it into `dist/`. Two of the platform's limits are worth knowing before
reaching for either file:

- **No domain-level redirects in `_redirects`.** A rule whose source is a hostname
  is rejected, so `www` cannot be folded into the apex from this repository.
- **2,100 rules, 2,000 of them static.** This file has 14.

### Verifying a deploy

```bash
curl -sI https://coryso.com/products/ | head -5          # 200, text/html
curl -sI https://coryso.com/_astro/<hashed-file>         # immutable, one year
curl -s  https://coryso.com/zh-hant/ | head -3           # the fifth language is live
curl -sI https://coryso.com/nope/ | head -3              # 404, and an HTML body
curl -s  https://coryso.com/sitemap.xml | grep -c '<loc>' # one per page
curl -sI https://coryso.com/pages/index.html | head -3   # 301 to /
curl -sI https://www.coryso.com/products/ | head -3      # 301 to the apex, path kept
```

### Rollback

`cf deploy` uploads a Worker *version* and creates a *deployment* pointing at it,
so the previous deployment is the rollback target:

```bash
pnpm exec cf workers versions list
pnpm exec cf workers deployments create \
  --versions '[{"version_id":"<previous-version-id>","percentage":100}]'
```

### `www` redirects to the apex

Every page declares `https://coryso.com` as its canonical URL and `workersDev` is
off, so a second serving hostname would be duplicate content. `www.coryso.com`
therefore **301s to the apex** — and it cannot be done in this repository, because
`_redirects` rejects a rule whose source is a hostname (§ above). It is a
zone-level Redirect Rule instead: `http.host eq "www.coryso.com"` →
`concat("https://coryso.com", http.request.uri.path)`, 301, query string
preserved. Measured after the first deploy: `www.coryso.com/products/` returns
`301 · Location: https://coryso.com/products/`, and the bare `www` → apex root.

The zone keeps a proxied record for `www`, which is what gets the request to the
edge so the rule can fire. It is a `CNAME` to `coryso.com` — kept in-zone, so the
hostname resolves to the same edge the redirect targets — after the original one
(`CNAME www → coryso-landing.pages.dev`) was found pointing at a Pages project
deleted from the account. A path, and the query string with it, survives:
`www.coryso.com/products/outlast-ing/?ref=test` →
`301 · Location: https://coryso.com/products/outlast-ing/?ref=test`. Zone
configuration is not versioned here — this section is the record of what to
recreate, and why it cannot live in the repository.

### The Worker's name

The Worker is `coryso-website`, and that is deliberate: the first `cf deploy`
recorded it under the project directory's name rather than the `worker.name` the
config carried at the time, and the `coryso.com` custom domain was attached to
that record. `cloudflare.config.ts` now says the same thing, so a redeploy cannot
create a second Worker and leave the hostname stranded on an untouched one. The
name is how Cloudflare identifies the deployment in the dashboard; the domain is
independent of it.

## Documentation

`docs/design/` holds the decision record:

| File | Contents |
|---|---|
| `00-brief.md` | charter: goals, constraints, design arguments, rulings R1–R7 |
| `10-visual-language.md` | tokens, material recipes, type scale, component specs |
| `20-ia-wireframes.md` | sitemap, URLs, navigation, wireframes, interactions |
| `30-seo-a11y.md` | metadata, structured data, crawling, performance, WCAG checklist |
| `40-stack.md` | stack decision and the reasoning behind it |
| `50-copy.md` | voice rules and the final copy |
| `60-aqua-visual-reference.md` | research: what Aqua looked like, measured from screenshots |
| `61-hig-principles.md` | research: the interface rules Apple actually published |
| `62-web-translation.md` | research: how Apple put Aqua on the web, 2001–2007 |
| `63-ui-pass.md` | the layout/material doctrine pass, and what it superseded |
| `70-i18n.md` | **the five languages**: URL shape, the gates, the typography fixes |
| `99-design-spec.md` | **start here** — rulings, component placement, build order, gates |

`60`–`63` are research records, not specifications: they change no token and no
rule. When any document disagrees with `99-design-spec.md` §1, §1 wins.

The static mockup the implementation was ported from has been removed: its
stylesheet was a second copy of `src/styles/aqua.css` and would have drifted. The
built site is now the reference.