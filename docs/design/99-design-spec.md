# W4 · Integration: Coryso Studio Aqua Redesign

> **This file is the first and the last thing an implementer reads.**
> It does not restate the three tickets; it answers four things only: who is authoritative, how conflicts are ruled, what order to build in, and what counts as done.

---

## 0. Document map (who is authoritative)

| File | Authoritative for | Not authoritative for |
|---|---|---|
| `00-brief.md` | goals, non-goals, hard constraints, design arguments, ruling IDs | concrete values |
| `10-visual-language.md` (W1) | **all visual values**: tokens, material recipes, type scale, component pixels, states | page structure, SEO |
| `20-ia-wireframes.md` (W2) | sitemap, URLs, navigation, wireframes, interaction, responsive | tokens, metadata |
| `30-seo-a11y.md` (W3) | metadata, structured data, crawling, redirects, performance budget, WCAG acceptance | visuals, layout |
| `99-design-spec.md` (this file) | **conflict rulings, component placement, build order, acceptance gates** | any concrete value above |

**Priority on conflict**: §1 ruling table of this file > everything else.
**Single source of values**: `--aq-*` (W1 §1.7). Any other color value appearing in any document is legacy.

---

## 1. Ruling master table (the only ledger)

### 1.1 Visual and accessibility

| ID | Ruling | Notes |
|---|---|---|
| R1→§11 | Adopt W1's `--aq-*` system as the only token source | R1's early self-authored `--ink-*` are **all void**. Two naming schemes in one project is a bug |
| §11.2-1 | `#2f7de0` reinstated as `--aq-accent-link-lg`, **large text only** | Recomputed L0 3.36 / L1 3.85 / L2 3.18 / white 4.09, all pass 3:1. Hard gate: ≥24px or (≥18.66px and bold). 20px bold allowed, 18px bold not allowed |
| §11.2-2 | Control borders `#767e89`, decorative rules `#c4c9d1` | W1 still has 3.19 of margin on L2; R1's `#878d95` was measured on L1 only. Window outer frame separately uses `#a9afb8`(2.08) so the 1.57 frame does not vanish |
| §11.2-3 | Focus ring `#2b7fd4` + 2px + halo + **dark separation ring** | Floor is 2px, 1px forbidden; the 5px dark ring on L2 / dark branches is required |
| R7/§11.3 | Zero webfonts; font stack `Lucida Grande, Lucida Sans Unicode, Tahoma, Segoe UI` | Tahoma exists on Windows, closer than falling back to DejaVu. **Layout must not depend on font metrics**: zero `line-height: normal`, controls need absolute px line-height + `min-height`, no buttons that hug their text width |
| §11.3-OPEN2 | Dark mode keeps the steel-blue accent, chroma reduced by roughly half, re-measure ≥4.5:1 | "Graphite" = not like modern dark, not zero hue |
| §11.3-OPEN3 | traffic lights = **inactive window**: all three grey, `aria-hidden`, no cursor change | Single exception: the yellow light of a real `<details>` collapsible window may go active and be keyboard reachable. No light may look clickable without being clickable |

### 1.2 Structure, content, technology

| ID | Ruling | Notes |
|---|---|---|
| R2+ | Site-wide directories + trailing slash, **but legal pages keep their original slug** | See §1.3 correction A. `/privacy/`, `/terms/` are not changed to `/privacy/` |
| R3 | Product detail pages 0–9, decided by the **content gate** | ≥250 words (≥500 Chinese characters for a purely Chinese page) + the three questions (what / who / how). **A screenshot is not a gate**: missing is recorded as `OPEN` and does not block launch. Below the word count → graveyard or index entry only (definition in §7.1) |
| R4 | Accept a build step: data source → HTML generated at build time | Runtime fetch rejected. Mandatory extras: content hashing + `immutable` long cache, CI `git diff --exit-code` |
| R5 | Search purely client-side, **produces no URL, emits no SearchAction** | No `action`/`method`, Enter calls `preventDefault`, no submit button |
| R6 | Dock must be real `<nav>` + real `<a>`; **decorative Dock forbidden** | — |

