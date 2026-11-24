# W3 · SEO / Performance / Accessibility Architecture Spec

> Status: delivered · Owner: sub-agent C · Upstream: `docs/design/00-brief.md` (single source of requirements)
> This document defines **architecture and acceptance thresholds** only, not visuals. Visual rules live in `10-visual-language.md`;
> IA wireframes live in `20-ia-wireframes.md`. Conflicts resolve in favour of this document's **measurable values**; visuals resolve in favour of 10.
>
> Audit baseline: repo commit `b72e7ce` (2026-08-27), audit timestamp 2026-11-24.
> Every contrast value below is computed from the WCAG 2.x relative-luminance formula, never approximated.

---

## 0. Audit method and evidence reproduction

Every conclusion in this document is reproducible with the commands below. Implementers run the same set after changing code and get the new evidence.

```bash
cd /Users/lin/Developer/GitHub-rokcso/coryso-landing

# 0.1 Size
wc -c index.html assets/css/main.css assets/js/main.js assets/data/products.json
gzip -c assets/css/main.css | wc -c

# 0.2 Product count vs JSON-LD agreement
python3 -c "import json;print(len(json.load(open('assets/data/products.json'))['products']))"
# compare with the ItemList at index.html:140-217

# 0.3 Product content present in the first byte (no-JS view)
curl -s https://coryso.com/ | grep -c 'product-card'          # expect 9, measured 0

# 0.4 CSS/JS fetchable by crawlers
curl -s https://coryso.com/robots.txt | grep -E 'assets/(css|js)'

# 0.5 sitemap lastmod vs actual content change date
git log -1 --format=%ad --date=short -- index.html
git log -1 --format=%ad --date=short -- assets/data/products.json
git log -1 --format=%ad --date=short -- pages/graveyard.html

# 0.6 Real image dimensions and file size
python3 - <<'EOF'
import struct,os
for f in sorted(os.listdir('assets/img')):
    p='assets/img/'+f
    if f.endswith('.png'):
        d=open(p,'rb').read(33)
        w,h=struct.unpack('>II',d[16:24])
        print(f,w,'x',h, round(os.path.getsize(p)/1024,1),'KB')
EOF

# 0.7 Accessibility static scan (CI-runnable)
npx @axe-core/cli https://coryso.com/ --exit
```

---

## 1. Current-state audit

### 1.1 Defect register (severity descending)

| # | Defect | Evidence | Consequence | Severity |
|---|---|---|---|---|
| **S1** | robots.txt blocks CSS and JS, while 100% of product content is injected by JS → the homepage Googlebot receives has **zero product content** | `robots.txt:10` `Disallow: /assets/js/`; `robots.txt:11` `Disallow: /assets/css/`; `assets/js/main.js:24` `fetch("assets/data/products.json")`; `index.html:267` empty container `<div class="products-grid">` | Names, descriptions, and outbound links of 9 products are entirely invisible to search; Google reports "blocked by robots.txt" in URL Inspection and gives up rendering styles | **P0** |
| **S2** | Product data has two sources; JSON-LD has already drifted: 5 products missing, and the descriptions of the 4 present items **differ item by item** | `assets/data/products.json` has 9 entries; `index.html:143` ItemList has only 4 (Arclet Copier / Nookmark / Feishu Document Creator / Hugo Bear Neo). Missing: outlast.ing, BlueNoise, FoldLink, Shipstry, AttriKit. Of the 4 descriptions, **0 are identical** to the JSON strings (e.g. Nookmark: 139 vs 134 characters) | Structured data contradicts page copy and links; Google downweights or ignores the whole ItemList; every new product is missing by default | **P0** |
| **S3** | sitemap `lastmod` is hand-written and systematically wrong | `sitemap.xml:10` homepage `2025-12-01`, but `index.html` last changed 2026-03-11 (commit `a0e2af0`) and `products.json` changed 2026-08-27 (`b72e7ce`); `sitemap.xml:34` graveyard `2025-02-10`, actually `2026-02-10` (**year off by one**); `sitemap.xml:18` privacy page `2025-10-23`, file mtime 2025-12-01 | One bad entry makes Google ignore the field; persistent errors destroy trust in every lastmod in the sitemap and crawl frequency drops | **P0** |
| **S4** | Only 4 indexable URLs site-wide, and products have **no detail pages**. The internal-link graph is a star: homepage has 3 internal links + 9 external links | `index.html` links only `/graveyard`, `/privacy-policy`, `/terms-of-service`; every `link` in `assets/data/products.json` points off-site | No page carries brand queries such as "Nookmark / FoldLink / AttriKit"; all long-tail traffic returns to third-party store pages | **P0** |
| **S5** | No `<main>`, no `<nav>`, no skip link | `index.html:220-317` contains only `.container > header/section*/footer`; `grep -c '<main' index.html` = 0; `grep -c 'skip' …` = 0 | Keyboard users cannot skip navigation to reach content (WCAG 2.4.1 A failure); the screen-reader landmark list holds only banner + contentinfo | **P0** |
| S6 | Section headings are `<div class="section-title">`, not headings | `index.html:234,247,266,273,281,298`; `pages/privacy-policy.html:81,88,98,108,115,122,129`; `pages/terms-of-service.html:87,102,117,143,158,171,190,204,218,232,246,256` | The document outline collapses to three points (h1+h2+h3); AT users cannot jump by heading (WCAG 1.3.1 A, 2.4.6 AA) | **P1** |
| S7 | Link colour `#007bff` is 3.95:1 against body background, below 4.5:1 | `assets/css/main.css:5` `--link-color:#007bff`, `:154`; computed 3.95:1. Over the 8% blue announcement tint it drops further to **3.58:1** (`:124`). Button hover inverse `#fefefe` on `#007bff` is likewise 3.95:1 (`:272-277`) | WCAG 1.4.3 AA failure; links are even harder to recognise on the light glass background | **P1** |
| S8 | Zero `:focus` / `:focus-visible` rules; hover states are not mirrored on focus | `grep -c ':focus' assets/css/main.css` = 0; `:272` has only `.product-link a:hover` | Keyboard users never see the inverse state of the "Learn More" button (WCAG 2.4.7 AA); layered Aqua shadows will swallow the focus ring | **P1** |
| S9 | All 9 product cards use the link text "Learn More", across 9 different targets | `assets/js/main.js:63`; `index.html:229` "Check it out!", `:275` "Visit the graveyard →", `:293` "Read the blog ↗" | WCAG 2.4.4 A is borderline (card context is the only fallback); Shipstry is linked 3 times on one page with 3 anchor texts | **P1** |
| S10 | Email and copyright **exist only after JS**; the email also appears in cleartext inside JSON-LD, so the obfuscation is entirely void | `index.html:305` `<span id="email-contact"></span>`, `:315` `<p id="copyright"></p>`, `:320` script; `assets/js/main.js:4-8`; but `index.html:96` and `:112` carry cleartext `hi@coryso.com` | Contact details invisible without JS (violates Charter §1 criterion 3); the obfuscation yields nothing | **P1** |
| S11 | `/pages/*.html` and the clean URLs both return 200 — 4 sets of duplicate content; and on `/pages/graveyard.html` the CSS and the data **both 404** | `_redirects:5-7` uses `200` (a rewrite is not a redirect, so both URLs stay live); `pages/graveyard.html:82` `href="assets/css/main.css"` (no `../`, resolves to `/pages/assets/…` under `/pages/`) vs `pages/privacy-policy.html:70` `href="../assets/css/main.css"` | Duplicate-content dilution, plus one indexable URL that is bare HTML | **P1** |
| S12 | `og:image` declares 1200×630, the file is **2400×1200**, 157 KB; one image is shared site-wide, and the graveyard/legal `og:image:alt` quotes the homepage slogan | `index.html:23-29` (`width=1200` / `height=630`); measured `assets/og.png` = 2400×1200, 160 906 B; `pages/graveyard.html:26-29` alt = "Code with care, build with delight" | Declared size contradicts the real aspect ratio (2:1 vs 1.9:1); LinkedIn/X crop the edges; alt does not describe the page | **P1** |
| S13 | `skillix-icon.png` is actually an **ICO file** with a renamed extension; `urlxcode-icon.png` is 1024×1024 / **754 KB** displayed at 36 px; `attrikit-icon.png` is 4000×4000 = **64 MB** decoded | `xxd -l4 assets/img/skillix-icon.png` = `00000100` (ICO magic); `urlxcode-icon.png` 754.3 KB; `attrikit-icon.png` 4000×4000; display size `assets/css/main.css:219-220` 36×36 | Decode stalls and memory pressure on low-end devices; MIME type does not match content | **P1** |
| S14 | Favicons/assets all use relative paths, so every one breaks under `/pages/*` | `pages/graveyard.html:56-80` `href="favicon.ico"` etc.; `assets/js/graveyard.js:6` `fetch('assets/data/graveyard.json')` | One URL with two behaviours; unpredictable | **P2** |
| S15 | Footer navigation differs across three pages, and the order is inconsistent | `index.html:311-314` = Privacy + Terms; `pages/privacy-policy.html` footer = Home + Terms; `pages/terms-of-service.html` footer = Home + Privacy | Fails WCAG 2.2 **3.2.6 Consistent Help (A)** and 3.2.3 (AA) | **P2** |
| S16 | The brand name is spelled three ways on one site | `index.html:30` `og:site_name` = "Coryso Studio"; `pages/privacy-policy.html:25` = "Coryso LLC"; `pages/terms-of-service.html:25` = "Coryso LLC"; `pages/graveyard.html` has no such tag; `<title>` alternates between `Coryso Studio` / `Coryso LLC` | Entity disambiguation fails; knowledge-panel merging becomes unreliable | **P2** |
| S17 | No `404.html`, no `_headers` | `ls 404.html _headers` → neither exists | Soft 404s burn crawl budget; no cache policy (return visits refetch everything) | **P2** |
| S18 | Zero `prefers-reduced-motion`, plus `transition: all` | `assets/css/main.css:157,269` `transition: all 0.2s`; no `@media (prefers-reduced-motion)` anywhere | Violates Charter §3 "respect reduced-motion"; `transition:all` animates every property | **P2** |
| S19 | An `h3` follows the only `h2`, but the section itself has no heading; the `slogan` is used as `h2` | `index.html:222-227`: `h1` "Coryso Studio" (brand only, no value proposition) → `h2` slogan → `h3` "🚀 Shipstry" | Outline semantics are misassigned (a slogan is not a section heading); the emoji is read out as "rocket" | **P2** |
| S20 | Raw HTML injection, no escaping (graveyard does escape) | `assets/js/main.js:47,54-66` concatenates `product.name/description/link` directly; contrast `assets/js/graveyard.js:58-62`, which has `escapeHtml` | One malformed data field breaks the structure; the two code paths disagree | **P2** |
| S21 | `<img>` has no `width`/`height`, no `srcset`, no `decoding` | `assets/js/main.js:47` | Only the CSS 36×36 keeps it from shifting; drop the CSS during the rebuild and CLS appears immediately | **P2** |
| S22 | `assets/coryso.png` (20.6 KB) is referenced nowhere | `grep -rn "coryso.png"` → no results | Dead asset | **P3** |

### 1.2 Item-by-item answers to the 6 questions you named

**(a) Does robots.txt block CSS/JS — yes, and it is the most severe defect of all**

