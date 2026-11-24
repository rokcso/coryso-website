# 40 · Stack Decision (prerequisite for Phase 2 implementation)

> Status: decided · Authoritative scope: **tool selection, build contract, asset pipeline, deployment shape**
> Not authoritative: visual values (W1 §1.7) / URL shapes (W2 + 99 §1.3) / metadata and budgets (W3)
> Every judgement here hangs on a concrete number or an acceptance-gate ID (G1–G10). Preference and fact are written apart; see §10.

---

## ⛔ W4 Ruling: the "Eleventy" conclusion in §0 is void; use **Astro 7**

> Appended by the Lead before Phase 2 started; **its priority is above everything else in this document**.
> The analysis below (§1–§10) **is still valid and worth reading** — only the final one-line selection is void.

### Why I overturned myself

The W5 analysis was competent, but it **compared the wrong thing**: it filed Astro under "component framework",
then rejected that whole category using the **≈456 KB JS** measured from a Next.js static export.
That figure holds for Next; for Astro with `output: 'static'` and zero islands it **does not hold at all** —
Astro emits plain HTML, and its default runtime payload is 0.

Which is to say: **G6 (JS ≤8KB) never actually tested Astro.** It was condemned by association.

### The real head-to-head: Astro vs 11ty, against our gates

| Gate | Astro | 11ty | Verdict |
|---|---|---|---|
| G1 crawlability (pure static, zero hydration) | `output:'static'` is zero JS by default | zero JS | tie |
| **G2 single data source** | Zod schema validation, a missing/oversized field **fails at build time** | must hand-write `validate-content.mjs` | **Astro wins** |
| G6 size | 0 KB JS | 0 KB JS | tie |
| R3/§1.6 content gate | the same Zod + `refine` expresses "≥250 words" | hand-written script | **Astro wins** |
| Image pipeline (4000×4000, ICO with a renamed extension) | `astro:assets`, sharp built in | `@11ty/eleventy-img` | tie (less config in Astro) |
| sitemap | `@astrojs/sitemap`, one line | hand-written template | Astro slightly ahead |
| 14 components with slots | `.astro` native slots | Nunjucks macros simulating slots, clumsy | **Astro wins** |
| Dependency tree / determinism | ships Vite, many dependencies | few dependencies | **11ty wins** |
| Learning cost (single maintainer) | `.astro` syntax is close to HTML | Nunjucks + conventions | tie |

**The decisive factors are G2 and the content gate.** This project's documented number-one failure mode is
**drift between data and output** (current site: 4 JSON-LD entries vs 9 products, 0/4 descriptions verbatim-identical, fabricated lastmod).
A Zod schema makes that class of error **fail at build time** instead of relying on discipline — Astro hands that over for free,
where with 11ty I write it myself, maintain it myself, and have to remember to run it.

### W5's two reasons against Astro, examined one by one

1. **"`public/` is a pure copy, so `_redirects` needs a build hook"** → does not hold.
   Our redirect table is **static** (4 old URLs → new URLs, see W2 §3.3),
   so it goes straight into `public/_redirects` and is copied verbatim. A hook is only needed when "the redirect table is derived from data", and it is not.
2. **"The template cardinality is only 1, so no component framework is needed"** → the conclusion is right, the reasoning does not point at 11ty.
   "No heavy component framework" does not entail "use 11ty", because Astro equally does not require you to write components —
   but **when you do want to**, `<Window><slot/></Window>` is far cleaner than a Nunjucks macro, and we have 14 of those things.

### The one genuine advantage of 11ty, and how I carry it

**Fewer moving parts** (no Vite, no plugin ecosystem, small dependency tree). That is true and I will not pretend otherwise.
The way I carry it is to move it off the critical path:
- commit `package-lock.json` + commit `dist/`
- Cloudflare Pages' build command may be a no-op; what ships to production is the **committed output**
- so toolchain availability is not a precondition for shipping, and a failed build cannot take the site down

### Final configuration

```js
// astro.config.mjs
output: 'static'        // no SSR, no adapter
integrations: [sitemap()]   // the only plugin
// forbidden: any client:* directive, view transitions, partytown, framework integrations
```

- Components: `.astro` + `<slot />`, **zero client directives**
- Styles: one `src/styles/aqua.css` (the proven material set from the demo), imported globally
- Data: `src/data/*.json` + Zod schema, validated at build time
- Publishing: `dist/` is committed; the Pages output directory = `dist`

**Conclusion: Astro 7.** §1–§10 below are kept as the archive and argumentation of the 11ty plan;
their conclusions on "template cardinality 1, field counts, asset rules, caching strategy, deployment isolation" **remain valid**.

---

## 0. Conclusion at a glance (⚠ voided by the section above, archive only)

**Recommendation: Eleventy 3.x (Nunjucks templates) + hand-written CSS + a single hand-written 8KB JS + `@11ty/eleventy-img` (sharp) + one self-written validation module `scripts/validate-content.mjs`.**

Reason in one line: of this project's 17 URLs, **10 are generated from one data array of 9 records** (`/products/` + 9 detail pages) and **7 are hand-written one-off documents** (`/`, `/graveyard/`, `/studio/`, 2 legal pages, `/404`, `/styleguide/`). What is needed is therefore a "data → template" layer, not a "component framework" layer. Eleventy's source format is `.html` itself, so those 7 one-off pages cost zero template learning; the 10 data-driven pages are covered by a single family of Nunjucks macros.

**Runner-up: Astro** (switch to it when the image count reaches ≥50 and needs multiple responsive variants).
**Third: Hugo** (if CI cannot run a Node runtime). See §9, the counter-argument.

**Three points the Lead must decide** (blocking P2B):
1. **Whether to commit `dist/` to the repo** so Cloudflare Pages publishes with zero build (§7.3). Affects determinism, rollback granularity, and the build dependency when serving mainland China.
2. **The CJK word-count conversion ratio for the content gate** (§5.4). The author is a Chinese user, the site's primary language is en, and `≥250 words` has no single definition over Chinese body text.
3. **Whether `icon` is forced to be a bitmap/SVG**, i.e. whether the emoji fallback (currently Feishu Document Creator 🐦, Hugo Bear Neo 🧸) is forbidden (§6.4). This changes the field contract in W2 §2.5.

---

> ⚠ **W4 correction**: `metaDescription` has been removed from the schema. `summary` is the **only** description field;
> it feeds the visible summary, `<meta name="description">` and the JSON-LD `description` at once.
> Field count 17 → 16 — two description fields = two sources of truth = exactly the drift G2 exists to prevent. See `99-design-spec.md` §1.2 / §7.