### 1.3 Correction to R2 (W2's OPEN-2) — and its own reversal

Two rulings happened here, in opposite directions. The current one is the second.

**First ruling (withdrawn):** keep the long slugs. The reasoning was that the live
canonicals were `https://coryso.com/privacy` and `.../terms`, so rewriting an
already-indexed URL for a shorter slug had no upside.

**Why it was wrong:** the premise was that we were leaving those URLs alone. We
were not. The rebuild already moved both pages to a trailing-slash form, which is
a redirect in its own right. "Don't change an indexed URL" cannot justify half a
change, and the two pages carry essentially no organic value to protect.

**Ruling, as built:** `/privacy/` and `/terms/`.

- The pair is symmetric in length and in shape. `privacy` + `terms` reads as one
  decision; one short slug beside a long two-word one reads as two unrelated
  decisions.
- Both are the conventional shapes for these two pages.
- Cost is two 301s from the old public paths, which `public/_redirects` carries,
  together with the pre-slash forms. These pages have no ranking to lose.

W2's document and its migration table were updated to match. Anything still
describing `/privacy` or `/terms` as a live URL is stale.

### 1.4 W2's six conflicts (C1–C6)

| Item | Ruling | Rationale |
|---|---|---|
| **C1** Legal pages use one window instead of one window per section | **Accept W2** | A legal document is one object. 19 title bars would make readers think there are 19 independent things. **Charter argument 2's scope is corrected to: a window wraps a "topic block"; a long document gets one window overall** |
| **C2** JS shrinks to only search filtering | **Accept**, and define the boundary of "no animation" | "No animation" means no JS-driven animation and no scroll animation. CSS hover/press micro-interactions **stay**, and must have a `prefers-reduced-motion` static branch |
| **C4** Primary nav items disagree with W1 | **Accept W2** | W1's `Home` tab duplicates the wordmark pointing at `/`, wasting a slot; splitting `/about/`+`/contact/` into two pages makes each of them thin. Merging into `/studio/` is the only way to reach the same non-thin standard as R3 |
| **C5** Dock not pinned to the bottom, points in-site, `aria-label` renamed | **Accept W2** | ① the 9 detail pages need internal-link sources, and a row of external links would leave detail pages reachable only from the home page and the index; ② pinning to the bottom permanently eats 76px on mobile; ③ two landmarks both named "Products" makes screen-reader lists ambiguous |
| **C6** W1's search box has `action="/search/"` | **Accept W2** | Violates R5. Keep W1's visual spec (26 high, L2 well bottom), only strip the form behavior |
| **C3** Dock appears on detail pages only | **Accept, and settled** | See §1.5 |

### 1.5 Dock settled (W2's OPEN-1)

**No Dock on the home page. The Dock appears only in the footer of `/products/<slug>/` pages.**

Rationale (this is a trade-off, not a preference):
1. The home page already carries "9 things are running" via the product matrix. Adding a Dock = **telling the same list twice**, violating this project's "no duplicated information" principle.
2. If the Dock replaced the matrix, the 9 product names would vanish from the first screen — that is the site's only business asset and SEO asset, and it cannot be sacrificed for a control's brand feel.
3. The Dock is the most "fake desktop" element on the site. Argument 1 explicitly rules out a fake desktop, and the home page is the worst place for it.
4. **The home page's first Aqua impression is carried by materials**: window frame + title bar + gel buttons + pinstripe, already complete in segment ②. No Dock is missing.

### 1.6 Product quality gate generalized downward (W2's OPEN-3)

Whether `/studio/` exists uses the same gate as R3:

- **≥300 words of real content** → its own page (About + How we build + Contact)
- **<300 words** → no page: "How we build" folds back into the home page, Contact becomes a footer anchor

**Parallel conclusion: the content gate is this project's general policy, not a product-page special case.** Any page that misses the word/asset threshold does not get built, rather than built first and filled later.

### 1.7 Quantity-sensitive layout (W2's OPEN-5)

Product count `N ∈ [0,9]` is decided by build-time data; **the layout must not hardcode it**:

| N | Matrix columns | Dock | Notes |
|---|---|---|---|
| ≥7 | 3 columns | holds | current N=9 |
| 4–6 | 2 columns | holds | |
| 1–3 | 1–2 columns | **degrades to a "Related tools" link group** | fewer than 4 icons means the Dock does not hold |
| 0 | that section is not rendered | not rendered | home page segment ③ disappears entirely, narrative degrades to 7 segments |

Footer column 1's height and the breadcrumb depth must likewise be data-driven.

### 1.8 The only thing still pending the author (W2's OPEN-4)

Home page first-screen protagonist. **Default: W2's version**: segment ② Identity window (Aqua's debut) → segment ③ product matrix.

If the author answers "the purpose is the studio taking commissions / endorsement", then segments ②③ swap, the email CTA moves up to the first screen, and the §5.1 wireframe is redrawn. **This is the only place where an answer would overturn delivered design**; every other answer only affects content filling.

---

## 2. Component placement matrix

W1 defined 17 components (§5.1–§5.17). **Which to build, and where**, is decided by this table — not by building all of W1's list.

| Component | `/` | `/products/` | `/products/<slug>/` | `/graveyard/` | `/studio/` | Legal | `/404` |
|---|---|---|---|---|---|---|---|
| 5.1 Window container | ● every section | ● | ● | ● | ● | ● single (C1) | ● |
| 5.2 Title bar | ● | ● | ● | ● | ● | ● | ● |
| 5.3 Traffic lights | ○ inactive | ○ | ○ | ○ | ○ | — | ○ |
| 5.4 Global tab bar | ● | ● | ● | ● | ● | ● | ● |
| 5.5 Gel button | ● primary | — | ● | — | ● | — | ● back |
| 5.6 Input/search | — | ● R5 filtering | — | — | — | — | — |
| 5.7 Dropdown menu | — | — | — | — | — | — | — |
| 5.8 Breadcrumb | — | ● | ● | ● | ● | ● | — |
| 5.9 Sidebar section list | — | ● categories | ● Related | — | — | — | — |
| 5.10 Table/list | — | — | ● three-question table | ● | — | — | — |
| 5.11 Badge | ● status ribbon | ● category | ● platform/license | ● year | — | — | — |
| 5.12 Progress bar | — | — | — | — | — | — | — |
| 5.13 Switch | — | — | — | — | — | — | — |
| 5.14 Dock | **✗** §1.5 | ✗ | ● page footer | ✗ | ✗ | ✗ | ✗ |
| 5.15 Tooltip | — | — | ● | — | — | — | — |
| 5.16 Link/body | ● | ● | ● | ● | ● | ● | ● |
| 5.17 Product card | ● protagonist | ● | — | — | — | — | — |

**Legend**: ● used / ○ inactive decoration state only / — not used

### 2.1 Three components have no home — out of Phase 2 build scope

| Component | Disposition |
|---|---|
| **5.12 Progress bar** | The site has no real progress to express anywhere. Per argument 3 (fake controls forbidden), **not built**. Spec retained as "reserved"; enable when a real progress need appears (e.g. a build-log demo) |
| **5.13 Switch** | No corresponding real state. **Not built** |
| **5.7 Dropdown menu** | The current IA has no filtering/variant need. **reserved**; enable if `/products/` later needs filtering by platform/category |

> This is the net account at integration: of the 17 components, **14 are actually built** (5.1–5.6, 5.8–5.11, 5.14–5.17),
> 5.7 keeps its spec but is not implemented (the current IA has no filtering/variant need), 5.12 and 5.13 are killed.
> 14 + 1 + 2 = 17, the books balance. 3 fewer builds = 3 fewer pieces of long-term maintenance debt.

---

## 3. Build order

Each phase has an exit condition. **No phase starts before the previous exit condition passes.**

### P2A · Content baseline and assets (blocking, needs the author)
- Confirm product by product: status (active / discontinued), ≥250 words of body copy, real screenshot, the three answers
- Confirm whether `/studio/` content reaches ≥300 words
- Exit: one `content-status.md`, each product marked `ready | graveyard | index-only`
- **This is the only phase that cannot pass without the author.**