```
robots.txt:9   Disallow: /assets/data/
robots.txt:10  Disallow: /assets/js/
robots.txt:11  Disallow: /assets/css/
```

Threefold damage: CSS unfetchable → unstyled rendering; JS unfetchable → products never render; `/assets/data/` blocked → even a crawler that tries to read `products.json` directly is refused. The site's **only content source is locked out by its own rules**.

Separately, the 5 `Allow:` lines at `robots.txt:14-18` are **dead rules**: the icons actually live in `assets/img/`, not `/assets/*.png`, so the paths never intersect and deleting them changes nothing. Under RFC 9309 only the longest match applies; these lines are pure noise.

**(b) Does sitemap lastmod actually update — no, three classes of error**

| sitemap line | Declared | Actual | Drift |
|---|---|---|---|
| `sitemap.xml:10` homepage | 2025-12-01 | `index.html` 2026-03-11 / `products.json` 2026-08-27 | **9 months** behind |
| `sitemap.xml:34` graveyard | 2025-02-10 | `pages/graveyard.html` 2026-02-10 | **year off by one** |
| `sitemap.xml:18` privacy | 2025-10-23 | file mtime 2025-12-01 | 5 weeks behind |
| `sitemap.xml:26` terms | 2025-12-01 | same as above | consistent |

`sitemap.xml` was last modified in `8c8cd87` (2026-02-10), and only the graveyard `<loc>` changed. `git log -- sitemap.xml` proves that neither of the two subsequent content changes (`a0e2af0`, `b72e7ce`) touched it. **Conclusion: hand-maintained lastmod has already failed; it must be generated at build time.**

Side issue: Google explicitly ignores `changefreq` and `priority` (`sitemap.xml:11-12,19-20,27-28,35-36`); keeping them is noise.

**(c) JSON-LD product list vs products.json — 4 : 9, and 0/4 descriptions match**

```
products.json (9):  outlast.ing, BlueNoise, FoldLink, Shipstry, Arclet Copier,
                    Nookmark, Feishu Document Creator, Hugo Bear Neo, AttriKit
index.html:143-217: Arclet Copier, Nookmark, Feishu Document Creator, Hugo Bear Neo
missing (5):        outlast.ing, BlueNoise, FoldLink, Shipstry, AttriKit
descriptions match: 0 / 4
```

| Product | JSON-LD length | products.json length | Match |
|---|---|---|---|
| Arclet Copier | 107 | 97 | ✗ |
| Nookmark | 139 | 134 | ✗ |
| Feishu Document Creator | 94 | 104 | ✗ |
| Hugo Bear Neo | 162 | 105 | ✗ |

The two copy sets evolved independently, which proves there is **no single source of truth**.

Additional structural problems (`index.html:143-217`):

- `itemListElement` holds `SoftwareApplication` directly, carrying `position`. schema.org and Google define `itemListElement` as `ListItem` (or plain text). The current form is non-conformant, and the Rich Results Test warns about where `position` belongs.
- Item 4 at `index.html:202` is `SoftwareSourceCode` mixed into the same `ItemList`, with `applicationCategory` missing.
- The three `<script>` blocks (`:85/:120/:140`) each carry their own `@context` and **have no `@id`**, so to Google they are 3 unrelated node graphs and the Organization cannot be referenced by the WebPage.
- `logo` points at `favicon.svg` (`index.html:91`, `:133`) with no declared dimensions; Google requires the Organization logo to be crawlable and visually ≥112×112 px.

**(d) Product content exists only after a JS fetch — which means zero for crawlers**

`index.html:267` is `<div class="products-grid"><!-- Products will be dynamically loaded here --></div>`. In the first-byte response:

- 0 product names, 0 characters of product description, 0 outbound product links
- `curl -s https://coryso.com/ | grep -c 'product-card'` = **0**

Combined with the JS block in (a), even the second-stage render cannot happen. This is not "render delay", it is **permanent invisibility**. Same at `pages/graveyard.html:126-128`: all 5 gravestones (Oregex, Oh My Nav, Z-lib One, Skillix, URLxcode) are unindexable.

**(e) hreflang / canonical conflict — no hreflang; the canonicals are themselves correct but do not stop duplication**

- 0 `hreflang` in the whole document (`grep -rn hreflang` returns nothing). The site is single-language with `lang="en"`, so **omitting hreflang is correct today**. The risk is future: Charter §3 permits mixed Chinese/English copy, and the moment a page contains Chinese without `lang="zh-Hans"` and `hreflang`, it violates both 3.1.2 and language-targeting practice.
- All 4 canonicals are self-referencing absolute URLs (`index.html:53`, `pages/graveyard.html:53`, `pages/privacy-policy.html:41`, `pages/terms-of-service.html:47`) and syntactically correct.
- But `_redirects:5-7` uses `200` (an internal rewrite), not `301`. The result is that `/graveyard` and `/pages/graveyard.html` **both return 200**, so a canonical can only suggest and cannot be enforced by a 301. Google crawls `/pages/*.html` as separate URLs and consolidates by canonical afterwards — crawl budget burned for nothing, and with no internal links those URLs still get crawled (not in the sitemap, but historical external links are out of our control).
- Whether `/index.html` returns 200 needs live verification, see §9 check A-07.

**(f) Do og images match their pages — mismatched on three layers**

| Item | Declared | Actual |
|---|---|---|
| Dimensions | `index.html:24-25` `width=1200` `height=630` | file is 2400×1200 |
| Ratio | 1.90 : 1 | 2.00 : 1 |
| File size | — | 160 906 B (157 KB); a flat-colour design should compress well below <60 KB |
| Content | shared by all 4 pages | the graveyard `og:image:alt` (`pages/graveyard.html:26-29`) quotes the homepage slogan "Code with care, build with delight" |

Consequence: when `og:image:width/height` disagree with reality, some crawlers crop to the declared value; X/LinkedIn process at 1.91:1 and will cut roughly 5% off the top and bottom of a 2400×1200 image.

### 1.3 Current baseline (must not regress after the rebuild)

| Metric | Measured |
|---|---|
| index.html | 13 605 B raw / 3 177 B gzip |
| main.css | 6 104 B / 1 468 B gzip |
| main.js | 2 140 B / 878 B gzip |
| products.json | 2 714 B / 1 077 B gzip |
| Requests (homepage, no JS failure) | 1 HTML + 1 CSS + 7 favicon + 1 JS = 10 |
| Third-party requests | 0 ✅ |
| Webfont requests | 0 ✅ (`main.css:19-23` pure system stack) |
| LCP element | `<h1>` text, no image, no font blocking |

**This is the site's biggest asset: zero third-party, zero fonts, a 4.6 KB gzip critical path.** The single hard constraint on the Aqua rebuild is "do not make this number worse".

---

## 2. Rendering strategy: content must be in the first byte

### 2.1 Rules (an acceptance-testable dichotomy)

> **R1 — First-byte rule.** The HTML response for a URL, before `</body>` and with no JS executed, must already contain **all indexable content**, **all internal links**, and **all metadata** for that page. Test: `curl -s <url> | grep -c '<product-card\|<article'` must equal that page's item count.

Three tiers. Every UI element must land in exactly one; if it lands in none, the design is unresolved:

| Tier | Definition | Concrete list for this site |
|---|---|---|
| **A · Must be in the HTML** | Remove it and the page is meaningless | All heading text, product names, one-sentence product descriptions, product internal-link `href`s, category/platform tags, breadcrumb, footer legal links, contact email (`mailto:`), canonical, `<title>`, meta description, all JSON-LD, every graveyard gravestone |
| **B · JS enhancement** | Remove it and function degrades, but no content is lost | Dock magnification, ⌘K filtering (**filtering nodes that are already in the DOM**), list sorting, copy to clipboard, scroll-in animations, timeline expansion on the archive page, "Load more" (only when the remaining items are already in the DOM) |
| **C · Never JS-dependent** | Any dependency on JS counts as a defect | Navigation, content, canonical/title, JSON-LD, internal links, contact details, full legal text, graveyard list, the 404 return path |

**R2 — Filtering is not pagination.** If the product index has tabs (Chrome / Raycast / Hugo / Web), there are two legal implementations; pick one:

- (i) the tab is `<a href="/products/?platform=chrome">`; that URL must return 200, carry its own `<title>`, a self-referencing canonical, and **only that platform's products in the first byte** (i.e. server-side or build-time filtering);
- (ii) the tab is `<button aria-pressed>`, never carries an `href`, the full list stays in the DOM at all times, and only the `hidden` attribute changes.

**Forbidden:** `<a href="#" onclick>`, and `<a href="/products/">` with JS hijacking. The first is keyboard-inaccessible and a dead link; the second shows crawlers and users different content.

**R3 — `hidden` beats removal.** JS filtering may toggle only `hidden` / `aria-hidden` plus CSS, never `innerHTML = ""` (the pattern at `assets/js/main.js:29` today). Removed nodes disappear for AT and for Find (Ctrl+F).

### 2.2 Migrating from JSON to static generation: keeping one source of truth

Goal: **one `products.json` generates four artifacts; generated files are never edited by hand.**

```
content/products.json           ← the only hand-written source
        │
        ├─(build)─→ index.html          static HTML fragment for the product grid
        ├─(build)─→ products/index.html index page + ItemList JSON-LD
        ├─(build)─→ products/<slug>/index.html detail page + SoftwareApplication JSON-LD
        ├─(build)─→ sitemap.xml         <loc> list + lastmod
        └─(build)─→ dock / nav / breadcrumb  entries
```

**Schema contract (this is the shape of the single source; every field is required or explicitly optional):**

```json
{
  "products": [
    {
      "slug": "nookmark",
      "name": "Nookmark",
      "kind": "Browser extension",
      "status": "live",
      "tagline": "Private, AI-assisted bookmarks for Chrome",
      "summary": "One sentence, 70–160 chars. Used for card body AND meta description.",
      "body": "Markdown. Detail page prose, ≥250 words. May be empty → no detail page.",
      "metaTitle": "Nookmark — private AI bookmarks for Chrome",
      "metaDescription": "≤155 chars. Falls back to summary.",
      "applicationCategory": "BrowserApplication",
      "operatingSystem": "Chrome",
      "url": "https://chromewebstore.google.com/detail/glenhnhphcnjcbifcfhphbiijipclgma",
      "icon": { "src": "/assets/products/nookmark/icon-96.webp", "w": 96, "h": 96 },
      "screenshot": "/assets/products/nookmark/shot-1280x720.webp",
      "launched": "2025-06-01",
      "retired": null
    }
  ]
}
```

**Four mechanisms to stop the drift recurring:**

