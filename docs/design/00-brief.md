# Coryso Studio — Aqua Redesign · Project Charter (Phase 1: UI/UX)

> Status: in progress · Owner: lead agent · This file is the single source of truth.
> Every participant reads this file first, then the contract inside their own ticket.

---

## 1. Goals

Rebuild `coryso.com` (currently a minimal black-and-white single page) as a static site with an **Apple Aqua retro theme**, and push SEO to the ceiling of comparable independent studio sites.

The deliverable is "an implementable UI/UX design", not a high-fidelity visual comp, and not final code.

**Success criteria**
1. A first-time visitor knows within 5 seconds "who this is, what they sell, what the next action is".
2. Aqua is an **interface grammar**, not a sticker: window frames, title bars, gel buttons, pinstripes, the Dock all carry real information hierarchy or interaction function.
3. The whole site is fully comprehensible to a crawler with no JS; core content does not depend on JS rendering.
4. The spec can be reproduced by anyone in plain CSS, with exact numeric values for every token.
5. It holds at all four widths: 1440 / 1024 / 768 / 390.

## 2. Non-goals (explicitly out of scope this phase)

- No tech stack selection. The design must be **stack-agnostic**: it describes semantic structure + visual rules + behavior only; any static generator can implement it.
- No high-fidelity mockups / pixel comps / brand illustration / final copy.
- No concrete choices for backend, CMS, comments, or analytics.
- No copying the reference sites' code, copy, icons, or signature effects.

## 3. Hard constraints

| Constraint | Meaning |
|---|---|
| Static-first | Content lives in HTML. JS only enhances (Dock interaction, search filtering, progressive animation); with JS disabled the site stays fully usable |
| Excellent SEO | Semantic outline, per-page title/description/canonical, structured data, sitemap, crawlable internal links |
| Zero webfont cost | Lucida Grande / Geneva / Helvetica Neue are all system fonts — prefer them; introducing a webfont requires stating file size and a FOUT plan |
| Contrast | Body text ≥ 4.5:1, large text ≥ 3:1. Glass effects **must not** be paid for with readability |
| Motion | Respect `prefers-reduced-motion`; no scroll hijacking, no parallax |
| Chinese/English | Site primary language is en, but the design must accommodate Chinese characters (the author is a Chinese user; some product copy may be bilingual) |

## 4. Reference sites (evidence, not copying targets)

### A. https://aqua.duca.dev/ — "Aqua Store"
A replica of the 2007 Apple Store that packages Aqua components as a shadcn registry.
Key facts measured (real DOM captured):

- `:root` tokens: `--aqua-accent:#2f7de0` `--background:#eef0f3` `--foreground:#33383f` `--card:#f7f8fa` `--border:#aeb3bc` `--muted-foreground:#7a8089` `--accent:#d5e6fb` `--accent-foreground:#1c5fb8` `--destructive:#e03a2f` `--ring:#6cb0f7`; `--radius: .625rem` (but panels actually use 4px)
- Font stack: `"Lucida Grande", "Lucida Sans Unicode", "Helvetica Neue", Verdana, sans-serif`
- Typography: h1 24px/24px, weight 700, letter-spacing **-0.6px**
- Structure: top 5-segment tab bar (the selected segment is a black glass gradient) + ⌘K search box on the right → breadcrumb bar → left column (navy gradient title + section list) / middle column (product cells in a 3+4 grid) / right column ("New to the Store", "Top Sellers")
- Component vocabulary: skeuomorphic iPod, red-yellow-green traffic lights window, three-icon Dock, iChat bubbles, gel pill buttons ("Buy Now" blue glass / "Learn more" grey glass, with a › disc on the right), Aqua switch, slider, candy-stripe progress bar, NEW/SALE badges
- Border language: 1px `#c4c9d1`, 4px radius, card interior is a very faint vertical gradient + inset highlight
- Link color `#2f7de0`, no underline