### P2B · Skeleton and materials (independent of product data)
- Land all `--aq-*` tokens (including the Graphite branch)
- 5.1 / 5.2 / 5.3 / 5.4 / 5.5 / 5.16: window, title bar, inactive lights, tab bar, gel button, body text
- Font stack + absolute line-height regime + zero tolerance for `line-height: normal`
- Exit: a `/styleguide` page where **the 14 must-build components** are visible in every state; the contrast script runs over every pair, 0 failures

### P2C · Home page + product index
- 5.17 product card, §1.7 count adaptation, 5.6 client-side filtering (`aria-live`)
- Exit: with JS off, 9 product names + 9 links + the email are all visible (W3 A-06)

### P2D · Product detail template + Dock
- 5.8 / 5.9 / 5.10 / 5.11 / 5.14 / 5.15
- Dock fully keyboard operable, `aria-label` distinguished from the tab bar
- Exit: detail pages 0–N all rendered data-driven; the Dock degrades correctly when N<4

### P2E · Graveyard / Studio / Legal / 404
- Exit: legal pages use a single window (C1), the graveyard turns from an orphan island into a hub, 404 truly returns 404

### P2F · SEO finish + scoring
- JSON-LD `@graph`, build-time sitemap generation, `_redirects`, `_headers`
- Exit: every checklist item in W3 §9 ticked

---

## 4. Acceptance gates (three tickets merged, machine-checkable only)

| Gate | Criterion | Source |
|---|---|---|
| G1 Crawl | the HTML from `curl /` contains all 9 product names and links; `robots.txt` has no `Disallow: /assets/` | W3 A-01/A-03/A-06 |
| G2 Single source | product name/description identical word for word in HTML, JSON-LD and meta description; `numberOfItems` = entry count | W3 B-02/B-08/F-01 |
| G3 Contrast | every text/background pair ≥4.5 (large text ≥3); focus ring ≥3 and 2px; dark branch re-measured | W3 E-02/E-03, §11.2 |
| G4 No fake controls | every element with `cursor:pointer` is really clickable; traffic lights have no hover change | Argument 3, §11.3-OPEN3 |
| G5 Structure | 1 `<h1>` per page, `<main>` + skip link present, each `<nav>` has a unique `aria-label` | W3 B01–B03 |
| G6 Size | CSS ≤16KB gzip, JS ≤8KB, 0 font requests, 0 third-party | W3 D-01..D-04 |
| G7 Motion | zero scroll animation, zero JS animation, `prefers-reduced-motion` fully covered, `transition: all` appears 0 times | W3 D-09/D-12/D-13, C2 |
| G8 Font resilience | layout does not break with `Lucida Grande` disabled; zero `line-height: normal` | §11.3-OPEN1 |
| G9 Layout resilience | change N from 9 to 2 and rebuild: no overflow, no holes, Dock degrades correctly | §1.7 |
| G10 a11y backstop | axe-core: 0 critical/serious across 5 templates | W3 E-01 |

---

## 5. Risk register (still open at the end of Phase 1)

| Risk | Trigger | Mitigation |
|---|---|---|
| The content gate leaves only 2–3 product pages | insufficient author material | A degradation path is already designed (§1.7); prefer 3 good pages over 9 thin ones |
| `/studio/` becomes a thin page | author content <300 words | Decided in §1.6: no page, fold back into the home page |
| Home page protagonist mismatches author intent | different answer to §1.8 | Only segments ②③ reorder, nothing else is affected |
| `docs/` published by Cloudflare Pages | that is the current state | **P2F must handle it**: `src/ → dist/`, or `X-Robots-Tag: noindex` for `/docs/*` |
| Aqua materials drop frames on low-end machines | stacked multi-layer box-shadows | W3 §7.4 already caps it: `backdrop-filter` ≤1 per viewport, `will-change` = 0 at rest |
| Retro reads as outdated | visual acceptance | Modern interaction backstop: full keyboard operability, clear focus, 16px body, zero scroll hijacking |

---

## 6. Delivery status