1. **The description is written once.** The card's visible text, `<meta name="description">`, and the JSON-LD `description` all read the same `summary` field. The current 4/4 mismatch becomes structurally impossible.
2. **`slug` is the only source of URLs.** Detail path = `/products/{slug}/`; the sitemap, breadcrumb, and JSON-LD `@id` are all composed from it, never hand-written.
3. **Build-time assertions (the build must fail):**
   - `products.length` ≠ `ItemList.itemListElement.length` → fail
   - any duplicate `slug` → fail
   - any `status:"live"` entry with an empty `url` → fail
   - any `summary.length > 155` → fail (FoldLink's current 159 characters is caught here)
   - any `icon.w > 256` → fail (blocks the 1024/4000 px icons outright)
4. **Generated files carry a marker header.** The first line of each generated file reads `<!-- generated from content/products.json — do not edit -->`. CI verifies generator/source sync with `git diff --exit-code`.

**If Phase 2 decides against a build step** (purely hand-written static): then `products.json` must be deleted and the product cards written directly into `index.html`. **The "JSON + runtime fetch" middle state is the shared root cause of every P0 in this audit; it cannot survive.**

---

## 3. Semantic outline and internal-link strategy per template

### 3.1 Shared skeleton (all templates)

```html
<a class="skip" href="#main">Skip to content</a>     <!-- 1 -->
<header>                                              <!-- 2 banner -->
  <p class="brand"><a href="/">Coryso Studio</a></p>
  <nav aria-label="Primary"> <ul>…</ul> </nav>
</header>
<main id="main">                                      <!-- 3 exactly one -->
  <nav aria-label="Breadcrumb"> <ol>…</ol> </nav>     <!-- 4 -->
  <h1>…</h1>
  <section aria-labelledby="s1"><h2 id="s1">…</h2> … </section>
</main>
<footer>                                              <!-- 5 contentinfo -->
  <nav aria-label="Legal"> <ul>…</ul> </nav>
</footer>
```

Hard rules:

- **Exactly one `<main>`, one `<h1>`, one `<nav aria-label="Primary">`.** Multiple `<nav>` elements must have distinct `aria-label`s.
- **No skipped levels**: h1 → h2 → h3. Visual size is decided by CSS, not by tag (a 24px Aqua title bar can still be an h2).
- `<section>` must carry an accessible name (`aria-labelledby` pointing at its own h2, or `aria-label`). An unnamed section exposes no landmark and is wasted markup.
- `<aside>` only when the content genuinely is supplementary ("New to the Store", "Top Sellers"), and it must have `aria-label`.
- Footer order is identical site-wide and fixed: Home · Products · Graveyard · Privacy · Terms · Contact.

### 3.2 Homepage `/`

| Level | Element |
|---|---|
| h1 | Studio name + value proposition (one h1, not split) |
| h2 | One per window section: `Products` / `What we build` / `Archive` / `Contact` |
| h3 | Product name (card title); the three principles under `What we build` |
| − | The tagline is **not a heading**; use `<p class="tagline">` |

```
h1  Coryso Studio — calm, private software
 ├ h2  Products                       (window container, title bar = h2)
 │   ├ h3  outlast.ing                (card)
 │   ├ h3  BlueNoise
 │   └ …                               9 in total
 ├ h2  What we build                  (was "Our Philosophy")
 │   ├ h3  Elegant solutions win
 │   ├ h3  Details matter
 │   └ h3  Build for humans
 ├ h2  Archive
 └ h2  Contact
```

Internal-link strategy (the homepage is a distributor; ≤ 14 internal links total, to avoid diluting weight):

| Source | Target | Anchor text | Count |
|---|---|---|---|
| Brand block | `/` | `Coryso Studio` | 1 |
| Primary nav | `/products` `/graveyard` | `Products` `Graveyard` | 2 |
| Product card titles | `/products/<slug>/` | the product name itself (**the whole card is clickable, but the card is not wrapped in `<a>`**: the `<a>` goes inside the heading) | 9 |
| Archive section | `/graveyard` | `Graveyard` | 1 |
| Primary nav / footer | `/privacy` `/terms` | `Privacy Policy` `Terms of Service` | 2 |

**The homepage does not link off-site.** The 9 `target="_blank"` external links move to their own detail pages (one primary CTA at the bottom of each). Reason: homepage external links leak weight, and the 9 "Learn More" links at `assets/js/main.js:63` are the largest 2.4.4 risk.

**Shipstry exception**: the homepage currently links `shipstry.com` 3 times (2 in the announcement area + 1 on the card, `index.html:229,231` + the JS card). Fix: the announcement area **stops linking off-site** and links only `/products/shipstry/`; the shipping announcement is demoted to supporting narrative on the product page.

### 3.3 Product index `/products/`

```
h1  Products
 ├ h2  Browser extensions     (grouped by kind; the group heading is the h2)
 │   ├ h3  outlast.ing
 │   ├ h3  BlueNoise
 │   ├ h3  FoldLink
 │   ├ h3  Arclet Copier
 │   ├ h3  Nookmark
 │   └ h3  AttriKit
 ├ h2  Desktop & editor tooling
 │   └ h3  Feishu Document Creator
 ├ h2  Web & publishing
 │   ├ h3  Shipstry
 │   └ h3  Hugo Bear Neo
 └ h2  Retired projects        (→ links /graveyard)
```

- landmarks: no `aside` inside `main`; the filter bar is a `<form role="search">` or `<nav aria-label="Filter">` at the top of `main`.
- internal links: each h3 → its detail page (anchor = product name); bottom → `/graveyard`; breadcrumb → `Home`.
- **Forbidden**: the same product card duplicated in full on both `/products/` and `/` (duplicate content).

### 3.4 Product detail `/products/<slug>/`

```
breadcrumb: Home › Products › Nookmark
h1  Nookmark
 └ p.tagline   Private, AI-assisted bookmarks for Chrome   (not a heading)
 ├ h2  What it does
 ├ h2  How it works
 ├ h2  What it doesn't do          (privacy stance, Coryso's differentiator)
 ├ h2  Details                     (dl: platform / price / version date / licence)
 └ h2  Related tools
      └ h3  BlueNoise · FoldLink   (2–3 items, same kind first)
```

- The CTA ("Add to Chrome ↗") sits after `h2 What it does` and is the page's only primary button; `rel="noopener"`, and **no** `target="_blank"` (an external link on the product's own page does not need a new tab).
- The breadcrumb must be a **real `<a>` list**, and must match the `<BreadcrumbList>` JSON-LD `name` values word for word — a mismatch is judged misleading structured data.
- internal links: `Products` (up), 2–3 related products, `Graveyard` (if that product line has retired entries).
- One slug, one URL: `/products/nookmark` and `/products/nookmark/index.html` must **not** both resolve (Pages 308s automatically; verify in §6).

### 3.5 Graveyard `/graveyard`

```
breadcrumb: Home › Graveyard
h1  Graveyard
 └ p.lede  Here lie the projects that once lived.      (not a heading)
 ├ h2  About this place
 ├ h2  The departed
 │   ├ article  h3  Oregex     + p description + p epitaph
 │   ├ article  h3  Oh My Nav
 │   ├ article  h3  Z-lib One
 │   ├ article  h3  Skillix
 │   └ article  h3  URLxcode
 └ h2  What we learned
```

- Each gravestone is an `<article>` and its `h3` is its accessible name; add `<time datetime>` when a retirement date exists, and do not invent one.
- internal links: breadcrumb → Home; `What we learned` → the homepage `What we build`; every gravestone that has an archive → the external archive (`rel="noopener noreferrer"`, labelled "archived" explicitly).
- All 5 gravestones are currently fetch-injected by `assets/js/graveyard.js:6` → they must be made static.

### 3.6 Legal pages `/privacy` `/terms`

```
h1  Privacy Policy
 └ p.last-updated  Last updated: 23 October 2025     (<time datetime="2025-10-23">)
 ├ h2  Our approach
 ├ h2  What we don't collect
 ├ …
 └ h2  Questions?
```

- Every `<h2>` carries an `id`, for in-page anchors and "jump to section" deep links.
- **Legal pages add no `<aside>`** and no marketing CTA.
- internal links: breadcrumb → Home; footer identical site-wide; `Questions?` → `mailto:` (must be a real link in the HTML, not JS-generated).
- The `Last updated` date must equal `<time datetime>`, the JSON-LD `dateModified`, and the sitemap `lastmod` — all three.

### 3.7 404

```
h1  Page not found
 ├ p   explanation + 3 ways out
 └ ul  Home / Products / Graveyard          (anchor text Home / Products / Graveyard respectively)
```

- **Must return HTTP 404** (Cloudflare Pages does this automatically for `404.html`). A 200 is a soft 404.
- `<meta name="robots" content="noindex">`; **no** JSON-LD of any kind.
- No landmark exception outside `main`: still needs `main` + h1, and keyboard users still need the skip link and the footer.

### 3.8 Anchor-text principles (site-wide)

| # | Rule | Counter-example (existing) |
|---|---|---|
| A1 | Anchor text must name its target. Banned: `Learn More` / `Click here` / `Read more` / `→` / `Check it out!` | `main.js:63` "Learn More" ×9; `index.html:231` "Check it out!"; `index.html:275` "Visit the graveyard →" |
| A2 | The same URL appears at most once per page. When repetition is unavoidable (Dock + card), the anchor text is identical word for word | homepage shipstry.com ×3 with three different labels |
| A3 | Anchor text must be understandable out of context (spirit of WCAG 2.4.4 A / 2.4.9 AAA) | — |
| A4 | The product-name anchor goes in an `<a>` inside the `<h3>`; the icon is not linked (it is decorative, `alt=""`) | `main.js:47` alt="Nookmark icon" |
| A5 | Internal links always use root-relative absolute paths (`/products/`), never `../` | `pages/privacy-policy.html:70` `../assets/css/main.css` |
| A6 | External links carry `rel="noopener"`; add `noreferrer` only when origin isolation is required | `graveyard.js:36` uses `noopener`, `main.js:63` uses `noopener noreferrer` — two patterns coexist |
| A7 | No `target="_blank"` beyond tabnabbing protection: internal links never open a new tab | — |

---

## 4. Metadata matrix

### 4.1 Per-template formulas

| Template | `<title>` formula | Limit | `description` formula | Length | canonical | og:type | robots meta |
|---|---|---|---|---|---|---|---|
| Homepage `/` | `{Brand} — {value proposition ≤28 chars}` | ≤60 characters / ≤580 px | `{what it does}` + `{who for}` + `{difference}`, containing 2–3 product-category words | 120–155 | `https://coryso.com/` | `website` | `index,follow,max-image-preview:large,max-snippet:-1` |
| Product index `/products/` | `Products — {Brand}` | ≤60 | product count + category enumeration | 120–155 | self | `website` | same as above |
| Product detail `/products/<slug>/` | `{Product} — {category/platform ≤30 chars}` | ≤60 | that product's `summary` field (the only source) | ≤155, hard fail >155 | self | `website` | same as above |
| Graveyard `/graveyard` | `Graveyard — {Brand}` | ≤60 | why it exists + how many entries + what the reader gets | 120–155 | self | `website` | same as above |
| Legal `/privacy` `/terms` | `{Page} — {Brand}` | ≤60 | one sentence stating the policy stance | 120–155 | self | `website` | `index,follow` |
| 404 | `Page not found — {Brand}` | ≤60 | ways out | ≤120 | **omit** | `website` | `noindex,follow` |
| Internal search results page (if any) | — | — | — | — | omit | — | `noindex,follow` |

**Rules:**