### B. https://os.ryo.lu/docs/overview — ryOS Docs
Docs site for a browser-hosted Mac OS X / System 7 emulator.
Measured: font `Geneva, system-ui, sans-serif`; pure white ground, pure black text; links `#00f` underlined; the current sidebar item is a **solid black block with white text**; table headers `#f0f0f0`; h1 only 18px/700; the whole page is divided by 1px `#ccc` rules, no card shadows, no gradients.

**Conclusion from both**: the shell (navigation, windows, controls) takes A's glass; body reading areas take B's restraint (no gradients, hard rules, readable type sizes). That is this project's visual layering principle.

## 5. Design arguments (Lead's judgement, for challenge)

1. **Don't build a "fake desktop".** Desktop simulators are a saturated category and they wreck SEO and conversion. This site is "a 2007 Apple-style web page", not "a Mac inside a browser".
2. **Window frames are section containers.** Every content block is wrapped in an Aqua window: title bar (with traffic lights) + content area. The title bar carries the visual role of an h2; semantically it is still an `<h2>`.
3. **Controls are all real.** The tab bar is real navigation, the search box is real filtering, the Dock is product switching / a shortcut entry point, and a progress bar appears only when it expresses actual progress. **Purely decorative fake controls are not allowed**.
4. **Type-size compromise.** 2007's 13px body text is an accessibility incident on today's 27" screens. Rule: chrome/controls 13px, body 16px.
5. **Dark mode = Graphite, not modern dark.** The Aqua era had no dark theme; the closest thing is the Graphite appearance (desaturation + dark pinstripes). That gives dark mode without betraying the era.
6. **One page, one protagonist.** The home page's protagonist is the product matrix; the graveyard's is the tombstone; no "everything" long home page.

## 6. Work groups and tickets

| ID | Ticket | Owner | Output file |
|---|---|---|---|
| W1 | Aqua visual language and component spec | sub-agent A | `docs/design/10-visual-language.md` |
| W2 | Information architecture + low-fidelity wireframes + interaction model | sub-agent B | `docs/design/20-ia-wireframes.md` |
| W3 | SEO / performance / accessibility architecture | sub-agent C | `docs/design/30-seo-a11y.md` |
| W4 | Design integration and decisions | Lead | `docs/design/99-design-spec.md` |

**Ticket contract**
- Write only your own file; don't modify anyone else's file, and don't modify `index.html` / `assets/`.
- Every conclusion must be actionable: give numbers, CSS snippets, semantic structure — not adjectives.
- ASCII wireframes drawn in monospace characters, max 80 columns wide.
- If you find a conflict with this charter, **do not edit the charter yourself**; add a `## Conflicts with the charter` section at the end of your file explaining it.
- Mark anything uncertain explicitly as `OPEN:`; do not guess.

## 7. Decision log

| Date | Decision | Rationale |
|---|---|---|
| Phase 1 | No fake desktop; build a 2007 Apple-style web page | Saturated category + SEO/conversion cost |
| Phase 1 | chrome 13px / body 16px | Compromise between period feel and accessibility |
| Phase 1 | Dark mode = Graphite | Faithful to the era, avoids modern-dark dissonance |
| Phase 1 | Stack deferred to Phase 2 | Fix requirements and structure first, tools second |
| Phase 1 | Design docs live in `docs/design/`, **but Phase 2 must switch to a build output directory** | Cloudflare Pages publishes the repo root directly, so `docs/` is publicly reachable today |
| Phase 1 | **R1** Link blue in two tiers: `#1467c8` for body / `#2f7de0` for large text only | Accessibility wins without sacrificing the letterform color; measured 5.20 vs 3.85 |
| Phase 1 | **R2** Directories + trailing slash site-wide | Follows Cloudflare Pages' default 308 behavior |
| Phase 1 | **R3** Product pages 0–9, decided by a content gate, no padding the count | A thin page hurts SEO more than no page |
| Phase 1 | **R4** Accept a build step, reject runtime fetch | Three of the current site's five defects are direct consequences of having no build |
| Phase 1 | **R5** Search is purely client-side and produces no URL | Avoids thin result pages and duplicate content |
| Phase 1 | **R6** Decorative Dock forbidden | Fake controls are this project's explicitly banned failure mode |
| Phase 1 | **R7** Zero webfonts; the era is carried by materials | Lucida Grande exists only on macOS |