## 1. Size it first

### 1.1 URL → template: 17 URLs, **8 template shells**

Derivation of 17 (recomputable: 16 public URLs + 1 build-time `/styleguide/`):

| # | URL | Instances | Template shell |
|---|---|---|---|
| 1 | `/` | 1 | **T1 Home** |
| 2 | `/products/` | 1 | **T2 Product index** |
| 3–11 | `/products/<slug>/` | **9** | **T3 Product detail** (1 shell, tiers A/B only reorder blocks) |
| 12 | `/graveyard/` | 1 | **T4 Graveyard** |
| 13 | `/studio/` | 1 | **T5 Studio** |
| 14–15 | `/privacy-policy/`, `/terms-of-service/` | **2** | **T6 Legal** (99 §1.4 C1: long documents, single window; both pages share a shell, only the body differs) |
| 16 | `/404` | 1 | **T7 404** |
| 17 | `/styleguide/` (P2B exit condition) | 1 | **T8 Styleguide** (not shipped, not in the sitemap) |

- **Template kinds = 8** (7 public).
- **Average instances per template = 17/8 = 2.1**. Apart from T3 (9×) and T6 (2×), **5 templates are used exactly once**.
- **The only template with a cardinality is T3.** 10 of the 17 URLs (59%) are driven by "the same products array"; 7 (41%) are single-instance documents with distinct content.

Sensitivity (gate G9 requires N to be variable; here N is pushed to the limit):

| N (products that pass the gate) | URLs | Template shells | Note |
|---|---|---|---|
| 9 (ideal) | 17 | 8 | current plan |
| 3 (the realistic value in the 99 §5 risk register) | 11 | 8 | T3 still needed |
| 0 | 8 | **7** | T3 disappears together with the 5.14 Dock (99 §1.7) |

**Conclusion 1: the template cardinality is 1, not 9.** The premise "9 pages are worth a component framework" does not hold; the only thing that genuinely needs automation is **T3 × 9** and **the T2 list**.

### 1.2 Component → reuse: the matrix holds **14**, not 13

The deployment matrix in 99 §2 has 17 rows; after dropping 5.7 (reserved), 5.12 and 5.13 it is **14**. The "13 + 1 reserved" arithmetic in §2.1 is wrong (17 − 2 not built = 15, minus 1 reserved = 14). That number has to be fixed first, otherwise P2B's exit condition ("13 components viewable in all states") makes the implementer build one component short.

Number of templates each component appears in (counted cell by cell in the 99 §2 matrix, `●`/`○` both count):

| Templates appeared in | Component | Count |
|---|---|---|
| 7 (site-wide) | 5.1 Window, 5.2 Title bar, 5.4 Tab bar, 5.16 Link/body | **4 = 28 placements** |
| 6 | 5.3 Traffic lights (absent on legal pages) | 1 = 6 placements |
| 4 | 5.5 Gel button, 5.8 Breadcrumb, 5.11 Badge | 3 = 12 placements |
| 2 | 5.9 Sidebar, 5.10 Table, 5.17 Product card | 3 = 6 placements |
| 1 | 5.6 Search, 5.14 Dock, 5.15 Tooltip | 3 = 3 placements |

- **55 placements in total**, average reuse 3.9×, but the distribution is bimodal: **4 shell components eat 28 placements (51%)**, while the other **10 components take only 27**, and **3 of those appear once**.
- The "thickness" of reuse sits in the **layout shell** (window / title bar / tab bar / body) — a magnitude a partial (an insertable template fragment) already solves; it needs none of a component framework's slots, prop validation or lifecycles.

**Conclusion 2: component reuse does not justify a framework.** The reason a build is justified is not components; it is the data cardinality in §1.1 and G2 in §2.

### 1.3 Product data: 16 fields (W3 schema), 21 (with W2 on top)

| Source | Fields | Count |
|---|---|---|
| W3 §2.2 JSON schema | `slug` `name` `kind` `status` `tagline` `summary` `body` `metaTitle` `applicationCategory` `operatingSystem` `url` `icon{src,w,h}` `screenshot` `launched` `retired` | **16** |
| W2 §2.5 additions | `platforms[]` `price` `released`/`updated` `features[]{title,body}` `tier` | +5 |
| **Total** | | **22** |

- 9 products × 22 ≈ **198 values**; `graveyard.json` 5 records × 5 fields = **25 values**. **Total content ≈ 220 values.**
- That is the order of magnitude "one person proofreads it in Excel in an afternoon". It shows the build step's value is **not typing saved** but: ① verbatim identity in three places (G2) becomes structurally impossible to drift; ② the gate can fail the build (R3); ③ sitemap/internal links/footer cannot be forgotten.

**Conclusion 3: the criterion is "number of data-driven pages" plus "consistency requirements", not "lines of code".** 220 values + 10 data-driven pages + G2's verbatim-identity requirement = a build is mandatory; 220 values + 8 template kinds + low component reuse = not worth introducing a component runtime for.

---

## 2. Candidates and scoring gate by gate

### 2.1 Five candidates

| Code | Approach | Runtime dependency |
|---|---|---|
| **A** | Hand-written HTML + a self-built minimal Node/Go generator script | Node or Go + sharp/imagick |
| **B** | Astro (static output, zero islands) | Node + hundreds of packages (Vite/sharp chain, order of magnitude ≈200) |
| **C** | **Eleventy 3.x** | Node + on the order of a hundred packages (including sharp; measured with `npm ls --all` at implementation time) |
| **D** | Hugo | a single Go binary, **zero packages** |
| **E** | Next.js `output: 'export'` | Node + React runtime |

### 2.2 Scoring gate by gate (criteria from 99 §4, no impression points)

Notation: **P** = satisfied directly; **W** = satisfied but with extra engineering (state which); **F** = structurally unsatisfied.