- **`<title>` priority degrades from right to left.** Mobile SERP truncates at about 580 px (≈60 half-width / ≈30 full-width characters), so the brand goes at the tail and the page subject at the head. The homepage is the only exception (the brand *is* the subject).
- **`description` must be unique.** When duplicated, Google rewrites it, which is wasted effort. Assert uniqueness at build time.
- **`canonical` is always absolute, `https`, and word-for-word identical to the sitemap `<loc>`.** Directory URLs carry a trailing slash (`/products/`, `/products/nookmark/`), file URLs do not (`/privacy`, `/terms`, `/graveyard`). **That trailing-slash decision must be locked once, before Phase 2**, see OPEN-1.
- **`og:site_name` is `Coryso Studio` site-wide** (`Coryso LLC` appears only in legal body text and in the JSON-LD `legalName`). Fix `pages/privacy-policy.html:25`, `pages/terms-of-service.html:25`.
- **One `og:image` per template, 1200×630, ≤200 KB.** Declared values must equal real pixels. `og:image:alt` describes what that page actually shows.
- **Keep `twitter:card=summary_large_image`**; keep `twitter:site/creator=@rokcso` (consistent with `sameAs`).
- **`hreflang`: zero language versions today → emit none.** If Chinese pages appear, every language version must emit `<link rel="alternate" hreflang="en|zh-Hans|x-default">` with mutual self-reference; `og:locale` must stay in sync with `<html lang>`.

### 4.2 Three copy-paste examples (real product names)

**① Homepage `/`**

```html
<title>Coryso Studio — calm, private software</title>            <!-- 38 characters -->
<meta name="description" content="Coryso Studio builds small, private software: bookmark managers, link cleaners, and browser tools that stay out of your way.">   <!-- 124 characters -->
<link rel="canonical" href="https://coryso.com/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Coryso Studio">
<meta property="og:title" content="Coryso Studio — calm, private software">
<meta property="og:description" content="Small, private tools for the web. Nine products, no tracking.">
<meta property="og:image" content="https://coryso.com/assets/og/home-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Coryso Studio wordmark above an Aqua window listing nine products">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
```

**② Product detail `/products/nookmark/`**

```html
<title>Nookmark — private AI bookmarks for Chrome</title>        <!-- 42 characters -->
<meta name="description" content="Nookmark keeps bookmarks on your device, tags them with on-device AI, and searches them in milliseconds. Free Chrome extension, no account.">  <!-- 139 characters -->
<link rel="canonical" href="https://coryso.com/products/nookmark/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Coryso Studio">
<meta property="og:title" content="Nookmark — private AI bookmarks for Chrome">
<meta property="og:description" content="Bookmarks stay on your device. On-device AI tags them. Search in milliseconds.">
<meta property="og:image" content="https://coryso.com/assets/og/nookmark-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Nookmark window showing a bookmark grid with AI-generated tags">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
```

**③ Graveyard `/graveyard`**

```html
<title>Graveyard — retired Coryso Studio projects</title>        <!-- 42 characters -->
<meta name="description" content="Five projects Coryso Studio built, shipped, and retired — Oregex, Oh My Nav, Z-lib One, Skillix, URLxcode. What each did and why it ended.">  <!-- 138 characters -->
<link rel="canonical" href="https://coryso.com/graveyard">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Coryso Studio">
<meta property="og:title" content="Graveyard — retired Coryso Studio projects">
<meta property="og:description" content="Projects that served their time, and what they taught us.">
<meta property="og:image" content="https://coryso.com/assets/og/graveyard-1200x630.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Five Aqua-style gravestones, one for each retired Coryso Studio project">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
```

> Note: for the Graveyard description I counted the entries actually published (5 projects in `assets/data/graveyard.json`). The word "Five" in that copy must be generated at build time from `projects.length`, never hand-written — same root cause as S2/S3.

---

## 5. Structured data

### 5.1 Design principles

1. **A single `@graph`.** One `<script type="application/ld+json">` containing a `@graph` array, with nodes cross-linked by `@id`. Retire the current 3 independent blocks.
2. **Fixed `@id` namespaces**: `https://coryso.com/#organization`, `#website`, `#logo`; page level uses `{pageUrl}#webpage`, `#breadcrumb`, `#itemlist`; products use `{productUrl}#software`.
3. **Anything derivable from data is generated**; no second hand-written copy.
4. **Omission beats padding** (table below).

### 5.2 Field policy: what may be written, what is banned

| Field | Decision | Rationale |
|---|---|---|
| `Organization.logo` | ✅ required, and must be a real 512×512 PNG | the current `favicon.svg` declares no dimensions and fails Google's ≥112×112 visual requirement |
| `Organization.foundingDate` | ✅ keep `"2024"` | true; but do **not** pad it to `2024-01-01`, that would be fabrication |
| `Organization.address` | ✅ keep (matches the footer) | already published in the footer, no added privacy exposure |
| `Organization.sameAs` | ✅ keep only the 3 real profiles | no guessed LinkedIn/Crunchbase |
| `Organization.contactPoint` | ⚠️ optional | keep one only; `contactType:"customer support"` fits better than "Customer Service"; `availableLanguage` may list Chinese only if Chinese support actually exists |
| `SoftwareApplication.offers.price` | ✅ write `"0"` only because these 9 products **really are** free | a fact, not an invention. The moment a paid product ships, the real price must replace it |
| `SoftwareApplication.aggregateRating` | ❌ **banned** | the site has no rating system at all. Invented ratings violate Google's structured-data spam policy and can strip rich results site-wide |
| `SoftwareApplication.review` | ❌ **banned** | same reason |
| `SoftwareApplication.softwareVersion` | ❌ **banned** | not one product exposes a version number |
| `SoftwareApplication.screenshot` | ⚠️ write only when a real screenshot exists | a real screenshot is worth more than more description |
| `WebSite.potentialAction` / `SearchAction` | ❌ **unless** a `/search?q=` returning 200 exists | pointing at a non-existent endpoint is deception; ⌘K is client-side filtering today and **must not** claim SearchAction |
| `WebPage.dateModified` | ✅ use the build-time git commit date | same source as the sitemap lastmod |
| `FAQPage` / `HowTo` / `Event` / `Course` | ❌ **banned** | none of this content exists on the site |
| `Product` + `Offer` + `availability` | ❌ banned for the graveyard | those 5 projects were never sold, so commerce markup is fiction. schema.org does have `Discontinued`, but there is no basis for tagging a tool that was never offered for sale |
| `BreadcrumbList` | ✅ every page except the homepage and 404 | word-for-word identical to the visible breadcrumb |
| `ItemList` | ✅ homepage and `/products/`; **optional** on graveyard | see 5.4 |

### 5.3 Complete homepage `@graph` (paste-ready)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://coryso.com/#organization",
      "name": "Coryso Studio",
      "legalName": "Coryso LLC",
      "alternateName": "Coryso",
      "url": "https://coryso.com/",
      "description": "Independent development studio building small, private software: browser extensions, a Hugo theme, and a product launch registry.",
      "slogan": "Code with care, build with delight.",
      "foundingDate": "2024",
      "email": "hi@coryso.com",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://coryso.com/#logo",
        "url": "https://coryso.com/assets/brand/logo-512.png",
        "contentUrl": "https://coryso.com/assets/brand/logo-512.png",
        "width": 512,
        "height": 512,
        "caption": "Coryso Studio"
      },
      "image": { "@id": "https://coryso.com/#logo" },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "30 N Gould St Ste N",
        "addressLocality": "Sheridan",
        "addressRegion": "WY",
        "postalCode": "82801",
        "addressCountry": "US"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "hi@coryso.com",
        "contactType": "customer support",
        "availableLanguage": ["en"]
      },
      "sameAs": [
        "https://rokcso.com",
        "https://github.com/rokcso",
        "https://x.com/rokcso"
      ]
    },

    {
      "@type": "WebSite",
      "@id": "https://coryso.com/#website",
      "url": "https://coryso.com/",
      "name": "Coryso Studio",
      "inLanguage": "en",
      "publisher": { "@id": "https://coryso.com/#organization" }
    },

    {
      "@type": "WebPage",
      "@id": "https://coryso.com/#webpage",
      "url": "https://coryso.com/",
      "name": "Coryso Studio — calm, private software",
      "description": "Coryso Studio builds small, private software: bookmark managers, link cleaners, and browser tools that stay out of your way.",
      "isPartOf": { "@id": "https://coryso.com/#website" },
      "about": { "@id": "https://coryso.com/#organization" },
      "primaryImageOfPage": { "@id": "https://coryso.com/assets/og/home-1200x630.png#primaryimage" },
      "inLanguage": "en",
      "dateModified": "2026-08-27"
    },

    {
      "@type": "ItemList",
      "@id": "https://coryso.com/#itemlist",
      "name": "Coryso Studio products",
      "numberOfItems": 9,
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "item": { "@id": "https://coryso.com/products/outlasting/#software" } },
        { "@type": "ListItem", "position": 2, "item": { "@id": "https://coryso.com/products/bluenoise/#software" } },
        { "@type": "ListItem", "position": 3, "item": { "@id": "https://coryso.com/products/foldlink/#software" } },
        { "@type": "ListItem", "position": 4, "item": { "@id": "https://coryso.com/products/shipstry/#software" } },
        { "@type": "ListItem", "position": 5, "item": { "@id": "https://coryso.com/products/arclet-copier/#software" } },
        { "@type": "ListItem", "position": 6, "item": { "@id": "https://coryso.com/products/nookmark/#software" } },
        { "@type": "ListItem", "position": 7, "item": { "@id": "https://coryso.com/products/feishu-document-creator/#software" } },
        { "@type": "ListItem", "position": 8, "item": { "@id": "https://coryso.com/products/hugo-bear-neo/#software" } },
        { "@type": "ListItem", "position": 9, "item": { "@id": "https://coryso.com/products/attrikit/#software" } }
      ]
    }
  ]
}
</script>
```

**Key design: the `ItemList` carries `@id` pointers only, never descriptions.** Full nodes live on each detail page. That way the "homepage list" and the "detail-page facts" can only ever have one source, and S2's drift disappears structurally. Only when a product temporarily has no detail page may you inline `{"@type":"SoftwareApplication","name":"…","url":"…","applicationCategory":"…"}` inside that `item` — but **the detail page must come first**, see OPEN-2.

### 5.4 Product detail page nodes (appended to that page's `@graph`)

```json
{
  "@type": "BreadcrumbList",
  "@id": "https://coryso.com/products/nookmark/#breadcrumb",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://coryso.com/" },
    { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://coryso.com/products/" },
    { "@type": "ListItem", "position": 3, "name": "Nookmark", "item": "https://coryso.com/products/nookmark/" }
  ]
},
{
  "@type": "SoftwareApplication",
  "@id": "https://coryso.com/products/nookmark/#software",
  "name": "Nookmark",
  "url": "https://coryso.com/products/nookmark/",
  "mainEntityOfPage": { "@id": "https://coryso.com/products/nookmark/#webpage" },
  "description": "Nookmark keeps bookmarks on your device, tags them with on-device AI, and searches them in milliseconds. Free Chrome extension, no account.",
  "applicationCategory": "BrowserApplication",
  "applicationSubCategory": "Bookmark manager",
  "operatingSystem": "Chrome",
  "browserRequirements": "Requires Google Chrome",
  "isAccessibleForFree": true,
  "inLanguage": "en",
  "image": "https://coryso.com/assets/products/nookmark/icon-512.png",
  "screenshot": "https://coryso.com/assets/products/nookmark/shot-1280x720.webp",
  "downloadUrl": "https://chromewebstore.google.com/detail/glenhnhphcnjcbifcfhphbiijipclgma",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  },
  "publisher": { "@id": "https://coryso.com/#organization" }
}
```

The same node template, mapped by `applicationCategory`:

| Product | `@type` | `applicationCategory` | `operatingSystem` |
|---|---|---|---|
| outlast.ing | `WebApplication` | `GameApplication` | `Any` |
| BlueNoise | `SoftwareApplication` | `BrowserApplication` | `Chrome, Firefox` |
| FoldLink | `SoftwareApplication` | `BrowserApplication` | `Chromium` |
| Shipstry | `WebApplication` | `BusinessApplication` | `Any` |
| Arclet Copier | `SoftwareApplication` | `BrowserApplication` | `Chrome` |
| Nookmark | `SoftwareApplication` | `BrowserApplication` | `Chrome` |
| Feishu Document Creator | `SoftwareApplication` | `UtilitiesApplication` | `macOS` |
| Hugo Bear Neo | `SoftwareSourceCode` | — (no such field) | — |
| AttriKit | `SoftwareApplication` | `BusinessApplication` | `Any` |

Hugo Bear Neo is the exception: the valid fields of `SoftwareSourceCode` are `codeRepository` / `programmingLanguage` / `runtimePlatform` / `targetProduct`; **do not write `applicationCategory`, do not write `offers`** (it is a free theme, but "sale price" is not a thing here). `index.html:202-217` currently forces it into the `ItemList` with `programmingLanguage:"HTML"` (it is really Hugo's Go template + HTML); correct it to `["Go","HTML"]` or drop the field entirely.

### 5.5 What the graveyard should add

**Add:** `CollectionPage` + `BreadcrumbList`.

```json
{
  "@type": "CollectionPage",
  "@id": "https://coryso.com/graveyard#webpage",
  "url": "https://coryso.com/graveyard",
  "name": "Graveyard — retired Coryso Studio projects",
  "description": "Five projects Coryso Studio built, shipped, and retired — Oregex, Oh My Nav, Z-lib One, Skillix, URLxcode. What each did and why it ended.",
  "isPartOf": { "@id": "https://coryso.com/#website" },
  "about": { "@id": "https://coryso.com/#organization" },
  "inLanguage": "en",
  "dateModified": "2026-02-10"
},
{
  "@type": "BreadcrumbList",
  "@id": "https://coryso.com/graveyard#breadcrumb",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://coryso.com/" },
    { "@type": "ListItem", "position": 2, "name": "Graveyard", "item": "https://coryso.com/graveyard" }
  ]
}
```

**Do not add:**

- `Product` / `Offer` / `availability` — never sold, so it is fiction.
- `aggregateRating` / `review` — no rating system.
- `ItemList` (optional, not an acceptance item). The reason: there is no `ItemList` rich result for a gravestone page, so `mainEntity` buys nothing in machine readability; if you add it, elements may only be `{"@type":"CreativeWork","name":"Oregex","description":"…"}`, and **must not** carry `datePublished`/`dateModified` (the data holds no dates at all).

**Legal pages:** `WebPage` + `BreadcrumbList` + `dateModified` (taken from the page's `<time>` value). **Do not add** `Legislation` (this is policy, not statute).

**404:** zero JSON-LD.

---

## 6. Crawlability and migration

### 6.1 `robots.txt` — drop-in replacement

```
# https://coryso.com/robots.txt
User-agent: *
Allow: /