## 8. Risk register

| Risk | Impact | Mitigation |
|---|---|---|
| `docs/` is published by Cloudflare Pages along with the repo | Design docs and internal trade-offs become externally visible | In Phase 2 build `src/` → `dist/`, or add `X-Robots-Tag: noindex` for `/docs/*` in `_headers` and block it in robots.txt |
| Current copy is generic corporate self-description ("Elegant solutions win" and the like) | Directly conflicts with the "excellent SEO" goal; there is no specific information anyone could search for | Phase 2 needs real product information (screenshots, features, release dates, price/license). **Requires the author** |
| Available material for the 9 products is unknown | Without real screenshots, product detail pages degrade into walls of text, and Aqua's skeuomorphic vocabulary has nowhere to live | The author must confirm each product's asset situation (see pending items below) |
| Aqua glass conflicts with WCAG | White text on glass buttons + highlights very easily lands below 4.5:1 | W1 must give measured contrast ratios, W3 must give acceptance clauses; material yields to readability |
| Retro reads as outdated / untrustworthy | Visitors may misjudge the site as a stale one | Homage, not imitation: zero webfont dependency, modern type sizes, modern interaction (keyboard reachable, clear focus ring) |

## 9. Pending author confirmation (blocks Phase 2, does not block Phase 1 design)

1. **Copy authority**: are we allowed to rewrite the whole site's copy? Including dropping slogans like "Code with care, build with delight." in favor of concrete product facts.
2. **Product assets**: do the 9 products each have a usable screenshot / icon / one honest one-line selling point? Which are unmaintained (and should go to the graveyard)?
3. **Site purpose ranking**: does this site primarily want (a) product acquisition, (b) the studio taking commissions / endorsement, or (c) a front door for the author's personal brand? The home page narrative is completely different for each.

---

## 10. Lead rulings (Phase 1 constraints, take precedence over any ticket)

> The rulings below rest on W3's measured audit + Lead recomputation. **W1/W2 output must obey this table**; where they conflict, this table wins.

### R1 · Contrast vs fidelity to the reference site → accessibility wins, but in two tiers, not one blanket switch

`#2f7de0` on `#f7f8fa` is 3.85:1. It **passes for large text** (WCAG large-text threshold 3:1) and fails only at body size. So the blunt "swap the whole site to dark blue" approach is rejected in favor of two blue tiers:

> **The concrete color values in this ruling have been superseded by W1's derivation — see the §11 reconciliation.** What this section retains is only the **principle**:

1. Accessibility beats literal fidelity to the reference site, but no blanket color swap.
2. Blue in tiers: bright blue is allowed only at **large text sizes**; body size must use a darker tier.
3. Glass highlights must not enter text-bearing areas — quantified by W1 (gloss peak locked at 0.45, labels land on the dark end of the gradient).
4. Decorative borders are exempt from 1.4.11; **borders on controls that carry information are not exempt**.

W1 derived its values independently without knowledge of this ruling and **converged with it in three places** (secondary text `#5f666f`≈`#5f666e`, danger color `#b3261e` identical, gloss-out-of-text-zone methodology identical), so W1's numeric system is adopted.

---

## 11. Reconciliation: W1's token system is the only authority

W1 measured pairwise across 4 surfaces (L0 `#e6e9ee` / L1 `#f7f8fa` / L2 `#dfe3e9` / white), which is more complete than the single-surface judgement in §10 R1. **Ruling: the `--aq-*` system in `docs/design/10-visual-language.md` §1.1–§1.7 is the site's only token source.**