| | Status |
|---|---|
| W1 visual language | ✅ 2355 lines |
| W2 information architecture | ✅ 1397 lines, 15 wireframes |
| W3 SEO/a11y | ✅ 1351 lines |
| W4 integration | ✅ this file |
| W5 stack | ✅ 516 lines, adopted (§7) |
| W6 copy | 🔄 in progress |
| **Phase 1 completion** | **design layer is buildable; the P2A content baseline awaits the author** |

---

## 7. Stack decision — final: Astro 7

**Conclusion: Astro 7, `output: 'static'`, zero client directives, one global stylesheet, Zod-validated data at build time.**

W5 originally recommended Eleventy. That recommendation is void — see `40-stack.md`, whose top banner overrides its own conclusion and explains the reasoning. The short version:

- W5 grouped Astro with "component frameworks" and disqualified the group using a Next.js measurement (≈456 KB of JS for a blank static export). That number does not apply to Astro with `output: 'static'` and zero islands: the output is plain HTML with **0 bytes of runtime JS**. G6 was never actually measured against Astro.
- On the gates that differ, Astro wins because it ships what W5 had planned to hand-write: a Zod content schema (which IS the G2 drift guard and the R3 content gate, enforced as a build failure), an image pipeline for the 4000×4000 and ICO-renamed assets, and sitemap generation.
- Eleventy's real advantage — fewer moving parts — is real. It is handled by keeping the build off the critical path rather than by choosing a different tool.

### 7.1 Rulings that came with the stack

| Question | Ruling | Rationale |
|---|---|---|
| CJK word-count definition | English **≥250 words**; a page authored in Chinese needs **≥500 characters** | A Chinese character carries roughly 1.6–2× the information of an English word. Both are a **floor, not a target** |
| Emoji as icons | **Forbidden. Deterministic monogram tiles instead** | Emoji glyphs are drawn by the OS font (Apple / Segoe / Noto differ), which breaks the cross-platform consistency the rest of the design holds. A monogram is deterministic, needs no author work, and is legitimate Aqua vocabulary (iChat buddy icons). Implemented in `src/components/ProductIcon.astro` |
| Whether to commit `dist/` | **No.** Build on Cloudflare Pages, output directory `dist` | Two corrections to the earlier ruling. (1) The "it solves `docs/` being public" argument was wrong: setting the Pages output directory to `dist` solves that on its own. (2) Committing build output introduces a *new* failure mode — artifacts drifting from source — which is the exact class of bug this rebuild exists to eliminate. `dist/` is gitignored |

### 7.2 Execution changes that follow

- `_redirects` and `_headers` live in `public/` and are copied into `dist/` verbatim.
- Asset rules (answering "some products simply have no assets"):
  1. Real icon available → use it (SVG preferred; PNG must be real PNG — `scripts/icons.mjs` fails the build on an ICO wearing a `.png` extension)
  2. No icon → **monogram tile** (first letter + a deterministic hue hashed from the product name)
  3. **Emoji as an icon is forbidden**
  4. Screenshots appear only on product detail pages and do not gate the index pages

---

## 8. Revision: the product-page gate (R3), changed during implementation

R3 originally required **≥250 words plus a real screenshot** before a product page could ship. Applying it to the real copy made the rule self-defeating: W6 could only support roughly 90 words per product, so **zero product pages would have shipped**, collapsing the site to 7 URLs.

**Revised ruling:** a product page ships when it has three substantive, non-shared facts, its own summary, and correct structured data. The 250-word target becomes a content task, not a launch gate. A missing screenshot is recorded as `OPEN`.

Why this is not a capitulation to schedule pressure: for the queries these pages can actually win — brand terms like "BlueNoise" or "AttriKit" — a short, complete entity page outperforms a padded one. Google's thin-content guidance targets pages with no added value, not short pages. `src/lib/catalog.ts` enforces the enforceable part: unique summary, unique name, ≥3 features, and a hard failure when two products share feature text (that is boilerplate, not a fact).

**Site shape is therefore 16 URLs**, not 7.

---

## 8. Next step

**The P2A content baseline** is still the only blocking item; its input is the author's answers to the three questions in charter §9.
The stack is settled, so P2B can start.