# Internal search results page (if it exists). With pure client-side filtering there is no URL, so these lines can go.
Disallow: /search
Disallow: /search?

Sitemap: https://coryso.com/sitemap.xml
```

**Key points:**

1. **Never `Disallow` `/assets/`.** Google must fetch CSS/JS before rendering; blocking it means giving up rendering altogether (this is exactly S1's root cause).
2. **No dead `Allow:` rules are needed any more.** `Allow: /` already covers everything; use `Allow` only to punch a hole in a directory you have `Disallow`ed.
3. **To keep a file out of the index, use a response header, not robots.txt**: add `X-Robots-Tag: noindex` in `_headers`. `noindex` only takes effect when the resource is crawlable, so the two are semantically unrelated.
4. `Disallow` is only for URLs that are useless to crawl and waste budget (search results pages). Do **not** use it to "protect" `products.json` — once generation exists, that file should not be deployed at all.

### 6.2 Sitemap generation strategy

**Hand-written `sitemap.xml` has proven unmaintainable (§1.2b). Generate it at build time instead.**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://coryso.com/</loc><lastmod>2026-08-27</lastmod></url>
  <url><loc>https://coryso.com/products/</loc><lastmod>2026-08-27</lastmod></url>
  <url><loc>https://coryso.com/products/nookmark/</loc><lastmod>2026-06-01</lastmod></url>
  <url><loc>https://coryso.com/graveyard</loc><lastmod>2026-02-10</lastmod></url>
  <url><loc>https://coryso.com/privacy</loc><lastmod>2025-12-01</lastmod></url>
  <url><loc>https://coryso.com/terms</loc><lastmod>2025-12-01</lastmod></url>
</urlset>
```

Generation rules (each one assertable):

| Rule | Assertion |
|---|---|
| Include only URLs that return 200 with `index,follow` | at build time, HEAD every `<loc>`; anything not 200 fails the build |
| `lastmod` = `git log -1 --format=%ad --date=short` for the page's **source file** | same source as `WebPage.dateModified`; never hand-written |
| `lastmod` ≤ build day | a future date fails (catches typos like 2025-12-01) |
| Omit `changefreq` / `priority` | Google explicitly ignores them; writing them only adds noise |
| Exclude `/pages/*`, `/index.html`, `?` parameters, `/search` | build-time denylist |
| `<loc>` identical word for word to canonical | produced by the same function |
| Host hard-coded to `https://coryso.com` (no www, no trailing-slash ambiguity) | constant |

`lastmod` as `<lastmod>YYYY-MM-DD</lastmod>` is enough (W3C datetime permits a bare date).

### 6.3 Redirect table

**Decision: do not move the existing 4 URLs.** They already have external links and index history; changing paths is a net loss. Clean up only the duplication we created ourselves.

⚠️ The more thorough option (recommended, see 6.4): **flatten `pages/*.html` into the site root and delete `_redirects`** — then every URL maps 1:1 to a file and the whole class of relative-path problems disappears.

**Option A (keep the `pages/` directory + `_redirects`)**

```
# _redirects  — Cloudflare Pages, first match from top to bottom wins
# 1) duplicate paths → 301 to the canonical URL (must come before the rewrites)

/pages/index.html              /                              301
/pages/                        /                              301

/pages/privacy-policy.html     /privacy-policy                301
/pages/privacy-policy          /privacy-policy                301
/pages/terms-of-service.html   /terms-of-service              301
/pages/terms-of-service        /terms-of-service              301
/pages/graveyard.html          /graveyard                     301
/pages/graveyard               /graveyard                     301

# 2) canonical URL → internal file (200 rewrite, address bar unchanged)

/privacy-policy                /pages/privacy-policy.html     200
/terms-of-service              /pages/terms-of-service.html   200
/graveyard                     /pages/graveyard.html          200
```

**Option B (recommended: flatten, no `_redirects`)**

```
/privacy-policy.html  →  site root
/terms-of-service.html →  site root
/graveyard.html        →  site root
_redirects deleted
```

Cloudflare Pages natively resolves `/privacy-policy` to `/privacy-policy.html`, no rewrite required. **Benefits**: the entire `/pages/x.html` class of 404s and duplicates disappears, `assets/` relative paths stop depending on directory depth, and one `grep` audits every internal link.

During migration the old URLs still need 301s (old external links do not vanish overnight):

```
/pages/privacy-policy.html    /privacy-policy    301
/pages/terms-of-service.html  /terms-of-service  301
/pages/graveyard.html         /graveyard         301
/pages/index.html             /                  301
/pages/                       /                  301
```

**Option B's complete old→new mapping:**

| Old URL | New URL | Status | Note |
|---|---|---|---|
| `/` | `/` | 200 | unchanged |
| `/index.html` | `/` | 301 | Pages usually 308s this automatically; measure it (A-07) |
| `/privacy-policy` | `/privacy-policy` | 200 | unchanged; the source file moves from `pages/` to the root |
| `/pages/privacy-policy.html` | `/privacy-policy` | **301** | new |
| `/terms-of-service` | `/terms-of-service` | 200 | same as above |
| `/pages/terms-of-service.html` | `/terms-of-service` | **301** | new |
| `/graveyard` | `/graveyard` | 200 | unchanged |
| `/pages/graveyard.html` | `/graveyard` | **301** | new |
| `/pages/` | `/` | **301** | new |
| `/pages/index.html` | `/` | **301** | new |
| `https://www.coryso.com/*` | `https://coryso.com/*` | **301** | ⚠️ **cannot use `_redirects`**: it does not match on host. Configure a Redirect Rule in the Cloudflare dashboard, or set the www custom domain to 301 to apex in Pages |
| `/products/` (new) | — | 200 | new |
| `/products/<slug>/` (new) | — | 200 | new ×9 |

**Rules that prevent duplicate content (assertable):**

1. **One page, one file, one URL.** A directory URL may come from `index.html` only.
2. **No aliases via a 200 rewrite.** A 200 leaves the original URL addressable, which manufactures a second copy; either 301 or do not do it.
3. **Canonicals self-reference, never point at another page** (only exception: a genuine consolidation, where the absorbed page gets `noindex` plus a canonical pointing at the target).
4. **Never apply `noindex` and a canonical to the same URL.** The two signals contradict each other, Google follows `noindex`, and the page is lost for nothing.
5. **Uniquify case and trailing slashes.** Pages is case-sensitive by default → `/Products/` 404s instead of duplicating, which is safe; but `/products` and `/products/` must be normalised by Pages' 308, which needs measurement (A-08).
6. **Do not generate `?utm_*` canonical variants.** Query parameters always canonicalise to the parameter-less URL (default behaviour; no extra configuration needed).

### 6.4 `_headers` (currently missing)

```
# _headers
/assets/*
  Cache-Control: public, max-age=31536000, immutable
  X-Content-Type-Options: nosniff

/*.html
  Cache-Control: public, max-age=0, must-revalidate
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

# keep only while products.json still has to be served publicly; delete this block once generation is static
/assets/data/*
  X-Robots-Tag: noindex

/404.html
  X-Robots-Tag: noindex
```

`immutable` means `main.css?v=…` or a filename hash must change; without hashing, use `max-age=3600`. **This is the only trade-off in this document**, see OPEN-3.

---

## 7. Performance budget (acceptance-testable)

### 7.1 Per-page ceilings (first visit, cold cache, no third parties)

| Resource | Ceiling | Measured now | Headroom |
|---|---|---|---|
| HTML (including all JSON-LD) | **≤ 30 KB gzip** | 3.2 KB | ample |
| CSS | **≤ 16 KB gzip, 1 file, 0 `@import`** | 1.47 KB | 10× |
| JS | **≤ 8 KB gzip, ≤ 2 requests, all `defer`** | 0.88 KB | 9× |
| webfont | **0 B / 0 requests** | 0 | must stay 0 |
| Above-the-fold images | **≤ 40 KB total** | 0 (no images) | — |
| Above-the-fold transfer | **≤ 120 KB gzip** | ~4.7 KB | 25× |
| Requests (homepage) | **≤ 12** | 10 | tight |
| Third-party requests | **0** | 0 | must stay 0 |