| Gate | Criterion (99 §4) | A self-built | B Astro | C Eleventy | D Hugo | E Next |
|---|---|---|---|---|---|---|
| **G1** crawlability | output is complete static HTML, zero hydration | P | P (with zero islands) | P | P | **F** — the SSG HTML is complete, but the React runtime is necessarily injected, so zero hydration does not hold |
| **G2** single data source | JSON → HTML + JSON-LD + meta description, verbatim-identical in all three | **W** hand-written HTML escaping + hand-written JSON escaping, **which is exactly the current site's P0 failure mode** (a `"` in the description breaks silently) | P `JSON.stringify` + automatic HTML escaping | P as at left | W `jsonify` escaping is safe, but field validation can only lean on `errorf` inside templates | P strongest type guarantees — but vetoed by G6 |
| **G3** contrast | hand-written CSS, utility classes forbidden | P | P (must enforce one global CSS, scoped forbidden) | P | P | P |
| **G5** structure | same, semantic tags fully under hand control | P | P | P | P | P |
| **G7** animation | controllable at the CSS layer, `transition:all` = 0 | P | P | P | P | P |
| **G6** size | CSS ≤16KB gz / JS ≤8KB gz / third-party 0 | P (0 bytes JS also possible) | P (0 JS by default) | P (0 JS by default) | P (0 JS) | **F** — a static export of a blank marketing page ships ≈456 KB JS (external measurement, see §10 fact F3); and `next export` does not strip JS a static page does not need (vercel/next.js#21292, long-standing behaviour since 2021) |
| **G8** font resilience | font stack defined at a single point + zero `line-height:normal` | P | P | P | P | P |
| **G9** layout resilience | rebuild with N from 9→2, column count/Dock/footer height degrade with it | W logic must be written by hand | P | P | W branches in Go templates; testable but hard to read | P |
| **G10** a11y backstop | axe scans the output directly | P | P | P | P | W hydration mutates the DOM, so scan after JS has run |

**G1/G3/G5/G7/G8/G10 do not discriminate among A–D** — they are gates about "do you hand-write CSS/semantic tags", and the tool is not to blame for that. Only three genuinely discriminate: **G6 (E is out)**, **G2 (A is weakest)**, **G9 (D is slightly expensive)**.

### 2.3 Five things that must be evaluated outside the gates

| Capability | A self-built | B Astro | C Eleventy | D Hugo | E Next |
|---|---|---|---|---|---|
| **sitemap generation (with git lastmod)** | write ~40 lines yourself | `@astrojs/sitemap` + `serialize` to inject lastmod | one `.njk` template looping the collection, ~15 lines | custom output format, requires editing the `outputs`/`mediaTypes` config — the most convoluted | plugin or hand-written, feasible |
| **`_redirects` / `_headers` generation** | write it yourself | **`public/` is a pure copy**, generating them means writing an `astro:build:done` hook | one template file, 6 lines | same as sitemap, custom output format needed | must write it yourself |
| **Image pipeline (8 icons + ≤9 screenshots → WebP/AVIF + dimension correction)** | wire sharp yourself | **strongest**: `astro:assets` declarative, writes `width`/`height` automatically | strong: `@11ty/eleventy-img`, `formats:['webp','avif']` + content-hashed filenames | strong: `Resize`/`Process "webp"`, **AVIF output since v0.162+**, `reflect.IsImageResourceProcessable` determines "this is not an image" | **F grade**: image optimization via `next/image` is disabled under static export, `unoptimized` is mandatory |
| **Build determinism (same input, same output)** | depends on how you write it | yes (Vite content hashing) | yes | yes (the strictest tier) | yes |
| **Lock-in risk (what a tool switch rewrites)** | templates are the functions you wrote — everything rewritten | all `.astro` rewritten; **the CSS/HTML contract and content JSON stay untouched** | all `.njk`/`.html` rewritten; as above, untouched | all Go templates rewritten; as above, untouched | everything rewritten + the G6 penalty |

### 2.4 Score roll-up

| | G6 | G2 | Images | redirects/headers | Dependency surface | Verdict |
|---|---|---|---|---|---|---|
| A self-built | ✅ | ⚠️ weakest | ⚠️ self-built | ⚠️ self-built | ✅ smallest | **Not chosen**: reintroduces G2's failure mode (escaping) |
| B Astro | ✅ | ✅ | ✅ strongest | ⚠️ hook | ⚠️ largest | **Runner-up** |
| **C Eleventy** | ✅ | ✅ | ✅ | ✅ **smoothest** | ✅ small | **Chosen** |
| D Hugo | ✅ | ⚠️ | ✅ | ⚠️ most convoluted | ✅ **zero** | Third (see §9) |
| E Next | ❌ | ✅ | ❌ | ⚠️ | ❌ | **Not chosen** |

The three decisive differences that make C win (all project-specific, not generic pros and cons):

1. **7/17 pages are hand-written one-off documents.** Eleventy's source file is `.html` itself, so those 7 pages are written as HTML with zero template syntax; Astro wraps every page in a `.astro` layer, Hugo wraps every page in front matter + layout. 41% of the 17 URLs are "write it once and never touch it again", and this difference is real daily friction.
2. **G6 wants "1 CSS file" and JS ≤8 KB.** In Eleventy's output HTML, which assets each page references is written out line by line, and `dist/` is explainable 1:1 against the source. Astro goes through Vite chunking, so guaranteeing "one CSS file site-wide, no per-route splitting" requires verifying Vite's chunk strategy in reverse.
3. **`_redirects`/`_headers`/sitemap must come from the same source as "the gated set" (W2 §2.5).** In Eleventy those three are three template files that `for` over that set directly; in Astro `public/` is a pure copy, so a generated version needs a build hook.

---

## 3. Explicit rejections

### 3.1 No SSR (in any form)

1. **SSR violates G1's criterion itself.** The first byte must already contain all content (W3 R1), and SSR satisfies that; but G6's "0 third-party requests" and "JS ≤8KB" hold under an SSR framework only with extra trimming, while the only capability SSR offers (content that varies per request) is **used by this project exactly zero times**: no login, no personalisation, no inventory, no A/B.
2. **The cost is real**: a long-running process / Edge Function serving 17 static HTML files is purely added failure surface (runtime version, cold starts, regions).
3. **It works against R4's intent**: R4 wants "data source → build-time HTML"; SSR turns it into "data source → request-time HTML", degrading the fixes for 3 P0s (JSON-LD drift and friends) from "assert at build time" to "pray at runtime".

### 3.2 No Tailwind / no utility-class framework

The criterion is not "hand-writing is better"; it is **this project's CSS budget and the shape of the material recipes**:

1. W3 §7.1 gives CSS a budget of **16 KB gzip**; the current hand-written CSS is **1468 B gzip**. Aqua's six materials (pinstripe / glass title bar / gel / window / candy-stripe / traffic lights) are combinations of **multi-layer gradients + inner shadows + `::before` highlight layers**, and every recipe in W1 §2 is 5–15 related declarations. Tailwind's equivalent is 20+ classes stitched into one `bg-[linear-gradient(...)]` arbitrary value — arbitrary-value syntax moves the recipe out of CSS into HTML, **after which the recipe is not greppable, not diffable, and not statically parseable by the §11.2 contrast script**. G3 requires "run the contrast script over every text/background pair", and the script must be able to read the gradient stop values; when recipes are scattered as arbitrary values across 30 HTML files, that script cannot be written.
2. **G7 requires `transition: all` to appear 0 times**, with `prefers-reduced-motion` fully covered. One global guard (W1 §5.0) written once in CSS is enough; spread across classes it cannot be asserted.
3. **G9 requires builds not to collapse as N changes.** Driving the column count from `data-count` or `:has()` is 3 lines of CSS; with utility classes it becomes dynamic class names like `md:grid-cols-${n}` assembled in templates — and Tailwind's JIT **cannot see class names assembled at runtime**, a known silent failure.
4. Fact: this project **does not need** the only genuine benefit of utility classes (removing the decision cost of "naming things"), because W1 already delivered 14 named components and all tokens.

### 3.3 No CMS

1. **G2 requires the single data source to be asserted at build time.** A CMS moves the data source off-machine → the build has to go over the network → build determinism and "same input, same output" immediately stop holding (remote content may change between two builds), and the CI assertion `git diff --exit-code` becomes void.
2. **R3's gate must fail the build.** A CMS form validation can block "field is empty" but not cross-field/cross-file rules like "body ≥250 words + a real screenshot ≥1280px exists"; and a CMS's `draft` state and "not gated, so no page is generated" are two different semantics.
3. **Zero people besides the author write content.** A single-person studio + 220 values + one JSON file + git is the complete workflow; a CMS here is installing a permissions system on one person's repo.
4. If a writing workflow is wanted later: the correct answer is Markdown files + git (natively supported by Eleventy), not a CMS.

---

## 4. How the Aqua components get built

### 4.1 Mechanism: **Nunjucks macros (build-time partials) + a BEM-style class-name contract + `--aq-*` custom properties**

Three layers, each responsible for one thing, and **all three survive without the chosen tool**:

| Layer | Carrier | Owns | When the tool changes |
|---|---|---|---|
| **Contract layer** | class names + required ARIA + DOM shape (tabulated, see §4.2) | what the component "is" | **unchanged** |
| **Style layer** | `assets/css/aqua.css` (single file, hand-written) + `--aq-*` | what the component "looks like" | **unchanged** |
| **Assembly layer** | `src/_includes/macros/*.njk` | combine contract + data into HTML | swapped for `.astro`/Go partials/template literals — **this layer only** |

`{% macro aquaWindow(id, title, body, opts) %}` expands at build time into a static HTML string. The output contains **no** `<template>`, no `<slot>`, no custom elements — what the browser receives is exactly `<section class="aq-window">…</section>`.

### 4.2 Why not a Web Component

**A Web Component needs JS, and therefore directly violates G1 in this project.**

- `customElements.define()` is JS. Even an empty shell means: with JS disabled, navigation/windows have **no style scope** (`::part` and `:host` all dead), and the page degrades.
- Declarative Shadow DOM (`<template shadowrootmode>`) can be server-rendered, but it requires every component to be **implemented twice, at build time and at runtime**, and a component with `<slot>` cannot project content without JS — the net effect is doing a solved thing twice and trading away greppable class names.
- More fundamentally: W1 §6.5 already establishes the policy "no external icon library, inline SVG, styles from external CSS classes"; custom elements push styles out of the CSS file into a shadow root, directly conflicting with "1 CSS file ≤16 KB (G6)" and "a single point for site-wide tokens (§11 R1)".

**The criterion in one line: if a mechanism only holds when the browser executes code, it has already failed under G1.**

### 4.3 Where the 13 (actually 14) components live

| Layer | Component | Implementation |
|---|---|---|
| **Macros** (need parameterisation) | 5.1 Window, 5.2 Title bar, 5.5 Gel button, 5.8 Breadcrumb, 5.9 Sidebar, 5.10 Table, 5.11 Badge, 5.17 Product card | `macros/*.njk`, 10–30 lines each |
| **Literal fragments** (no parameters or one switch) | 5.3 Traffic lights (always "inactive grey" site-wide, §11.3-OPEN3), 5.15 Tooltip, 5.16 Body | `_includes/partials/`, plain HTML |
| **Local one-offs** (used in one template only) | 5.6 Search box (only `/products/`), 5.14 Dock (detail pages only) | written inline in the T2 / T3 templates, **not extracted into macros** |

**"A component that appears once is not extracted into a macro" is deliberate**: extracting it only manufactures a fake reusable interface (the parameter would only ever take one set of values). This agrees with the numbers in §1.2 — 3 of the 27 placements are singletons, and counting 5.6/5.15, 10 components hold only 27 placements, so the payoff of macro extraction is below the noise floor.

### 4.4 How it holds without JS

- Macros evaluate at build time → the output is plain HTML.
- All states are done in CSS: `:hover`/`:active`/`:focus-visible`/`:checked` (the 5.13 toggle uses the checkbox hack if it is revived)/`[aria-expanded]`/`[hidden]`. G4's "anything with `cursor:pointer` is really clickable" holds naturally here, because no JS binds clicks.
- The only JS (search filtering) obeys W3 R3: it flips the `hidden` attribute only, nodes always stay in the DOM, and with JS disabled every entry is visible (P2C exit condition).

---

## 5. Content gate → hard build failure

### 5.1 Target shape: **structurally unbypassable**, not "remember to run the check"

Do not "add a lint step to CI" (it can be skipped, it can be `--no-verify`-ed). Instead, make it so that **no unvalidated data has any path to a template**:

```
content/products.json            ← the only hand-written source (17 fields from W3 §2.2 + 5 from W2)
        │
        ▼
scripts/validate-content.mjs     ← the only exit. read → validate → return { detail[], indexOnly[], graveyard[] }
        │
        ▼
src/_data/products.js            ← global data file, content = validate(read(JSON))
        │                          (Eleventy's _data may be a function; the function throwing = build failure)
        ├──▶ T1 homepage product matrix (reads .detail + .indexOnly only)
        ├──▶ T2 index page (same)
        ├──▶ T3 detail page (**reads .detail only** — records that failed the gate do not exist here)
        ├──▶ Dock / breadcrumb / footer product column / sitemap.xml / JSON-LD ItemList
        └──▶ _headers / _redirects / robots.txt
```

The key point: **T3's template loops over `.detail`, not `.products`.** A 249-word product does not exist in the detail-page collection at the data layer, so the bug "forgot the guard" cannot be written. The sitemap and the JSON-LD `ItemList` also read the union of `.detail` + `.indexOnly` (verbatim aligned with the last paragraph of W2 §2.5: "must be generated from the same gated set").

### 5.2 Nine assertions (all fail the build, none warn)

| # | Assertion | What it stops |
|---|---|---|
| V1 | `slug` unique, `[a-z0-9-]+`, matches the directory name | duplicate URLs / case-sensitivity 404s |
| V2 | `name.length ≤ 80`; `summary.length ≤ 155` | the current site's FoldLink 159 characters (already named in W3 §2.2) gets caught here |
| V3 | `status ∈ {live,beta,retired}`, `kind ∈ {extension,web,addon}`, `tier ∈ {A,B}` | misspelled enum values silently becoming empty chips |
| V4 | when `status:"live"`, `url` is non-empty and starts with `https://` | a dead primary CTA link |
| V5 | **`wordCount(body) ≥ 250`** (see §5.4) | R3 item 1 |
| V6 | **`screenshot` exists, and `sharp()` decodes width ≥ 1280, ratio 16:10 ±2%** | R3 item 2; also stops "passing an icon off as a screenshot" |
| V7 | `screenshot` file bytes ≠ the bytes of any `icon` file | an icon impersonating a screenshot (the size check cannot catch it) |
| V8 | `features.length ≥ 3`, each `title`/`body` non-empty; `body` contains three sub-headings (what it does / who it is for / how to get it) | R3 item 3 |
| V9 | `icon.w ≤ 256 && icon.h ≤ 256`; `icon` must be PNG/WebP/SVG and the magic number must match the extension | 4000×4000 (64 MB decode), an ICO disguised as PNG (§6) |

Failure output must be **one actionable sentence**, not a stack trace:

```
✗ products:attrikit — V6 screenshot missing (R3 requires ≥1 real screenshot)
  → this product will only produce a /products/ index entry; run with --explain to see the bypass
```

### 5.3 Degradation path (not "allowed through")

A record failing V5/V6/V8 **automatically** degrades to `indexOnly`: a card is produced on `/products/` (linking out to the product itself, visually identical to a non-degraded card, a hard requirement of W2 §2.5), **no** detail page is produced, it does not enter the product section of the sitemap, and it does not count in the Dock. The build prints the degradation list and the reasons.

This is **the same mechanism** as "missing assets" (§6): no screenshot = V6 fails = no detail page. **No second switch is needed**, so there can be no dual-track truth like "marked ready but actually has no screenshot".

### 5.4 `wordCount` definition for CJK (**pending Lead decision, OPEN-1**)

R3 says "≥250 words", but charter §3 requires accommodating Chinese. The three definitions differ by 2–3×, so this has to be settled first:

| Definition | Formula | 250 words equals |
|---|---|---|
| (a) Word count (default) | Latin words counted by Unicode word boundaries; each CJK character counts as 0.5 word | pure Chinese needs **500 characters** |
| (b) Character count (Chinese-friendly) | Latin words × 2 + CJK characters | pure Chinese needs **250 characters** |
| (c) Dual gate | `latinWords ≥ 250`, or (`latinWords ≥ 120` **and** `cjkChars ≥ 250`) | mixed text |

**Recommend (a)**, because R3's intent is "this page really answers the question", and Chinese information density is roughly 1.5–2× English, so 500 Chinese characters and 250 English words read in comparable time. This is a **preference**, not a fact, hence the decision.

### 5.5 Relationship with `/studio/`

99 §1.6 extends the same gate to `/studio/` (the page is only built at ≥300 words). In implementation it is a second entry point into the same module: `validateContent({ pages: [...] })`, with identical assertion semantics (`< 300` → the page is not generated, `How we build` folds back into the homepage, Contact becomes a footer anchor). **One validator, two thresholds.**

---

## 6. Asset pipeline rules

### 6.1 Current inventory (measured, `file(1)` + `du`)

| File | Measured | Problem | Rule hit |
|---|---|---|---|
| `attrikit-icon.png` | 4000×4000, 136 KB | decodes to **64 MB** | V9 catches it outright |
| `urlxcode-icon.png` | 1024×1024, 756 KB | decodes to 4 MB, 756 KB over the wire | V9 catches it |
| `skillix-icon.png` | **MS Windows icon (ICO)**, extension `.png` | browsers may not decode it; and an ICO holds multiple size layers | see §6.2 R2 |
| `nookmark-icon.png` / `bluenoise-icon.png` / `arclet-copier-icon.png` | 256×256, 24–120 KB | displayed at 36 CSS px → edge cap 108 | 2.4× over, downscale needed |
| `foldlink` / `outlasting` / `shipstry` (three) | SVG, 452 B–2.2 KB | no problem | **rasterising forbidden** (W3 §7.5) |
| Feishu Document Creator / Hugo Bear Neo | **emoji only, no `icon_img`** | see §6.4 | — |
| `assets/og.png` | 2400×1200 | HTML declares `1200×630` — **declared value ≠ real pixels**, explicitly forbidden by W3 §7.5 | V10 (new) |

> Incidental find, a definite bug on the current site: `index.html` declares `og:image:width=1200 / height=630`, while the file is actually **2400×1200** (and its ratio is 2:1, not 1.905:1). Social platforms crop by the declared values, with unpredictable results. Turning this into a build-time assertion kills it permanently.

### 6.2 Five pipeline rules

**R1 · The source image may be large; the output must be bounded.**
A source file may be 4000×4000 (64 MB decoded at build time, which a Node process handles comfortably); the **output** edge is ≤ displayed edge × 3 (W3 §7.5): icons 36 CSS px → ship 96×96 (plus one 192×192 for 3×). Source files are **never copied into `dist/`** (Eleventy's `dist/` holds only what the `addPassthroughCopy` whitelist allows; the source directory itself is not in it).

**R2 · Determine type by magic number, not by extension.**
`skillix-icon.png`'s magic number is `00 00 01 00` (ICO). Rule: decoder-reported type ≠ extension → **build fails**, printing an actionable fix command. Reason: silent transcoding hides data-quality problems, and an ICO usually holds several size layers — which layer to take is a human judgement. If the Lead chooses "auto-fix", restrict it to: ICO → take the largest layer → normalise to 256×256 PNG → output. **Recommend failing, not auto-fixing.**

**R3 · Decode budget assertion.**
For any **bitmap that will enter `dist/`**, assert `w × h × 4 ≤ 32 MB` (i.e. `w,h ≤ 2048`). No limit on source files, but source files may not enter the output.

**R4 · SVG stays SVG.**
No rasterising (W3 §7.5: a 452 B SVG converted to PNG is necessarily more expensive). Assertions: ① has a `viewBox`; ② no `<script>`, no external `xlink:href`, no base64-embedded bitmap; ③ file ≤ 8 KB. SVG output carries no content-hash suffix (the filename is already semantic); invalidation relies on `immutable` in `_headers` plus manual renaming.

**R5 · Output format and size.**

| Purpose | Shipped size | Format | Cap | Degradation order |
|---|---|---|---|---|
| Product icon | 96×96 (+192) | SVG first, then WebP | ≤ 8 KB | WebP q80 → q72 → q64, warn if still over (no fail) |
| Detail screenshot | 1280×720 | WebP (AVIF optional) | ≤ 120 KB | WebP q82 → q74 → 1280 width down to 1152 |
| OG image | 1200×630 | JPEG q82 | ≤ 200 KB | force re-crop to 1200×630 |

`srcset` is generated **only when the output > 8 KB** (W3 §7.5: one extra request costs more). Output deduplication is guaranteed for free by `@11ty/eleventy-img`'s content-hashed filenames.

### 6.3 Behaviour when assets are missing (three explicit degradations, not four random outcomes)

| What is missing | Behaviour | Basis |
|---|---|---|
| Screenshot | no detail page (→ `indexOnly`), the index card links out to the product itself | R3 / V6 |
| Icon bitmap | generate a **deterministic letter tile** (inline SVG, `name[0]`, background `--aq-gel-graphite`), **no emoji** | see §6.4 |
| Screenshot/icon non-compliant (size/type) | **build fails**, no degradation | §6.2 R2/R3: wrong data types are fixable; silent degradation lets an error live on |

The distinction: **"content not written yet" degrades; "the file is broken" fails.** The former is a scheduling problem, the latter a data problem.

### 6.4 emoji as icon must be forbidden (**pending Lead decision, OPEN-2**)

Current state: Feishu Document Creator (🐦) and Hugo Bear Neo (🧸) have only emoji, no `icon_img`.

Three arguments against emoji (the first two are facts):

1. **Rendering depends on the OS font.** The same codepoint is three completely different pictures on macOS (Apple Color Emoji), Windows (Segoe UI Emoji) and Android (Noto Color Emoji). This has the same root as §11.3-OPEN1's "layout must not depend on font metrics" — a 48px emoji measures 2–4px different in width across systems, and its baseline differs too.
2. **G6's "first-screen images ≤ 40 KB" is irrelevant to emoji, but the CLS target (≤0.05, W3 §7.2) is not.** An `<img>` can have `width`/`height` hard-coded; an emoji text node cannot.
3. W2 §2.5 has already written "the emoji fallback is visually unacceptable" into the field contract (`icon` 44px product mark).

Recommendation: `icon` accepts only `{ src, w, h }`; the letter tile is the default degradation; the emoji field stays in the data as a source of `alt` text (a semantic label such as "Hourglass") and takes no part in visuals.

---

## 7. Deployment and caching (Cloudflare Pages)

### 7.1 Directory shape

```
src/                    ← templates and hand-written pages (the only build input)
  _data/products.js     ← the validator's exit
  _data/site.js         ← site constants (domain, year, navigation)
  _includes/macros/*.njk
  index.html  products/index.html  products/<slug>/index.html (templates)
  graveyard.html  studio.html  privacy-policy.html  terms-of-service.html  404.html  styleguide.html
  assets/css/aqua.css   assets/js/filter.js
content/products.json   content/graveyard.json   content/pages.json
assets-src/img/*        ← raw assets (the 4000×4000 one lives here)
dist/                   ← build output = the deployment directory
  _headers  _redirects  robots.txt  sitemap.xml
```

`docs/` **is not inside `src/`, so it structurally cannot enter `dist/`** — a stronger solution than blocking it in `_headers`.

### 7.2 URL → file (satisfying R2's "directory + trailing slash", zero `_redirects`)

| URL | Output | Mechanism |
|---|---|---|
| `/products/nookmark/` | `dist/products/nookmark/index.html` | directory + `index.html` |
| `/products/nookmark` | — | Pages issues an automatic 308 → trailing slash (equivalence-preserving hand-off, W3 §6.3) |
| `/privacy-policy/` | `dist/privacy-policy/index.html` | **keep the original slug, add a trailing slash only** (99 §1.3 correction A) |

`_redirects` therefore only holds **5 legacy 301s** (`/pages/*.html` → new URLs, `/pages/` → `/`), generated by a template from `legacyPaths[]` in `content/pages.json` — delete a page and its redirect disappears with it, leaving no orphan 301.

### 7.3 Caching and content hashing

```
# dist/_headers (generated at build time, not hand-edited)
/assets/*
  Cache-Control: public, max-age=31536000, immutable
  X-Content-Type-Options: nosniff

/*.html
  Cache-Control: public, max-age=0, must-revalidate
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

- **Hash source**: images are emitted by `eleventy-img` as `icon-96.<hash>.webp`; CSS/JS are renamed at build time by a custom filter to `aqua.<hash>.css`. **The name referenced in the HTML and the filename written out are produced by the same function**, so they cannot disagree.
- **`immutable` presupposes the hash always changes.** CI assertion: no `.css` / `.js` / `.webp` under `dist/assets/` may lack a content-hash segment (the hash's shape is decided by `eleventy-img` and the custom filter; the assertion only requires "the filename contains a segment that varies with content", not a fixed length or radix).
- **`_headers` does not support matching by host** (proven in W3 §6.3), so noindex on preview branches can only come from a **build-time environment variable**: when `CF_PAGES_BRANCH !== 'main'` ① inject `<meta name="robots" content="noindex">` into every page; ② append `/*: X-Robots-Tag: noindex` to `_headers`. Both strings must be 0 in the production branch output — another CI assertion.

### 7.4 Isolation of `docs/` (currently it is in fact public)

Three layers, and the first is structural:

1. **Does not enter `dist/`** (§7.1). This is the root fix and needs no configuration.
2. **Transition period** (before `dist/` goes live): add `/docs/* → X-Robots-Tag: noindex` to `_headers`.
3. **Critical detail**: `robots.txt` must **not** carry `Disallow: /docs/`. `noindex` only takes effect if the crawler can fetch the file; `Disallow` means it never sees the `noindex`, so already-indexed `/docs/*` stay in the index forever (the standard `robots.txt` vs `noindex` trap; the same principle as W3 §6.1 item 3). Correct order: emit `noindex` → wait for GSC to confirm "excluded" → then consider removing the files (return 410).
4. Also remove the three `Disallow: /assets/css/` and `/assets/js/` lines from the current site's `robots.txt` — the direct root cause of S1 (no CSS/JS before render), in direct conflict with G1. `robots.txt` becomes build-time generated too, with an assertion: it contains no `/assets/`.

### 7.5 Whether to commit `dist/` (**pending Lead decision, OPEN-3**)

| | A commit `dist/` | B let Pages build |
|---|---|---|
| Determinism | **strongest**: the output is the bytes in the repo, Pages builds nothing | depends on Pages' Node version + lockfile |
| R4's `git diff --exit-code` | becomes **the pre-deploy gate itself**, holds naturally | must run in CI and compare |
| Rollback granularity | `git revert` one commit, the HTML diff is reviewable | "roll back to a deployment" in the Pages console |
| Repo size | +2–3 MB (17 HTML files + ~20 images) | 0 |
| Risk | forgetting to rebuild before committing the source (→ caught by the diff gate) | a Pages build-environment change (major Node version) silently alters the output |

**Recommend A**, because in this project the only threat to "100% same output for the same input" is not the builder but **toolchain version drift** (a new sharp/libvips version → different AVIF encoder output → different bytes → different hashes → every image filename changes → one huge diff unrelated to content). Committing `dist/` makes that class of change explicit, reviewable and rejectable.

---

## 8. Recommendation and migration path

### 8.1 Recommendation

**Eleventy 3.x + Nunjucks macros + single-file hand-written CSS + single-file hand-written JS + `@11ty/eleventy-img`(sharp) + self-written `validate-content.mjs` → `dist/` → Cloudflare Pages.**

The dependency list is exactly those items; `dependencies` in `package.json` targets ≤ 3 entries (`@11ty/eleventy`, `@11ty/eleventy-img`, `sharp`), all pinned to exact versions (no `^`).

### 8.2 Stepwise migration (every step has a rollback point)

| Step | Action | Verification | **Rollback point** |
|---|---|---|---|
| **S0** | `git tag pre-aqua`; record the current site's `curl -sI` response headers for every URL | snapshot committed | the tag itself |
| **S1** | create the `src/`+`content/`+`dist/` skeleton, deploy to a Pages **preview branch**, leave `main` untouched | the preview URL opens an empty shell | zero production impact (main unchanged) |
| **S2** | P2B: full `--aq-*` token set + 6 materials → `aqua.css`; build `/styleguide/` | contrast script all pass, 0 failures; `gzip -c dist/assets/css/*.css` ≤ 16384 | preview |
| **S3** | P2A→data: upgrade `content/products.json` to 22 fields + `validate-content.mjs` | which of the 9 records pass the gate and which degrade — the list is printed | the data file is new; delete it |
| **S4** | P2C: T1 homepage + T2 index (with N self-adaptation, client-side filtering) | G1: `curl` the homepage HTML and find 9 names + 9 links + the email all present; G2 three-way diff | preview; **the old `index.html` is still at the root** |
| **S5** | P2D: T3 detail (N = the passed count) + Dock | rebuild with N set to 2: no overflow, Dock degrades (G9) | preview |
| **S6** | P2E: T4/T5/T6/T7 | axe: 0 critical/serious across the 5 templates (G10) | preview |
| **S7** | P2F: sitemap / `_redirects` / `_headers` / robots / JSON-LD `@graph` | the W3 §9 checklist, item by item | preview |
| **S8** | **cut over to production**: change Pages' "build output directory" from `/` to `dist`; move the old root `index.html`, `pages/`, `assets/`, `sitemap.xml`, `robots.txt` out of the repo | full URL smoke test: 16×200, 5×301, 404 returns a real 404 | **change one config field** (set the output directory back to `/` in the Pages console) + the old files are still in git history. The cleanest rollback point on the whole route: no code to revert |
| **S9** | resubmit the sitemap to GSC, watch for 4 weeks; after `/docs/*`'s noindex takes effect, confirm exclusion | index count does not drop | keep the S0 snapshot |

**S8 is the only step with SEO risk**, so its design target is "rollback cost = one string".

### 8.3 What would make me change my mind (invalidation conditions, falsifiable)

The recommendation rests on these three numbers holding. If any breaks, the conclusion flips:

1. **Template cardinality still ≤ 3 multi-instance templates, and ≤ 14 components** → if product pages swell to 5 sub-pages per product (changelog / docs / pricing / compare), multi-instance templates go from 2 to 6 and URLs from 17 to 50+, switch to **Astro** (content collections' multi-collection model fits layered content better than Eleventy's `_data`).
2. **First-screen images ≤ 40 KB, site-wide images ≤ 30** → if screenshots become 6 per product × 3 breakpoints = ~160 variants needed, `@11ty/eleventy-img`'s manual configuration cost exceeds `astro:assets`' declarative convenience, switch to **Astro**.
3. **CI can run Node** → if the build must run in an environment without Node (or "zero dependencies, auditable" becomes a hard requirement), switch to **Hugo** (see §9).
4. Additional signal: **Eleventy v4 ships and brings breaking changes that require editing templates** (v4 is currently in alpha). If this project has not been touched for 2 years by then, switching to Hugo may cost less than upgrading — that needs recalculating at the time; it cannot be asserted now (`OPEN:`).
5. Additional signal: **the JS budget rises from 8 KB to 40 KB** (say a real in-site comparison table, sorting + combined filtering). Only then does "islands or not" become a real question.

---

## 9. Counter-argument: in defence of Hugo

What I am defending is the **Hugo** I do not recommend — the only tool that beats my choice on three axes.

**First, it compresses the whole build chain into a 30 MB binary.** My recommendation has 3 npm dependencies + a dependency tree of ~120 packages + sharp's libvips; Hugo is `brew install hugo` and then `hugo`. That means the same commit builds to the same bytes in 2026, 2028 and 2031 — and the most fragile link in my plan is exactly here: change the libvips version behind sharp once and the AVIF encoder's output bytes may change, so every image filename's hash changes and a giant diff unrelated to content appears in `dist/`. I chose to commit `dist/` for determinism; Hugo does not need that patch at all.

**Second, it has filled in what I thought it lacked.** AVIF **output** since v0.162; `reflect.IsImageResourceProcessable` decides directly whether "this file is an image" — meaning `skillix-icon.png` (actually an ICO), which in my plan needs a sharp exception plus my own error handling, in Hugo is one assertion: `if not (reflect.IsImageResourceProcessable $r) { errorf ... }`, with clearer semantics. `resources.Fingerprint` gives content hashes natively, and `jsonify`'s escaping is correct at the same level as `JSON.stringify` — the "JSON-LD escaping trap" I used to rule it out does not hold against `jsonify`.

**Third, it is by far the fastest, and speed changes how you work.** The Eleventy build of 17 pages takes roughly 1–2 seconds; Hugo roughly 50 ms. The difference is not the waiting, it is the density of the feedback loop under `--watch`: a cycle where a one-line CSS change shows its result immediately changes what is the core work of this project — tuning 6 material recipes. Add zero `node_modules`, and a repo left alone for 5 years still starts with `git clone && hugo`.

**Why I still do not choose it:** the two "most convoluted" items in §2.3 (`_redirects`/`_headers` generation needs a custom output format) and "7/17 are hand-written one-off documents" in §1.1 (Hugo needs front matter + layout for every page). Together they turn "a simple page" in this project into something that requires template knowledge to write. But that is my preference and my friction estimate, not a fact — if the Lead values build longevity and dependency surface more, Hugo is a choice I cannot refute.

---

## 10. Fact / preference / OPEN

### 10.1 Facts (recomputable or externally verifiable)

| # | Fact | Source |
|---|---|---|
| F1 | Current `products.json` is 9 records × 5 fields; the target schema has 22 fields; total content ≈ 220 values | §1.3 of this file, `assets/data/products.json` read directly |
| F2 | The current site's product grid is 100% rendered by JS (`.products-grid` is empty in the HTML; `main.js` fetches then sets `innerHTML=""`) | `index.html:267`, `assets/js/main.js:29` |
| F3 | A Next.js static export of a blank marketing page ships ≈456 KB JS; `next export` has long failed to strip JS a static page does not need (vercel/next.js#21292, open since 2021) | third-party measurement (2026-10-20) + the GitHub issue. **Not re-measured on this project**; the order of magnitude is credible, the absolute value is not guaranteed |
| F4 | Hugo supports AVIF output since v0.162.0; `reflect.IsImageResourceProcessable` (v0.157.0) determines processable image types | gohugo.io docs |
| F5 | Eleventy v3.0.0 was released 2024-10-01; the current stable line is v3.1.x, v4 is in alpha | 11ty.dev/docs/versions |
| F6 | `attrikit-icon.png` is 4000×4000 (64 MB decoded), `urlxcode-icon.png` is 1024×1024 (756 KB), `skillix-icon.png` is actually an ICO | measured with `file(1)` |
| F7 | `og.png` is 2400×1200, but the HTML declares 1200×630 | `file(1)` + `index.html:30-31` |
| F8 | Current CSS is 1468 B gzip / 6104 B; JS is 2140 B | `gzip -c`, `wc -c` |
| F9 | The current `robots.txt` contains `Disallow: /assets/css/` and `/assets/js/` | file read directly |
| F10 | Cloudflare Pages' `_headers` does not support matching by host | W3 §6.3 |

### 10.2 Preferences (reasoned, but refutable)

1. Weighing the cost of "hand-written one-off pages" above "build longevity" → this is the **only** real reason for choosing C over D.
2. Accepting a Node dependency tree (~120 packages) in exchange for "templates are HTML". If the dependency tree is treated as a liability rather than an asset, choose D.
3. Recommending the CN definition of 500 Chinese characters (§5.4, definition a).
4. Recommending emoji not be used as visual icons (§6.4).
5. Recommending committing `dist/` (§7.5).

### 10.3 OPEN (no guessing; needs verification or a decision)

| # | OPEN | Who can close it |
|---|---|---|
| OPEN-1 | CJK character-count conversion definition (§5.4) | **Lead** |
| OPEN-2 | Whether emoji are banned as icons (§6.4) → changes the W2 §2.5 field contract | **Lead** |
| OPEN-3 | Whether to commit `dist/` (§7.5) | **Lead** |
| OPEN-4 | The name of Eleventy v3's before-build event (`eleventy.before` vs `beforeBuild`) — it has been renamed between versions; follow the official docs at implementation time | implementer |
| OPEN-5 | Astro's chunking behaviour under "a single site-wide CSS file" needs measuring (anything but a single file violates G6's "1 file") | only needed if switching to B |
| OPEN-6 | Scope of Eleventy v4's breaking changes (alpha) → affects §8.3 item 4 | when it ships |
| OPEN-7 | Whether the `appearance` attribute / Graphite branch affects `dist/`'s size budget (W3 §7.1's 16 KB means "all of Aqua + dark") | implementer, P2B |
| OPEN-8 | Whether Pages 308s `/index.html` → `/` (not measured in W3 A-07) | implementer, before S8 |

---

## 11. Conflicts with the charter

1. **Charter §2 says "do not choose a stack"** — this document *is* Phase 2's selection, a **temporal** lifting of that non-goal, not an overturn: the charter means the design must stay stack-agnostic. §4 here preserves that with the contract layer / style layer / assembly layer split — switching tools rewrites the assembly layer only (14 macros, roughly 300 lines).
2. **The component count in 99 §2.1 is 13; the actual number is 14** (§1.2). If P2B's exit condition is accepted as 13, one component gets missed. This document does not edit 99; it registers the discrepancy here for the Lead to decide on a correction.
3. **The W3 §2.2 schema has 17 fields; W2 §2.5 adds 5** (§1.3). The two contracts have never been merged into one. Recommend the Lead merge them into `content/products.schema.json` before implementation, as the validator's only input — otherwise the "single data source" will have two shapes.
4. **The three questions in charter §9 are still unanswered** (copy ownership, asset reality, site purpose). This document does not depend on them for building P2B/P2C; but the URL count in §1.1 (10–17) and the invalidation conditions in §8.3 both depend on R3's actual pass count.