### 11.1 Unified naming (fixing one latent bug)

The names `--ink-link` / `--ink-muted` / `--ring` etc. from §10 R1 are **all void** and fold into `--aq-*`. Two token naming schemes in one project is a bug, not a style. R1's intent is carried by W1's `--aq-accent-link` / `--aq-text-tertiary` / `--aq-focus-ring`.

### 11.2 Three Lead corrections

**Correction 1 · `#2f7de0` reinstated as "link color for large text only"**

W1 demoted `--aq-accent` to a pure "hue source that never carries text". Rejected; a new token is added alongside:

```css
/* Legal only when computed font-size ≥ 24px, or (≥18.66px and weight ≥ 700) */
--aq-accent-link-lg: #2f7de0;
```

Lead recomputation (large-text threshold 3:1): L0 **3.36** / L1 **3.85** / L2 **3.18** / white **4.09** — all four surfaces pass, the tightest being L2 at 3.18.
Rationale: the most prominent Aqua signature on the reference site is the bright blue of the product names; replacing it everywhere with `#175fb8` would strip the page of its identity.
**Hard gate**: the implementation must actually land at ≥18.66px bold or ≥24px. 20px bold is allowed; 18px bold is **not** (0.66px short and it drops a tier); 16px bold is not allowed. Any ambiguous case falls back to `--aq-accent-link`.

**Correction 2 · W1's border and control values win**

`--border-strong:#878d95` from §10 R1 (3.15 on L1) is **void**; W1's `--aq-border-control:#767e89` wins (L1 **3.86** / L0 3.37 / L2 **3.19** / white 4.10) — because W1's value still holds 3.19 of margin on L2, the darkest surface, while R1's value was measured on L1 only.
Decorative rules use W1's `#c4c9d1`; but **window outer frames must use `--aq-border-strong:#a9afb8` (2.08)**, because a 1.57:1 frame almost disappears in branches without a strong shadow.

**Correction 3 · focus ring accepts `#2b7fd4`, with stronger redundancy**

W1's `#2b7fd4` is only 3.88 on L1 and 3.20 on L2 — both pass 3:1 but with little margin. Ruling: **keep the value** (closer to Aqua's pale blue halo), but mandate:
```css
:focus-visible {
  outline: 2px solid var(--aq-focus-ring);   /* floor is 2px, 1px is not allowed */
  outline-offset: 1px;
  box-shadow: 0 0 0 4px var(--aq-focus-halo),
              0 0 0 5px rgba(0,0,0,.28);      /* separation ring on dark backgrounds */
}
```
On L2 and in dark branches, the dark separation ring at 5px is required, not optional.

### 11.3 Rulings on W1's three OPENs

**OPEN-1 · Cross-platform font drift → accept the drift, forbid layout dependence on font metrics**
R7 stands (zero webfonts). The 1–2px drift W1 measured is acceptable, on these conditions:
- Font stack fixed to `"Lucida Grande", "Lucida Sans Unicode", Tahoma, "Segoe UI", sans-serif`. **Tahoma exists on Windows**, reads closer to Lucida than falling back to DejaVu, and is narrower than Arial.
- **Every chrome control must declare an explicit `line-height` (absolute px) and `min-height`**; height must not derive from glyph metrics.
- No button whose `width` hugs its text; button width comes only from `padding` + content, or an explicit fixed width.
- CI assertion: `grep -c 'line-height: normal'` = 0.

**OPEN-2 · Dark mode keeps the steel-blue CTA → approved, with a saturation cap**
§5.5's "Graphite" means **don't look like modern dark mode**, not "zero hue". Pure greyscale would put the primary button at the same lightness as the well bottom and lose discoverability — W1's judgement holds.
Ruling: in dark mode keep the accent steel blue, but **reduce chroma to roughly half of the light-mode value**, and re-measure ≥4.5:1. `--aq-accent*` values from the light branch **must not** be reused directly in the dark branch.