**How to use the budget**: 16 KB of CSS is the entire Aqua budget. Window frames + title bars + gel buttons + Dock + tab bar + pinstripe + Graphite dark mode all have to fit inside 16 KB gzip — which directly drives the 9-slice decision in §7.4.

### 7.2 Runtime metrics (p75, mobile 4G / mid-range device)

| Metric | Target | Red line | Note |
|---|---|---|---|
| LCP | **≤ 2.0 s** | 2.5 s | the element must be `<h1>` text or a CSS-drawn window frame; **image LCP is banned** |
| CLS | **≤ 0.05** | 0.1 | aim for 0: every `<img>` carries `width`/`height`; title-bar height uses `min-height` |
| INP | **≤ 150 ms** | 200 ms | ⌘K filtering < 16 ms (9 nodes, pure CSS `hidden`) |
| TBT | ≤ 200 ms | 300 ms | |
| TTFB | ≤ 300 ms | 500 ms | Cloudflare edge |
| Long tasks (>50 ms) | ≤ 2 | 5 | |
| Layouts (before load) | ≤ 2 | 3 | |
| `will-change` element count | **≤ 3** | 5 | see 7.4 |

### 7.3 Font strategy

**Conclusion: zero webfonts, system stack only.**

```css
--font-ui: "Lucida Grande", "Lucida Sans Unicode", "Geneva",
           "Helvetica Neue", Verdana, system-ui, sans-serif;
--font-body: system-ui, -apple-system, "Segoe UI", "Helvetica Neue",
             Arial, "Noto Sans", sans-serif;
```

Reasons (measurable):

- Zero font requests = 0 B, zero FOUT, zero CLS.
- Charter §3 already fixes "no webfont cost".
- `Lucida Grande` exists on macOS; elsewhere it falls through to Geneva / Helvetica / Verdana — different metrics, all sans-serif, so the layout holds. Do **not** rely on `Lucida Grande` for period-critical visuals — it does not exist on Windows/Linux.

**If Phase 2 insists on a webfont:** single WOFF2 file, ≤ 30 KB, latin subset only, `font-display: swap`, `<link rel="preload" as="font" type="font/woff2" crossorigin>`, and `size-adjust` matched to the fallback face to hold CLS at 0. **All three conditions must hold**; otherwise fall back to the system stack.

**CJK characters**: load no CJK font. `system-ui` + `"Noto Sans"` resolve straight to the system face on Chinese-locale systems. CJK glyphs carry no webfont cost.

### 7.4 Aqua rendering risks and optimisations

> This section is the **performance red line** for shipping the Aqua theme, because the 16 KB CSS budget, CLS 0.05, and LCP 2.0 s all tighten at once against a glass treatment.

#### Property cost tiers

| Property | Triggers | Compositable | Usage constraint |
|---|---|---|---|
| `transform` / `opacity` | compositing only | ✅ | **the only two properties that may be animated** |
| `box-shadow` | repaint (no reflow) | partial | fine while static; **never animated** |
| `filter: drop-shadow` | repaint + offscreen layer | ❌ | each offscreen layer costs an extra `w×h×4` of graphics memory |
| `backdrop-filter: blur()` | repaint + background read-back | ❌ | **most expensive**; re-reads every frame |
| `background-position` animation | repaint | ❌ | banned |
| `background: linear-gradient` | one-off paint | cheap while static | use freely |
| `border-image` | one-off paint | cheap while static | use this for 9-slice |
| `border-radius` + `overflow:hidden` | may trigger a clip layer | — | many small radii accumulate layers |

#### Concrete risks and countermeasures

**① `backdrop-filter` on the Dock (highest risk)**

A fixed-position Dock over scrolling content + `backdrop-filter: blur()` = read back and blur the entire region behind it on every frame.

Rules:
- **≤ 1** `backdrop-filter` element per viewport.
- `blur(≤ 12px)`, element area **≤ 40 000 CSS px²** (about 320×125).
- When `@media (prefers-reduced-transparency: reduce)` or `navigator.connection.saveData` applies → degrade to `background-color: rgba(247,248,250,.94)`, no blur.
- **If the Dock sits on the homepage and the homepage LCP is the window frame**: replace the Dock's `backdrop-filter` with a pre-blurred static gradient (5% visual difference, 100% cost difference).

**② `filter: drop-shadow` on product icons (existing defect)**

`assets/css/main.css:218` applies one `drop-shadow` per product icon. 9 icons = 9 offscreen surfaces.

Rule: **more than 3 decorative shadows on one screen → switch to `box-shadow` (on the container) or bake the shadow into the asset.** The icons are 36 px squares; `box-shadow` is visually equivalent and an order of magnitude cheaper.

**③ Multi-layer `box-shadow` on the window frame**

An Aqua window = outer shadow + inner highlight + 1px light border + gradient title bar. Four decorative layers.

Rules:
- **≤ 3** `box-shadow` layers per element, `blur ≤ 24px`, `spread ≤ 2px`.
- **Never `transition: box-shadow`** (the current `transition: all` at `assets/css/main.css:157,269` includes it). For a "shadow fade-in", duplicate the shadow on a `::after` and `transition: opacity`.
- **9-slice trigger**: a window frame's decoration exceeds **8 CSS declarations or 4 paint layers**, or the same frame appears **> 6 times** on a page → use a single 9-slice asset:

```css
.frame {
  border: 12px solid transparent;                 /* sets the slice thickness */
  border-image: url(/assets/aqua/frame-3x.png) 24 fill / 12px stretch;
  border-image-slice: 24 fill;                    /* source is 3× → 24/3 = 8 CSS px corners */
  box-shadow: 0 1px 2px rgba(0,0,0,.10);          /* keep only the outermost layer */
}
```

⚠️ `border-image` **does not support `border-radius`** — corners must be baked into the asset image. That is a hard 9-slice constraint, and the corner radius must be fixed in document 10 first.

**④ Pinstripe background**

`repeating-linear-gradient` is cheap while static. But do **not** animate `background-position` for a "scrolling pinstripe" — that repaints every frame. To move it, build a 2×-wide pseudo-element and use `transform: translateX()`.

**⑤ Gel button**

3-stop gradient + inner highlight + outer shadow + 1px light border + top specular highlight = 5 layers.

Rules:
- CSS ceiling: 1 `linear-gradient` + 2 `box-shadow`s (1 inset highlight + 1 outset drop).
- Beyond that, switch to an **inline SVG background** (`background-image: url("data:image/svg+xml,…")` or an external `.svg`); cheaper than stacking CSS layers, and reusable. 9 product cards share one button style, so the SVG downloads once.
- Should hover/active just change `background-color` or use `filter: brightness()`? **No** — `filter: brightness` is offscreen too. Use two pre-rendered SVGs and cross-fade `opacity`, or swap `background-image` (repaints, but the area is small and it happens once on hover).

**⑥ Compositing-layer discipline**

```css
.dock { will-change: transform; }          /* ❌ permanent: never write this */
```

Correct form: JS adds the class when the interaction starts and removes it on `transitionend`.

```css
.is-animating { will-change: transform; transform: translateZ(0); }
```

Ceiling: **≤ 3 elements at once**. Each promoted layer costs `w × h × 4 × DPR²` of graphics memory — a 1440×96 Dock at 2× DPR is 1440×96×4×4 ≈ 2.2 MB.

**⑦ The `prefers-reduced-motion` block is mandatory**

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

In parallel, JS must short-circuit Dock magnification and scroll animation on `matchMedia('(prefers-reduced-motion: reduce)')`.

### 7.5 Image strategy

| Category | Publish size | Format | Per-file ceiling | Attributes |
|---|---|---|---|---|
| Product icon (displayed at 36 CSS px) | **96×96** (2.6× headroom, covering the 108 px ceiling at 3× DPR) | WebP (native SVG preferred) | **≤ 8 KB** | `width="36" height="36"` (CSS size) + `decoding="async"` |
| Product detail screenshot | 1280×720 | WebP/AVIF | ≤ 120 KB | `srcset` 1×/2×, `loading="lazy"` |
| OG image | 1200×630 | PNG or JPEG q82 | ≤ 200 KB | declared values must equal real pixels |
| favicon | 16/32/96 PNG + SVG + 180 apple-touch | — | ≤ 10 KB each | keep as is |

**`srcset` rules:**

```html
<img src="/assets/products/nookmark/icon-96.webp"
     srcset="/assets/products/nookmark/icon-96.webp 1x,
             /assets/products/nookmark/icon-192.webp 2x"
     width="36" height="36" alt="" decoding="async">
```

- If a single file is ≤ 8 KB, **do not use `srcset`** (one extra request costs more than it saves). 3 of the 9 icons are SVG (452 B–2.2 KB); an SVG should ship as exactly one file.
- **Hard constraint**: decode memory = `w × h × 4`. 4000×4000 (the current `attrikit-icon.png`) = **64 MB**; 1024×1024 (`urlxcode-icon.png`) = 4 MB and 754 KB over the wire. Rule: **source edge ≤ display edge × 3**, with a build assertion `icon.w ≤ 256`.
- `alt`: when the icon repeats the adjacent `<h3>`, use `alt=""` (decorative). The current `alt="Nookmark icon"` at `assets/js/main.js:47` is noise.
- **Never** `loading="lazy"` on above-the-fold icons (it delays the LCP candidate); **never** `fetchpriority="high"` on a page with no images.

---

## 8. Accessibility hard checks (WCAG 2.2 AA)

### 8.1 Risks specific to the Aqua theme

| ID | Check | Acceptance method | Clause |
|---|---|---|---|
| **A01** | **Text** contrast on glass buttons ≥ 4.5:1 (body size) / ≥ 3:1 (≥24 px or ≥18.66 px bold). **Sample the lightest stop of the gradient**, not the darkest | sample the lightest gel-button stop and run the contrast calculation. Charter token `#2f7de0` + white text = **4.09:1 → fail** (a 13 px button label counts as body size) | 1.4.3 (AA) |
| **A02** | Text on a glass panel with an image/gradient behind it → measure against the **worst-case composited background**; if it fails, add an opaque backing | sample the brightest point in a screenshot and calculate | 1.4.3 (AA) |
| **A03** | Non-text contrast: focus ring, input borders, switch tracks, chart swatches ≥ **3:1** against adjacent colours | Charter `--ring:#6cb0f7` on `#f7f8fa` = **2.15:1 → fail**; needs `#2b6cb0`(5.10:1) or `#1a5fb4`(5.92:1) | 1.4.11 (AA) |
| **A04** | **State must not rely on colour alone**: selected tab, NEW/SALE badges, Dock running indicator, graveyard "retired" | after a greyscale screenshot (Chromium `--force-color-profile` or a system greyscale filter) every state is still distinguishable | 1.4.1 (A) |
| **A05** | The focus ring must not be swallowed by shadows or translucent panels: the ring must be ≥3:1 on **at least one** adjacent background, and ≥2 CSS px thick | Tab through the whole site and sample the focus ring from screenshots | 2.4.7 (AA) + 1.4.11 (AA) + **2.4.11 Focus Not Obscured (Minimum)** (AA, new in 2.2) |
| **A06** | A fixed Dock / sticky title bar **must not obscure** the focused element | Tab to the last link on the page and confirm the Dock does not cover it; CSS `scroll-padding-bottom` ≥ Dock height | **2.4.11** (AA) |
| **A07** | 13 px control text survives 200% zoom plus the 1.4.12 text-spacing override without clipping or overlapping | inject `*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}` + `p{margin-bottom:2em!important}`, then compare screenshots | 1.4.4 (AA) + **1.4.12** (AA) |
| **A08** | Title-bar height uses `min-height`, not `height`; text containers carry no `overflow:hidden` (badges excepted) | code review plus the A07 result | 1.4.4 (AA) + 1.4.12 (AA) |
| **A09** | The Dock must be **fully keyboard-operable**: Tab in, arrow keys move, Enter activates, Esc exits, `aria-expanded` correct | open any product from the Dock using the keyboard alone | 2.1.1 (A) + 2.4.3 (A) + 4.1.2 (A) |
| **A10** | ⌘K must be disableable/remappable, and **a single-character shortcut must not fire while an input is focused** | press `k` inside the search box; it must type a character, not fire the shortcut | **2.1.4 Character Key Shortcuts** (A) |
| **A11** | Dock magnification/bounce lasting > 5 s must be pausable | check for a pause control or an automatic stop at ≤5 s | 2.2.2 (A) |
| **A12** | No flashing faster than 3 times per second (Dock loading indicator, candy-stripe progress bar) | frame-by-frame inspection of a screen recording | 2.3.1 (A) |
| **A13** | No translate/scale animation under `prefers-reduced-motion: reduce` (including Dock magnification and window minimise) | walk the site with the system "reduce motion" setting enabled | 2.3.3 (AAA) + Charter §3 hard constraint (internal policy: enforce at AA) |
| **A14** | Cursor shape: clickable elements `cursor: pointer`, disabled elements `cursor: not-allowed`, text `cursor: text` | per-element hover screenshots | not a WCAG clause (internal spec). Do **not** cite 2.5.x to justify it |
| **A15** | Touch targets ≥ **24×24 CSS px**, spacing ≥ 24 px or accepted by the 1 px outside-circle rule | measure traffic lights, close boxes, Dock icons, badges | **2.5.8 Target Size (Minimum)** (AA) |
| **A16** | Drag-only interaction (Aqua slider) must have a single-pointer alternative | every slider has `-`/`+` buttons or a numeric input | **2.5.7 Dragging Movements** (AA, new in 2.2) |
| **A17** | No horizontal scroll at 320 px wide (the three-column Store layout must collapse to one column) | DevTools at 320 px, `document.documentElement.scrollWidth <= 320` | 1.4.10 (AA) |
| **A18** | Glass/transparency must not make body-text contrast depend on scrolling content (no `backdrop-filter` in the body region) | ban backdrop-filter in the content region; chrome only | 1.4.3 (AA) |
| **A19** | **Re-measure every** contrast pair in Graphite dark mode (passing in light mode proves nothing for dark) | see the measured table in 8.2 | 1.4.3 (AA) + 1.4.11 (AA) |
| **A20** | If graveyard gravestones signal retirement with "grey + strikethrough", there must also be a text label | check every gravestone carries the word `Retired` | 1.4.1 (A) |

### 8.2 Measured failures on the current site (must be fixed before the rebuild)

| Element | Foreground / background | Measured | Required | Verdict |
|---|---|---|---|---|
| Link (body) | `#007bff` / `#fefefe` | **3.95:1** | 4.5:1 | ❌ 1.4.3 |
| Link (announcement area) | `#007bff` / `#eaf4fe` | **3.58:1** | 4.5:1 | ❌ 1.4.3 |
| Button hover text | `#fefefe` / `#007bff` | **3.95:1** | 4.5:1 | ❌ 1.4.3 |
| Slogan `.slogan` | `#333`@65% → `#7a7a7a` / `#fefefe` | **4.26:1** | 4.5:1 (18.4 px is not large text) | ❌ 1.4.3 |
| Company address | `#333`@50% → `#989898` / `#fefefe` | **2.86:1** | 4.5:1 | ❌ 1.4.3 |
| Focus ring | UA default only, no custom rule | — | 3:1 | ⚠️ 2.4.7 borderline |
| Footer nav order | three pages, three orders | — | consistent | ❌ 3.2.3 / 3.2.6 |
| Section headings | `<div class="section-title">` | — | heading | ❌ 1.3.1 / 2.4.6 |
| Skip to content | no skip link / no `<main>` | — | — | ❌ 2.4.1 |
| Email | JS-injected | empty without JS | text available | ❌ Charter §1 criterion 3 |

Dark mode as measured (`#eee` on `#222`): body 13.71:1 ✅, link 7.55:1 ✅, slogan 6.61:1 ✅, address 4.49:1 ⚠️ (0.01 short, still counted as a failure).

**Fix (change the tokens, not the design intent):**

```css
:root {
  --link-color: #0b5fbe;        /* 6.13:1 on #fefefe / 5.42:1 on #eef0f3 */
  --link-hover-color: #0b4f9e;
  --muted: #5f666e;             /* 5.47:1 on #f7f8fa / 5.09:1 on #eef0f3 */
  --focus-ring: #2b6cb0;        /* 5.10:1 on #f7f8fa — meets the 3:1 of 1.4.11 */
}
```

### 8.3 Accessibility check of the Charter tokens (for the Lead to decide)

The measured tokens given in Charter §4A, computed pair by pair:

| Pair | Measured | Pass |
|---|---|---|
| `foreground #33383f` / `bg #eef0f3` | 10.34:1 | ✅ |
| `foreground #33383f` / `card #f7f8fa` | 11.11:1 | ✅ |
| `muted-foreground #7a8089` / `card #f7f8fa` | **3.75:1** | ❌ 1.4.3 |
| `muted-foreground #7a8089` / `bg #eef0f3` | **3.49:1** | ❌ 1.4.3 |
| `link #2f7de0` / `card #f7f8fa` | **3.85:1** | ❌ 1.4.3 |
| `link #2f7de0` / `bg #eef0f3` | **3.59:1** | ❌ 1.4.3 |
| `accent-foreground #1c5fb8` / `accent #d5e6fb` | 4.90:1 | ✅ |
| white text / `#2f7de0` (gel button) | **4.09:1** | ❌ 1.4.3 (13 px label) |
| white text / `#1c5fb8` | 6.22:1 | ✅ |
| `border #aeb3bc` / `card #f7f8fa` (non-text 3:1) | **1.98:1** | ❌ 1.4.11 (if the border carries information) |
| `ring #6cb0f7` / `card #f7f8fa` (focus 3:1) | **2.15:1** | ❌ 1.4.11 |
| `destructive #e03a2f` / `card #f7f8fa` | **4.10:1** | ❌ 1.4.3 |

**Replacement values (already computed, adopt directly):**

| Use | Current | Proposed | New contrast |
|---|---|---|---|
| Body link | `#2f7de0` | **`#0b5fbe`** | 5.82:1 on card / 5.42:1 on bg |
| Secondary text | `#7a8089` | **`#5f666e`** | 5.47:1 on card / 5.09:1 on bg |
| Focus ring | `#6cb0f7` | **`#2b6cb0`** | 5.10:1 on card / 4.75:1 on bg |
| Gel button base (white text) | `#2f7de0` | **`#1c5fb8`** (lightest gradient stop) | 6.22:1 |
| Destructive | `#e03a2f` | **`#b3261e`** | recompute; target ≥4.5:1 |
| Border (when it carries information) | `#aeb3bc` | **`#8b9199`** | recompute; target ≥3:1 |

### 8.4 Structural / general checks

| ID | Check | Method | Clause |
|---|---|---|---|
| B01 | Exactly one `<h1>` per page; no skipped heading levels | `axe` / manual outline | 1.3.1 (A) |
| B02 | Every page has `<main>` + a skip link, and the skip target is focusable | first Tab reveals the skip link; Enter moves focus into `main` | 2.4.1 (A) |
| B03 | Multiple `<nav>` elements each carry a unique `aria-label` | axe `landmark-unique` | 1.3.1 (A) / 4.1.2 (A) |
| B04 | Footer nav order is identical site-wide | diff the footer across the 4 pages | 3.2.3 (AA) / **3.2.6** (A, 2.2) |
| B05 | Link text is understandable out of context | screen-reader link list | 2.4.4 (A) |
| B06 | `<html lang="en">`; if Chinese is mixed in, those runs carry `lang="zh-Hans"` | axe | 3.1.1 (A) / 3.1.2 (A) |
| B07 | Image `alt`: informational images must have one, decorative images use `alt=""` | axe `image-alt` | 1.1.1 (A) |
| B08 | Form inputs have a visible `<label>` (a placeholder alone is not allowed) | visual check | 3.3.2 (A) / 2.5.3 (A) |
| B09 | Filter result-count changes are announced via `aria-live="polite"` | screen reader | **4.1.3 Status Messages** (AA) |
| B10 | At 200% zoom and 320 px wide, no content is lost and nothing scrolls horizontally | 1.4.10 / 1.4.4 | 1.4.10 (AA) / 1.4.4 (AA) |
| B11 | Keyboard Tab order matches visual order; no keyboard traps | Tab/Shift-Tab site-wide | 2.4.3 (A) / 2.1.2 (A) |
| B12 | Every visual change on `:hover` also appears on `:focus-visible` | code review + keyboard walkthrough | 2.4.7 (AA) / 1.4.13 (AA) |
| B13 | External links that open a new tab warn the user (or `target="_blank"` is dropped everywhere) | inspection | 3.2.5 (AAA, enforced by internal policy) |
| B14 | The 404 returns a real 404 status and is navigable | `curl -I /nope` | 2.4.2 (A) + SEO |
| B15 | axe-core 0 violations (critical + serious) | `npx @axe-core/cli <url>` | catch-all |

---

## 9. Acceptance checklist

Tick to pass. Every item maps to one runnable command or one reproducible check.

### A · Crawlability and indexing

- [ ] **A-01** `curl -s https://coryso.com/robots.txt` contains no `Disallow: /assets/`
- [ ] **A-02** `curl -s https://coryso.com/robots.txt` contains `Sitemap: https://coryso.com/sitemap.xml`
- [ ] **A-03** `curl -s https://coryso.com/ | grep -c '<article\|product-card'` = 9 (product count on the homepage)
- [ ] **A-04** `curl -s https://coryso.com/graveyard | grep -c '<article'` = 5 (gravestone count)
- [ ] **A-05** `curl -s https://coryso.com/ | grep -c 'mailto:hi@coryso.com'` ≥ 1
- [ ] **A-06** With JS disabled, all nine product names, nine detail-page links, the email, and the copyright are visible
- [ ] **A-07** `curl -I https://coryso.com/index.html` returns 301/308 to `/`
- [ ] **A-08** `curl -I https://coryso.com/products` returns 301/308 to `/products/`
- [ ] **A-09** `curl -I https://coryso.com/pages/graveyard.html` returns 301 to `/graveyard`
- [ ] **A-10** `curl -I https://coryso.com/nope` returns `404`
- [ ] **A-11** Every `<loc>` in the sitemap returns 200
- [ ] **A-12** Every `<lastmod>` in the sitemap is ≤ the build day and equals `git log -1 --format=%ad --date=short` for the corresponding source file
- [ ] **A-13** The sitemap contains no `/pages/`, no `/index.html`, no `?`
- [ ] **A-14** The sitemap has no `changefreq` / `priority`
- [ ] **A-15** Each URL's canonical is word-for-word identical to its sitemap `<loc>`
- [ ] **A-16** No page serves a second URL variant at 200 (`/pages/*`, `/index.html`, `/?x=1` are 301s or do not exist)
- [ ] **A-17** `www.coryso.com` 301s to `coryso.com` (verified in the Cloudflare dashboard, not `_redirects`)
- [ ] **A-18** `hreflang` count site-wide is 0 (single language) **or** complete and mutually self-referencing on every page (multi-language)