**OPEN-3 · Do traffic lights count as fake controls → resolve it with "inactive window", both ways at once**
R6 forbids decorative controls, but traffic lights carry a strong affordance (everyone knows red = close), and rendering them unclickable is a lie.
Ruling: **content windows are semantically "inactive windows"**, and an inactive Aqua window already renders all three lights grey and flat — that is both the era-correct answer and the zero-lie one:
- Default: all three lights are **inactive grey** (something in the `#b8bcc2` range, no highlight, no shadow), `aria-hidden="true"`, cursor unchanged, no hover change.
- **Single exception**: if that window really collapses via `<details>`/`<summary>`, the yellow light goes active and becomes part of that `<summary>`'s visual, keyboard reachable. Red and green stay grey.
- Forbidden: any red/green/yellow light that looks clickable but isn't.

### R2 · URL shape → uniform "directory + trailing slash" site-wide, no exceptions

`/` `/products/` `/products/<slug>/` `/graveyard/` `/privacy/` `/terms/`.
Rationale: Cloudflare Pages 308s directories to the trailing-slash version by default; following the default is cheaper than fighting it, and one rule instead of "directories get a slash, files don't" removes a class of cognitive load. Changing this decision means rewriting site-wide canonical + sitemap + internal links + JSON-LD `@id`.

### R3 · Product detail pages → build 9, but the **content gate is a hard gate**

Each product page goes live only if it satisfies all three: (1) ≥250 words of real body copy; (2) ≥1 real screenshot; (3) it states clearly "what it does / who it's for / how to get it".
Products that miss the gate: **no detail page — they go to the graveyard or exist only as an index entry**. Better none than thin — W3's judgement holds; a thin page hurts more than no page.
This turns OPEN-2 from "whether" into "whether it qualifies", and puts the burden of proof back on the author (see §9.2).

### R4 · Accept a build step (stack still unchosen)

Rejects "hand-written HTML + runtime fetch". Rationale: three of the current site's five defects (JSON-LD drift, faked sitemap lastmod, products invisible to crawlers) are **direct consequences of having no build**, and cannot be held by discipline.
Ruling: **the content source is data files, HTML is generated at build time, and the build output is the site**. Which generator is left to Phase 2.
Mandatory extras: content-hashed asset filenames + `immutable` long cache; CI asserts the output matches the source (`git diff --exit-code`).

### R5 · Site search → pure client-side filtering, produces no URL

No `SearchAction`, no `/search?q=`. The search box is `<input type="search">` + client-side filtering; result-count changes are announced via `aria-live="polite"`.
Rationale: search URLs on a static site are nothing but a pile of thin result pages that create duplicate content.

### R6 · Dock → either real, or absent. **Decorative Dock forbidden**

W3 recommends "a purely decorative Dock is safest" — **rejected**. Rationale: charter §5.3 already forbids purely decorative fake controls, and a non-clickable Dock is that failure mode itself.
Ruling: if a Dock exists it must be `<nav>` + real `<a>`, fully usable without JS; magnification is a pure CSS `:hover`/`:focus-visible` enhancement, static under `prefers-reduced-motion`. If that cost can't be carried, don't build a Dock at all.

### R7 · Typography → no webfonts, and don't hang the era on the typeface

Zero font requests, unchanged. `Lucida Grande` exists only on macOS; Windows/Linux fall back. Therefore: **the era is carried by materials (glass, pinstripe, window frames, gel), not by letterforms**. The page must still hold after the font stack degrades.

### Still open after these rulings (awaiting the author's answers to §9)

- R3's execution depends on "whether each of the 9 products has real assets" — **until that is answered, the product detail page count is suspended as a variable 0–9**.
- Site purpose (§9.3) decides the protagonist of the home page's first screen; W2's home page narrative may need reordering once the author answers.