### B · Structured data

- [ ] **B-01** Exactly 1 `application/ld+json` per page, containing `@graph`
- [ ] **B-02** Homepage `ItemList.numberOfItems` = `itemListElement.length` = number of entries in `products.json`
- [ ] **B-03** Every `itemListElement` is a `ListItem` carrying `position`
- [ ] **B-04** The detail page behind every `ListItem.item.@id` returns 200
- [ ] **B-05** No `aggregateRating`, no `review`, no `softwareVersion` anywhere
- [ ] **B-06** `Organization.logo` points at an image that really exists and is ≥112×112
- [ ] **B-07** Detail-page `BreadcrumbList` `name` values are word-for-word identical to the visible breadcrumb
- [ ] **B-08** Card visible text == that page's `meta description` == JSON-LD `description` (all three from one field)
- [ ] **B-09** No `SearchAction` (unless `/search?q=` really returns 200)
- [ ] **B-10** No `Product`/`Offer` on the graveyard
- [ ] **B-11** 0 errors in the Rich Results Test across the 5 templates
- [ ] **B-12** The 404 has no JSON-LD and does carry `<meta name="robots" content="noindex">`

### C · Metadata

- [ ] **C-01** Every `<title>` is ≤ 60 characters and unique
- [ ] **C-02** Every `meta description` is 120–155 characters and unique
- [ ] **C-03** Every `og:image` declares dimensions == real file pixels == 1200×630
- [ ] **C-04** Every `og:image` is ≤ 200 KB
- [ ] **C-05** `og:image:alt` describes what the page actually shows, not the homepage slogan
- [ ] **C-06** `og:site_name` is consistently `Coryso Studio` site-wide
- [ ] **C-07** `og:title` matches `<title>` (an omitted brand is acceptable; a semantic difference is not)
- [ ] **C-08** `og:locale` matches `<html lang>`
- [ ] **C-09** Every inner page has a self-referencing absolute `canonical`

### D · Performance

- [ ] **D-01** CSS gzip ≤ 16 KB, 1 request, 0 `@import`
- [ ] **D-02** JS gzip ≤ 8 KB, ≤2 requests, all `defer`
- [ ] **D-03** Font request count = 0
- [ ] **D-04** Third-party request count = 0
- [ ] **D-05** Above-the-fold transfer ≤ 120 KB gzip
- [ ] **D-06** Every `<img>` satisfies `w×h×4` ≤ 4 MB, and for icons `w ≤ 256`
- [ ] **D-07** Every `<img>` has `width`/`height`
- [ ] **D-08** Lighthouse mobile LCP ≤ 2.0 s, CLS ≤ 0.05, INP (or TBT ≤ 200 ms)
- [ ] **D-09** No `transition` mentions `box-shadow` / `all`
- [ ] **D-10** `will-change` appears 0 times in static CSS
- [ ] **D-11** ≤ 1 `backdrop-filter` per viewport
- [ ] **D-12** The `prefers-reduced-motion` block exists and covers every animation
- [ ] **D-13** `transition: all` appears 0 times

### E · Accessibility

- [ ] **E-01** `npx @axe-core/cli` reports 0 violations (critical/serious) across the 5 templates
- [ ] **E-02** All text ≥ 4.5:1 against its background; ≥24 px or ≥18.66 px bold ≥ 3:1 (including the lightest gradient stop)
- [ ] **E-03** Focus ring ≥ 3:1 against adjacent colours, ≥ 2 px thick, visible site-wide
- [ ] **E-04** Fixed Dock / sticky elements do not obscure the focused element (2.4.11)
- [ ] **E-05** Every state is still distinguishable in a greyscale screenshot
- [ ] **E-06** 13 px controls do not clip at 200% zoom with the text-spacing override injected
- [ ] **E-07** Keyboard-only run completes: navigate → open a product → open the Dock → use ⌘K → return home
- [ ] **E-08** ⌘K does not hijack single characters inside an input
- [ ] **E-09** All touch targets are ≥ 24×24 CSS px
- [ ] **E-10** No horizontal scroll at 320 px wide
- [ ] **E-11** One `h1` per page, 0 skipped levels
- [ ] **E-12** `<main>` + skip link present
- [ ] **E-13** Footer link order is exactly the same on the first four pages
- [ ] **E-14** Every `<nav>` has a unique `aria-label`
- [ ] **E-15** No link text `Learn More` / `Click here` / `Read more` / bare arrow
- [ ] **E-16** Icon `alt=""` (when it repeats the adjacent heading)
- [ ] **E-17** Re-run E-02 / E-03 in Graphite dark mode
- [ ] **E-18** Filter/search result changes are announced via `aria-live`

### F · Consistency and maintainability

- [ ] **F-01** The 9 product names/descriptions are word-for-word identical in HTML, JSON-LD, and meta description
- [ ] **F-02** Every `summary` in `products.json` is ≤155 characters (FoldLink's current 159 → build failure)
- [ ] **F-03** Build output carries a `<!-- generated … do not edit -->` header
- [ ] **F-04** CI asserts generated files stay in sync with the source (`git diff --exit-code`)
- [ ] **F-05** Every internal link is a root-relative absolute path (`grep -rn 'href="\.\./'` = 0)
- [ ] **F-06** No zero-reference assets such as `assets/coryso.png`
- [ ] **F-07** `skillix-icon.png` is a real PNG (`xxd -l4` = `89504e47`), not an ICO
- [ ] **F-08** The product count in JSON-LD and in HTML come from the same loop (code review)

---

## 10. Conflicts with the charter

### Conflict 1 · The Charter tokens violate the Charter's own contrast constraint

Charter §3 states "body text ≥ 4.5:1, large text ≥ 3:1. Glass must never be paid for with readability",
yet among the aqua.duca.dev tokens transcribed in §4A:

- `--aqua-accent:#2f7de0` as a body link = **3.85:1** (fails)
- `--muted-foreground:#7a8089` = **3.75:1** (fails)
- `--ring:#6cb0f7` as a focus ring = **2.15:1** (1.4.11 requires 3:1, fails)
- white text on `#2f7de0` gel button = **4.09:1** (a 13 px label requires 4.5:1, fails)

**This is irreconcilable: "faithful to the measured tokens" and "4.5:1" cannot both hold.** I have changed neither the Charter nor the tokens.
Recommendation: in `99-design-spec.md`, replace these three classes of value with the §8.3 replacements (visual delta under one step of the ramp,
but `#2f7de0 → #0b5fbe` is a visibly darker blue, so the Lead must rule on "faithful to the screenshot" versus "faithful to accessibility").
**This is the only place in this delivery where Charter values need to change.**

### Conflict 2 · Charter "no webfont" versus Aqua's period feel

Charter §3 fixes "no webfont cost"; §4A records that the reference site uses `Lucida Grande`.
`Lucida Grande` does not exist on Windows / Linux, so non-macOS visitors fall through to Helvetica Neue or Verdana,
and the period feel does not reach most visitors. Recommendation: keep the constraint (stay at zero fonts),
but **do not stake the period feel on `Lucida Grande`** — glass, window frames, and gel buttons are what carry it.

### Conflict 3 · "No fake desktop" versus Dock interaction depth

Charter §6 decides "no fake desktop". But if the Dock really is the product-switching entry point,
it must satisfy A09 (full keyboard access), A11 (pausable), and A16 (no drag-only) — all three.
A purely decorative, non-clickable Dock is in fact the safest choice (`aria-hidden="true"` + no interaction).
This decides the depth of W2's interaction model, is outside my ticket, and is an input to W2 rather than an OPEN in this document.
(If the Dock ends up purely decorative — `<div aria-hidden="true">` + zero interaction + zero `<a>` — then A09/A11/A16 are all waived.)

---

## 11. OPEN: trade-offs the Lead must decide

> These 4 items **change this document's concrete output** (redirect table, JSON-LD placement, metadata-matrix row count).
> Decide them before Phase 2 starts, or implementers will each guess.

**OPEN-1 · URL shape: trailing slashes and directory structure**
Options:
(a) directory URLs carry a trailing slash `/products/` `/products/nookmark/`, file URLs do not `/privacy` (this document's default);
(b) no trailing slashes anywhere `/products` `/products/nookmark`.
Impact: canonical, sitemap `<loc>`, redirect table, every internal link. **Must be locked before the first line of HTML**;
changing it once means rewriting every canonical, sitemap entry, internal link, and JSON-LD `@id` site-wide.
Cloudflare Pages 308s directory URLs to the trailing-slash form by default; choosing (b) needs extra configuration to override that.

**OPEN-2 · Product detail pages: 9 separate URLs, or 0?**
Options:
(a) one page per product at `/products/<slug>/`, body ≥250 words + at least 1 real screenshot → needs 9 pieces of real content;
    unwritten, they become thin pages, which is worse than none at all;
(b) only `/products/` with in-page anchors, and the `ItemList` inlines full `SoftwareApplication` nodes.
Impact: sitemap length (6 vs 15 URLs), JSON-LD structure (`@id` pointers vs inline),
internal-link budget, and whether S4 (no product pages) is actually solved.
**This is the highest-impact item for SEO gain in this delivery.**

**OPEN-3 · Static asset caching: filename hashing, or `must-revalidate`?**
Options:
(a) add build hashing → `_headers` uses `max-age=31536000, immutable`, return visits make 0 requests;
(b) no build step → only `max-age=3600`, return visits revalidate, one extra RTT.
Impact: whether a build step is acceptable. This is in practice coupled to §2.2's "single source of truth" requirement —
choosing (b) means giving up build-time assertions, and every anti-drift mechanism for S2/S3 falls away.

**OPEN-4 · Is site search a real URL or purely client-side?**
Options:
(a) `/products/?q=` is not supported at build time → pure client-side filtering (`<button aria-pressed>`, no href, no `SearchAction`);
(b) build a real `/search?q=` that returns results server- or build-side → `SearchAction` becomes possible, but that URL must be `noindex`.
Impact: whether `WebSite.potentialAction` is emitted, the 2.1.4 keyboard handling, and the scope of the 4.1.3 `aria-live`.

---

## Appendix: not covered here, handed to other tickets

| Content | Owned by |
|---|---|
| Exact colour values, type sizes, corner radii, shadow parameters of the visual tokens | W1 `10-visual-language.md` |
| Page count, navigation structure, what goes in the Dock, wireframes | W2 `20-ia-wireframes.md` |
| Stack, build tooling, deployment pipeline implementation | Phase 2 |
| Final copy | Phase 2 (this document sets length ceilings only) |
| Analytics instrumentation | Charter §2 explicitly out of scope |
