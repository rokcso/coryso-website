# 20 · Information Architecture + Low-fidelity Wireframes + Interaction Model

> ⚠ **Erratum (appended after the W4 integration; outranks the body below)**
> Every `/privacy/` in the body below reads as **`/privacy-policy/`**, and every `/terms/` reads as **`/terms-of-service/`**.
> Reason: live `canonical` values measure as `https://coryso.com/privacy-policy` and `https://coryso.com/terms-of-service`,
> and those are the two URLs Google has already indexed. Rewriting indexed URLs to gain a "shorter slug" returns zero and costs two 301 hops.
> **Net effect: the two 301 rows in the §3.3 migration table are cancelled; both pages now rely on Cloudflare Pages automatic 308 slash-append, so manual redirects = 0.**
> Full ruling in `99-design-spec.md` §1.3. The rest of this file's conclusions (including §4, §5, §6) are **unaffected** and need no re-reading.

> Ticket W2 · Input = `docs/design/00-brief.md` (single source of requirements, including §10 Lead rulings R1–R7 and §11 reconciliation) · Output = this file
> Baseline viewport: 1440×900 (desktop) / 390×844 (mobile). "1 screen" in this document = the height of those viewports.
> Wireframe legend: `+-[label]-+` = Aqua window (the label is the title bar; semantically an `<h2>` or the page's `<h1>` container);
> `(o)(o)(o)` = traffic lights at the left of the title bar; `<…>` = **semantic slot**, not copy;
> `[ … ]` = gel button; `->` / `^` = internal / external arrow.

---

## 0. Conclusions at a glance

1. The site grows from **4 URLs to 16**, all using **R2's "directory + trailing slash"**: `/` `/products/` `/products/<slug>/`×9 `/graveyard/` `/studio/` `/privacy/` `/terms/` `/404`.
2. Product detail pages: **target 9, shipped 0–9**. R3's content gate (≥250 words of real body + ≥1 real screenshot + a clear answer to "what it does / who it's for / how to get it") precedes any design intent; a product that fails the gate appears only as an index entry.
3. **JS is one file, loaded on one page**: client-side filtering on `/products/` (R5). The site still marks no interaction as "required" — with JS off the filter control does not render and the 9 entries stay fully readable.
4. The homepage goes from "7 blocks of equal weight" to "8 sections with one protagonist (the product matrix)", total length ≈ 5.3 screens, with the product matrix occupying 1.8 screens.
5. Of the 4 existing URLs, 2 **must 301**: `/privacy-policy` → `/privacy/`, `/terms-of-service` → `/terms/`. The other 2 (`/`, `/graveyard`) need only trailing-slash normalization.

---

## 1. Current state inventory

### 1.1 Asset inventory

| Type | Count | Entities | Carried in | Readable by a no-JS crawler? |
|---|---|---|---|---|
| Products | 9 | outlast.ing · BlueNoise · FoldLink · Shipstry · Arclet Copier · Nookmark · Feishu Document Creator · Hugo Bear Neo · AttriKit | `assets/data/products.json` → `main.js` | **No** |
| Retired projects | 5 | Oregex · Oh My Nav · Z-lib One · Skillix · URLxcode | `assets/data/graveyard.json` → `graveyard.js` | **No** |
| Legal pages | 2 | Privacy Policy · Terms of Service | static HTML | Yes |
| Homepage body | 1 | About / Philosophy / Contact / external Blog link | static HTML | Yes |
| Standalone articles | 0 | all link out to `rokcso.com` | — | — |
| Navigation elements | 0 | site-wide 0 `<nav>`, 0 `<main>`, 0 `aria-*` | — | — |

Measured body copy: `index.html` **219 words** rendered, `graveyard.html` **62 words**, the two legal pages **954 words**. Crawlable prose site-wide ≈ **1,235 words**, of which the number describing products is **0**.

Product icons missing: 2 of 9 (Feishu Document Creator and Hugo Bear Neo fall back to emoji); tombstone icons missing: 3 of 5 (Oregex, Oh My Nav, Z-lib One have no icon); only 1 of the 5 tombstones has an external link.

### 1.2 Structural problems

**P1 · Products have no home of their own, so long-tail search entry is zero.**
All 9 product names (FoldLink, AttriKit, Nookmark, BlueNoise…) are held by external domains: 5 have their own domain, 4 point at the Chrome Web Store / Raycast / GitHub. On coryso.com those names appear exactly once, as "card title + one sentence of description", and not one of them owns a URL. The problem in the next section drives that single appearance to zero as well.

**P2 · `robots.txt` strangles the only source of body copy.**
```
Disallow: /assets/data/     ← products.json / graveyard.json live here
Disallow: /assets/js/       ← main.js lives here
Disallow: /assets/css/      ← main.css lives here
```
Googlebot honours robots.txt restrictions on render sub-resources. So it can fetch neither products.json (→ 9 products and 5 tombstones do not exist as far as it is concerned) nor main.css (→ the page renders unstyled). **The current site is in breach of the hard constraint "static-first / the whole site must be intelligible to a no-JS crawler"**; this is not an SEO detail, it is the precondition for all information architecture. The fix is to put content directly into HTML, not to loosen robots.

**P3 · The homepage has 7 blocks of equal weight and no protagonist.**
Announcement / About Us / Philosophy / Products / Archive / Blog & Updates / Contact — seven blocks, all using the same `div.section` and the same dashed `.section-title`. The product matrix and "Contact" carry identical visual weight. The 5-second test must fail: the visitor first sees a product announcement, then reads two paragraphs of studio lyricism, and meets a product for the first time on screen 4.

**P4 · The semantic outline is broken.**
`.section-title` is a `<div>`, so not one of the 7 blocks contains an `<h2>`; `<h2 class="slogan">` is used to hold a tagline (a tagline is not a section heading — the h2 there is pure styling); the only `<h3>` is Shipstry inside the announcement; the `<h3>`s for product names are generated by JS. Result: h1 → h2 (tagline) → h3 (announcement) → nothing. A document with no outline.

**P5 · Product names are not links.**
`createProductCard()` writes `<h3>` as a dead string, hangs the link on "Learn More", and sends it outbound with `target="_blank"`. Semantically the four letters "FoldLink" are unclickable, uncrawlable and carry no weight.

**P6 · Graveyard is a dead-link island.**
Its only entrance is one inline link in the homepage Archive block; the page's own body is 62 words; the footer does not contain it; `lastmod` in `sitemap.xml` is frozen at 2025-02-10. Five old project names that once had search volume (Z-Lib, regex tools) each get one `h3`, with no anchorable, deep-linkable entity.

**P7 · Structured data contradicts the page.**
The `ItemList` hard-coded in `index.html` holds only 4 products (Arclet / Nookmark / Feishu / Hugo Bear Neo); `products.json` holds 9. Five are missing, and those five are exactly the most recently shipped ones. The two sources of truth have already started to drift.

**P8 · Four pages, three footers, and none of them includes itself.**
Home / Graveyard footer = Privacy + Terms; Privacy footer = Home + Terms; Terms footer = Home + Privacy. The same nav hands out three different IAs across four pages, and no footer leads to graveyard, and no footer leads to products.

**P9 · Duplicate URLs coexist with an unreachable physical path.**
`/graveyard` is a 200 rewrite to `/pages/graveyard` (the provider's clean-URL fallback), but `/pages/graveyard.html` itself stays directly reachable, and at that physical path the relative `assets/...` resolves to `/pages/assets/...` (nonexistent) — the page is broken at its own physical URL. One file, two URLs, one of them crippled.

**P10 · No 404 page.** A broken link gets Cloudflare's default page: no nav, no brand, no exit.

**P11 · Contact, copyright year and product list all depend on JS, all three layers.**
With JS off: the product grid is empty, `#email-contact` is an empty span, `#copyright` is an empty `<p>`. A site whose hard constraint is "static-first" is currently a blank sheet without JS.

---

## 2. Target sitemap

### 2.1 URL tree

```
/
├── products/                    product index (grouped by delivery form)
│   ├── products/outlast-ing/
│   ├── products/bluenoise/
│   ├── products/foldlink/
│   ├── products/shipstry/
│   ├── products/arclet-copier/
│   ├── products/nookmark/
│   ├── products/feishu-document-creator/
│   ├── products/hugo-bear-neo/
│   └── products/attrikit/
├── graveyard/                   retired projects (5 tombstones, deep-linked)
├── studio/                      studio profile + contact details
├── privacy/
├── terms/
└── 404                          404 view (HTTP 404, excluded from sitemap)

Does not exist (deliberate):
  /blog/  /writing/  /labs/  /notes/  /search/  /zh/  /login/
```

**Maximum click depth = 2** (`/` → `/products/` → `/products/<slug>/`). The footer carries every product link on every page, so the worst-case distance from any page to any page is also 2 clicks.

### 2.2 The four questions that must be answered

**Q1 · Should products have standalone detail pages? — Yes; the target is 9, and the number shipped is set by the R3 gate (0–9).**
Reason: the product name is the only query this domain can plausibly win. Today 100% of the commercial intent behind those 9 names is absorbed by external domains, and coryso.com contributes one 219-word paraphrase. Standalone pages also pay structural dividends: they give the site a third level of depth and new internal-link endpoints, so products can reference one another, where the current homepage is a flat plane carrying only outbound links.
But the R3 gate outranks "get to 9": a thin content page hurts more than no page. A product that fails the gate falls back to an index entry, the card links straight out to the product itself, and it looks **exactly like** a non-fallback card. (Rejected alternative: give each product an in-page anchor on `/products/`. An anchor cannot own a `<title>` / `description` / OG image / sitelink, so it cannot absorb a brand query — which is the problem being solved.)

**Q2 · Should Graveyard have its own physical page? — Yes, `/graveyard/`.**
Reason: it is already indexed, already has a canonical, and already carries brand memory ("the graveyard" is a signature asset for this kind of studio). The cost is one page; the payoff is the credibility that comes from being willing to show your failures, which no amount of homepage lyricism buys. But it must move from JS rendering to static HTML, and from island to hub: into the footer, into the primary nav, an anchor on every tombstone, and an exit at the end of the page to `/products/`.

**Q3 · Should there be a blog index? — No.**
Reason: the article entities live on `rokcso.com`, the author's personal domain, which already carries its own search weight. Duplicating an index on coryso.com manufactures cross-domain duplicate content, and the index page itself would be a shell (0 articles hosted on this domain). Substitute: keep a "Writing" window on the homepage with 3 dated **off-site** links (`rel="noopener"`, `^` arrow), and build no page. Writing stays a visible trust signal without producing a fake URL.

**Q4 · Should there be labs / notes? — No.**
Reason: the site already runs two "lists" — the living and the dead. A third "experiments" list would compete with `/products/` for the same queries and force visitors to work out which list a thing is on. The correct home for an experiment is the `status` field on the detail page (`live` / `beta` / `retired`), expressed as a chip, not as a URL space.

### 2.3 Purpose and single primary action per page

| URL | This page exists to | Single primary action | Secondary action |
|---|---|---|---|
| `/` | Prove within 5 seconds that "a studio is shipping continuously" | Go to `/products/` (internal, keeps the visitor) | Say hi (mailto) |
| `/products/` | Let every shipping product be compared in one pass | Open a `/products/<slug>/` (internal) | Go to `/graveyard/` |
| `/products/<slug>/` | Answer "what is this / is it alive / where do I get it" | **Outbound** to the product itself (the site's only outbound primary action) | Back to `/products/` |
| `/graveyard/` | Trade a display of failure for credibility, and catch 5 old project names | Go to `/products/` (turn "look at death" into "look at what's alive") | Expand a tombstone's archive links |
| `/studio/` | Answer "who is this / why trust them / how do I reach them" | mailto | Go to `/products/` |
| `/privacy/` | Compliance + honouring the "we collect nothing" promise | None (document page); exit = first footer column | — |
| `/terms/` | Same as above | None (document page); exit = first footer column | — |
| `/404` | Rescue a visitor who took a wrong turn | Go to `/products/` | Leave via the primary nav |

`/products/<slug>/` is the only page whose primary action goes outbound, and that is deliberate: a product page's destination is the product itself. W3 §3.4 has ruled that this button gets **no** `target="_blank"` — sending someone to the product from the product's own page does not warrant a second tab.

### 2.4 The two value tiers of a product page

Not all 9 product pages are worth the same. Tier by "is this domain the product's only official page":

| Tier | Products | What this domain's page is | Where the writing goes |
|---|---|---|---|
| **A · only official page** (4) | BlueNoise (GitHub), Nookmark (Chrome store), Feishu Document Creator (Raycast), Hugo Bear Neo (GitHub) | The brand's home page. A store or repo listing has no room for real narrative | Full narrative: what it solves, how to use it, screenshots, version status |
| **B · studio record** (5) | outlast.ing, FoldLink, Shipstry, Arclet Copier, AttriKit | The product already has its own domain; the page here is "who made it, why, and how it relates to the rest" | Author's view: origin, trade-offs, relationship to sibling products; **do not restate the product homepage's sales copy** |

That split lands directly as a template difference: tier A pages put "What it does" first and the outbound button after it; tier B pages lift "Why it exists" into the first two blocks and set the outbound button alongside `Visit <domain> ^`. The template is the same; block order is decided by the `tier` field.

### 2.5 Product page content gate (R3, hard gate)

A detail page may ship only if it satisfies **all three** of R3 (quoted from the Lead's ruling):

1. **≥250 words of real body copy** (excluding nav, footer, and the Facts table's labels);
2. **≥1 real screenshot** (not a placeholder, not a redrawn icon);
3. A clear answer to three things: **what it does / who it's for / how to get it**.

Below is the contract that turns R3 into build-time verifiable fields (field names align with the W3 §2 schema; `kind` follows W3's naming):

| Field | Required | Purpose / why it is in the gate |
|---|---|---|
| `slug` | ✓ | URL segment; detail path = `/products/<slug>/` |
| `name` | ✓ | h1 / `<title>` / breadcrumb last item, identical in all three places |
| `tagline` | ✓ | `p.tagline` (not a heading), ≤ 90 characters |
| `summary` | ✓ | Index page entry description, ≤ 140 characters |
| `kind` | ✓ | `extension` / `web` / `addon` → index page grouping (**not** a platform field) |
| `platforms[]` | ✓ | Chrome / Raycast / Hugo / Web → chip and Details |
| `price` | ✓ | Free / actual price |
| `status` | ✓ | `live` / `beta` / `retired` → chip |
| `released` / `updated` | ✓ | ISO dates; `updated` is the only evidence of "still maintained" |
| `url` | ✓ | Primary action target |
| `icon` | ✓ | 44px product mark (an emoji fallback does not pass visually) |
| `features[]` | ✓ ≥3 | `{title, body}`, carrying What it does |
| `screenshot` | ✓ ≥1 | 16:10, with `alt`; **this is what R3 item 2 rests on** |
| `body` | ✓ | Body source (What it does / Why it exists / What it doesn't do); **≥250 words enforced at build time** |
| `repo` / `story` | optional | Source link, long-form origin story |

**Handling a failed gate**: do not generate a detail page; leave one entry on `/products/`, have the card link straight out to the product itself, and make it **look exactly like** a non-fallback card. A `Coming soon` page, an empty page or a `#` link is not permitted. A URL where there is nothing behind the click hurts more than not having the URL, and it is instantly read as a doorway page.

The gate is a build-time assertion, not a matter of self-discipline: `word_count(body) >= 250 && screenshot !== null`; failing it fails the build and downgrades the entry to an index entry. That also means **sitemap, footer, breadcrumb and JSON-LD must all be generated from one and the same passed set**, not hard-coded until they drift (which is exactly how the current site broke, P7).

---

## 3. URL conventions and migration

### 3.1 Naming rules

- All lowercase, ASCII, hyphen-separated.
- **slug = the brand's own spelling**, with no keyword rewriting: `FoldLink → foldlink`, `BlueNoise → bluenoise` (the brand is one word, so no hyphen is inserted), `Arclet Copier → arclet-copier`, `Feishu Document Creator → feishu-document-creator`.
- Brand names containing a dot drop the dot: `outlast.ing → outlast-ing`. Reason: a dot in the final segment is treated as a file extension by static hosting, and it breaks the uniform "directory segment" rule.
- **No keyword slugs** (e.g. `/products/chrome-url-copier/`). Reason: tier B products fight their keyword battles on their own domains; competing for the same word here is self-cannibalization. The brand term is the one query that can be won reliably, and it means the slug does not have to change when the product is renamed.
- Legal pages use the short slugs R2 assigns: `/privacy/`, `/terms/` (old slugs 301, see §3.3).
- No extensions, no query parameters carrying content.

### 3.2 Trailing-slash policy

**The canonical URL is always "directory + trailing slash"** (R2): `https://coryso.com/products/foldlink/`.

Reason (R2): Cloudflare Pages 308s a directory to its slashed form by default, and going along with the default is cheaper than fighting it; one rule (directories take a slash) costs one less class of cognitive load than two (directories take a slash, files do not).

The implementing requirements that come with it:

1. The output layout **may** contain `foo/index.html` but **must not** also contain `foo.html` — the two together make both `/foo` and `/foo/` resolve, manufacturing a second URL outright.
2. All internal links, canonicals, sitemap entries, JSON-LD `@id`s and breadcrumbs are written in slashed form and **do not rely on the 308 fallback**. The 308 is a patch, not the convention.
3. The root is `/`, the only legal form that does not end in a slash.

### 3.3 Migration mapping table

| Existing URL | Now | Target URL | Target status | Handling |
|---|---|---|---|---|
| `/` | 200 | `/` | **200** | Keep, rewrite content |
| `/graveyard` | 200 (alias → `/pages/graveyard.html`) | `/graveyard/` | **308** | Unslashed form normalized by the host; delete the alias |
| `/privacy-policy` | 200 (alias) | `/privacy/` | **301** | R2 short slug + trailing slash |
| `/terms-of-service` | 200 (alias) | `/terms/` | **301** | Same as above |
| `/pages/graveyard.html` | 200 (directly reachable) | `/graveyard/` | **301** | Kill the duplicate entrance |
| `/pages/privacy-policy.html` | 200 | `/privacy/` | **301** | Same as above |
| `/pages/terms-of-service.html` | 200 | `/terms/` | **301** | Same as above |
| `/index.html` | 200 | `/` | **301** | De-duplicate |
| `/products` (no trailing slash) | 404 | `/products/` | **308** | Host default, do not hand-write |
| `/products/` | 404 | `/products/` | **200** | New |
| `/products/<slug>/` ×9 | 404 | same | **200** | New (exists only after passing the R3 gate) |
| `/studio/` | 404 | `/studio/` | **200** | New |
| `/404` | — | — | **404** | New `404.html` (served with 404 status) |

Target shape of `_redirects` (only 4 lines need writing; the rest is handled by the host's 308 and the build layout):

```
/index.html                  /               301
/pages/graveyard.html        /graveyard/     301
/pages/privacy-policy.html   /privacy/       301
/pages/terms-of-service.html /terms/         301
/privacy-policy              /privacy/       301
/terms-of-service            /terms/         301
```

**Note the cost of this migration**: unlike the previous design revision (keep all 4 old URLs, 0 301s), R2's short slugs make `/privacy-policy` and `/terms-of-service` pay one 301 each. It is a low-risk migration — neither page carries link equity or ranking keywords, and both are updatable in the sitemap — but it is not free, and it should not be treated as a no-cost change.

### 3.4 Link graph

Three non-overlapping link systems, each answering one question:

| System | Question | Appears on | Link count |
|---|---|---|---|
| Primary nav tab bar | "Which part of the site am I in" | Site-wide | 4 + 1 button |
| Breadcrumb | "Which level am I on" | Every page except the homepage | 1–2 |
| Footer | "What is actually on this site" | Site-wide | 9 products + 4 areas + 3 off-site + 2 legal |
| Dock (product switcher) | "Who else is in the family" | `/products/<slug>/` only | 9 + 1 |

The footer carrying every product link is deliberate: it compresses "any page → any product page" to 1 click, so new pages are discovered in the first crawl cycle without depending on the sitemap. Note that it flexes with the R3 gate — the footer's link set, the sitemap, the breadcrumbs and the JSON-LD must all be generated from the same passed set.

---

## 4. Navigation model

### 4.1 Form: a single 5-slot tab bar

The 2007 Apple Store form is two bars: the "global black bar" plus the store's own 5-segment tab bar. This site has only 6 page types, and two 88px bands of chrome to buy 4 links is a bad trade, so it compresses into **one 44px bar**: left zone wordmark (→ `/`), a vertical divider, 4 tab segments, and a right zone holding 1 gel button.

**5 slots = 4 links + 1 button**, so the "≤ 5 links" constraint keeps 1 slot spare. Reason: the reference site's 5th segment has no counterpart here (there are no store subcategories), and inventing a 5th tab would manufacture a thin page; the button fills the right slot, and it is the only genuine conversion action on the site.

```
+--[header · 44px · max-width 1180 · NOT sticky]---------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+

  current (exact)   aria-current="page"
  current (ancestor) aria-current="true" — same paint, different attr
  +--------------------------------------------------------------------------+
  | Coryso Studio  | *Products* Graveyard  Studio     Writing^   ( Say hi )  |
  +--------------------------------------------------------------------------+

  <= 1023 — right slot drops to footer; 4 tabs equal width
  +--------------------------------------------------------------------------+
  | Coryso Studio  | Products   Graveyard  Studio     Writing^   ( Say hi )  |
  +--------------------------------------------------------------------------+

  <= 767 — two rows: wordmark, then 4 equal tabs (no drawer)
  +--------------------------------------+
  | Coryso Studio                        |
  +--------------------------------------+
  +--------------------------------------+
  | Products  Graveyard  Studio  Writing^|
  +--------------------------------------+
```

### 4.2 Primary nav items

| Slot | Label semantics | Target | Type |
|---|---|---|---|
| Left zone · wordmark | Studio name (the way home) | `/` | Internal (does not consume one of the 5 slots) |
| 1 · tab | Products | `/products/` | Internal |
| 2 · tab | Retired projects | `/graveyard/` | Internal |
| 3 · tab | Studio | `/studio/` | Internal |
| 4 · tab | Writing | `https://rokcso.com/` | **External**, carries `^` |
| 5 · right slot | Contact action | `mailto:hi@coryso.com` | Button, not a 5th tab |

Reason for the tab order: first "what's for sale", then "what has died" (together they form one honest narrative), then "who". Writing sits furthest right because it leaves the site — outbound items always come last. None of the items is a dropdown, and there is no sub-navigation.

### 4.3 Breadcrumb rules

**The homepage has no breadcrumb; every other page does.** Two levels or three, it works the same.

| Page | Breadcrumb | Last item (`aria-current="page"`, not a link) |
|---|---|---|
| `/` | none | — |
| `/products/` | `Home › Products` | Products |
| `/products/foldlink/` | `Home › Products › FoldLink` | FoldLink |
| `/graveyard/` | `Home › Graveyard` | Graveyard |
| `/studio/` | `Home › Studio` | Studio |
| `/privacy/` `/terms/` | `Home › Privacy` / `Home › Terms` | document name |
| `/404` | `Home › Not found` | Not found |

The previous design revision showed a breadcrumb only at this level (depth ≥3); that is now repealed. It becomes "everywhere except the homepage", for three reasons: ① W3 §3.3–§3.7 requires each page to carry `BreadcrumbList` JSON-LD, and the breadcrumb's `name`s must match the JSON-LD verbatim (a mismatch is judged misleading structured data); ② consistency is cheaper than one exception rule — a visitor should not have to remember "which pages have one"; ③ `Home › Products` does not duplicate the tab bar: the tab says "which part of the site you're in", the breadcrumb says "where on this level you sit". Two different statements.

```
<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/products/">Products</a></li>
    <li aria-current="page">FoldLink</li>
  </ol>
</nav>
```

A product name in the breadcrumb is **never truncated**; overflow is handled with `text-overflow: ellipsis`. But the `name` inside `BreadcrumbList` is always the full name.

### 4.4 Marking the current item

| Case | Attribute | Visual |
|---|---|---|
| Exact match (e.g. the Products tab while on `/products`) | `aria-current="page"` | Black glass gradient segment + white text (the reference site's selected state) |
| Ancestor match (e.g. the Products tab while on `/products/foldlink`) | `aria-current="true"` | **Visually identical** to an exact match |
| Not current | none | Light glass + dark text |
| Outbound item | none | Can never be current; carries a trailing `^` |

`aria-current="true"` means "the current location within a set" rather than "the link that points at this page", which is exactly the semantics of an ancestor match. Not distinguishing the two visually is deliberate: to a visitor, "I'm in the Products area" is one and the same fact.

### 4.5 Footer information architecture

4 columns + 1 baseline, **identical on every page** (fixing the three footers of P8):

| Column | Heading semantics | Content | Link count |
|---|---|---|---|
| 1 | Products | the 9 product names (in index-page grouping order) + `All products →` | 10 |
| 2 | Studio | Studio · Graveyard · Say hi | 3 |
| 3 | Elsewhere | rokcso.com ^ · GitHub ^ · X ^ | 3 |
| 4 | Legal | Privacy · Terms | 2 |
| Baseline | Entity details | `© 2024–2026 · Coryso LLC` + registered address + one-line positioning | 0 |

- Footer column headings are `<h2>` (semantics) rendered as 11px all-caps small text.
- The copyright year **must** be hard-coded in the HTML as the rendered year range and must not be filled by JS (fixing P11). `<time datetime="2024">2024</time>–<time datetime="2026">2026</time>`.
- The address stays here and not in the hero: it is compliance information, not a selling point.

### 4.6 Is the Dock navigation?

**It is navigation, and it is the only form R6 permits: a real `<nav>` plus real `<a>`s, fully usable with no JS.** It is confined to `/products/<slug>/` and counts as `nav[aria-label="Product switcher"]`.

The basis for that call, and the implementing rules:

| Item | Decision |
|---|---|
| Pages it appears on | **Only** `/products/<slug>/`. The homepage, the index, graveyard, studio, the legal pages and 404 never have it |
| What it carries | 9 product icons + 1 studio icon; the current item at 1.18× with a running indicator dot + `aria-current="page"` |
| Link target | **Internal** `/products/<slug>/`, not the product's external domain (reason below) |
| Position | End of the page content, before the footer, **not pinned to the bottom** |
| Semantics | `<nav aria-label="Product switcher"><ul><li><a>` |
| No-JS degradation | **None needed — it is already a plain list of links.** All 10 icons stay visible, clickable and Tab-reachable |
| Zoom | Pure CSS: `:hover` / `:focus-visible` scales the single item `scale(1.12)`; static under `prefers-reduced-motion`. No neighbour-linked magnification |

R6 requires the Dock to be real, otherwise it does not happen. This design chooses "build it, but only inside one template", because:
- The homepage's product matrix and the Dock are **two renderings of the same list**, and showing them on one screen tells the products twice. The matrix answers "what is there, pick one" (browsing); the Dock answers "I'm inside one of these, jump sideways to another" (switching).
- It must point at the **internal detail pages**, not at the products' external domains: otherwise the 9 detail pages R3 creates lose their single most important class of internal-link source, and the Dock degenerates into a row of outbound links. W1 §5.14's example writes `https://shipstry.com/`; that is a placeholder for a component demo, and in IA terms it should be `/products/shipstry/` (see §10 C5).
- Not pinned to the bottom: it would permanently eat 76px of mobile viewport (9% of 844px), and a 2.5-screen page does not need persistent navigation. W1 §5.14's `position: sticky; bottom: 0` is the component's default behaviour and should be switched off on this page (§10 C5).

Why not on the homepage: the homepage's product matrix and the Dock are **two renderings of the same list**, and showing them on one screen tells the 9 products twice. The two controls must have different jobs — the matrix answers "what is there, pick one" (browsing), the Dock answers "I'm inside one of these, jump sideways to another" (switching).
Why not a global bottom-pinned Dock: it would become a second site-wide navigation, competing with the tab bar for the same job while eating 72px of mobile viewport (8.5% of 844px). Nor should it pin to the top: a 2.5-screen page does not need persistent navigation.

### 4.7 How it folds on mobile

| Width | header form |
|---|---|
| ≥ 1024 | One row: wordmark + vertical rule + 4 tabs + right-slot gel button (44px tall) |
| 768–1023 | One row, right-slot button removed (it drops to the footer), 4 tabs share the width equally |
| ≤ 767 | **Two rows**: row one is the wordmark alone (36px), row two is the 4 tabs sharing the full width (36px) |

**Explicitly not doing**: a drawer hamburger, a swipeable tab strip, an `overflow-x: auto` nav bar, a "More ▾" dropdown.
Reason: 4 labels total ≈ 260px at 13px, and a 390px row fits 4 segments of 97px each. Hiding 100% of the navigation buys back 36px, while a hamburger costs four separate things: focus trap, `aria-expanded`, click-outside-to-close, and state restoration on back. The problem with `overflow-x` is that the last item has no visible scroll affordance on touch, which amounts to randomly losing an entrance.

The deleted "Say hi" button does not enter the nav at ≤1023. It appears as item 3 of the "Studio" column in the footer on every page, plus `/studio#contact`. Replacing it with an icon-only control at 320px would introduce the ambiguity of "what does an envelope icon mean?", so it is better absent from the top of the page.

---

## 5. Page-by-page wireframes

### 5.1 Homepage `/`

**Purpose**: establish within 5 seconds that "one studio, 9 products shipping, still updating".
**Single primary action**: `Browse N products →` (internal).
**Screen height**: 1440 ≈ 5.3 screens · 390 ≈ 4.6 screens.
**Protagonist**: the product matrix (the only block occupying 1.8 screens).

```
+--[header]----------------------------------------------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+
+--[aside[aria-label="Latest"] · 32px]-------------------------------------+
| [NEW] <newest thing> <date>                            ->                |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Index]--------------------------------------------------------+
|                                                                          |
|  h1    Coryso Studio — <one-line category definition>                    |
|                                                                          |
|  deck  <what we make> · <for whom> · <since when>    max 140 ch          |
|                                                                          |
|  [ Browse <N> products -> ]      [ Say hi ]                              |
|                                                                          |
|  <N> live · <N> retired · since <year> · <city, ST>                      |
|                                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Products]-----------------------------------------------------+
|                                                                          |
|+--------------------+ +--------------------+ +--------------------+      |
||                    | |                    | |                    |      |
||  <icon>  <name>    | |  <icon>  <name>    | |  <icon>  <name>    |      |
||  <summary>         | |  <summary>         | |  <summary>         |      |
||  <2nd line>        | |  <2nd line>        | |  <2nd line>        |      |
||  [Live] <platform> | |  [Beta] <platform> | |  [Live] <platform> |      |
|+--------------------+ +--------------------+ +--------------------+      |
|                                                                          |
|        ...2 more rows · 6 tiles...                                       |
|                                     [ All products -> ]                  |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[How we build]-------------------------------------------------+
|  1  <claim>            one sentence, <=40 words                          |
|  2  <claim>            one sentence, <=40 words                          |
|  3  <claim>            one sentence, <=40 words                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Graveyard]----------------------------------------------------+
|                                                                          |
|  .--------.      .--------.      .--------.                              |
| /          \    /          \    /          \                             |
|| <name>     |  | <name>     |  | <name>     |                            |
|| <epitaph>  |  | <epitaph>  |  | <epitaph>  |                            |
|| 1 line     |  | 1 line     |  | 1 line     |                            |
|+------------+  +------------+  +------------+                            |
|                                                                          |
|  [ The graveyard -> ]                                                    |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Writing]------------------------------------------------------+
|  <post title>                                 <date>  ^                  |
|  <post title>                                 <date>  ^                  |
|  <post title>                                 <date>  ^                  |
|                                                                          |
|                                     rokcso.com ^                         |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Contact]------------------------------------------------------+
|  [ hi@coryso.com ]                                                       |
|                                                                          |
|  <one line: what to send / what not to send>                             |
|                                                                          |
|  rokcso.com ^     GitHub ^     X ^                                       |
+--------------------------------------------------------------------------+
+--[footer · 4 cols + baseline]--------------------------------------------+
|  Products         Studio         Elsewhere      Legal                    |
|  outlast.ing      Studio         rokcso.com ^   Privacy                  |
|  BlueNoise        Graveyard      GitHub ^       Terms                    |
|  FoldLink         Say hi         X ^                                     |
|  Shipstry                                                                |
|  Arclet Copier                                                           |
|  Nookmark                                                                |
|  Feishu ...                                                              |
|  Hugo Bear Neo                                                           |
|  AttriKit                                                                |
|  All products ->                                                         |
+--------------------------------------------------------------------------+

  © 2024-2026 · Coryso LLC · <registered address>
```

```
+--[header]----------------------------------------------------------------+
| Coryso Studio                                                            |
+--------------------------------------------------------------------------+
+--[nav]-------------------------------------------------------------------+
| Products  Graveyard  Studio  Writing^                                    |
+--------------------------------------------------------------------------+
+--[Latest]----------------------------------------------------------------+
| [NEW] <thing> <date>  ->                                                 |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Index]--------------------------------------------------------+
|                                                                          |
|  h1   Coryso Studio —                                                    |
|       <one-line category                                                 |
|       definition>                                                        |
|                                                                          |
|  deck <what we make> ·                                                   |
|       <for whom> · <since>                                               |
|                                                                          |
|  [ Browse <N> products -> ]                                              |
|  [ Say hi ]                                                              |
|                                                                          |
|  <N> live · <N> retired                                                  |
|  since <year> · <city, ST>                                               |
|                                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Products]-----------------------------------------------------+
|                                                                          |
|  +--------------------------------------+                                |
|  | <icon>  <name>               [Live]  |                                |
|  | <summary line 1>                     |                                |
|  | <summary line 2>                     |                                |
|  +--------------------------------------+                                |
|  ... x9, 1 column (no descriptions cut)                                  |
|                                                                          |
|  [ All products -> ]                                                     |
|                                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[How we build]-------------------------------------------------+
|  1 <claim> — one sentence                                                |
|  2 <claim> — one sentence                                                |
|  3 <claim> — one sentence                                                |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Graveyard]----------------------------------------------------+
|                                                                          |
|    .--------.                                                            |
|   /          \                                                           |
|  | <name>     |                                                          |
|  | <epitaph>  |                                                          |
|  | <desc>     |                                                          |
|  +------------+                                                          |
|  ...x3                                                                   |
|                                                                          |
|  [ The graveyard -> ]                                                    |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Writing]------------------------------------------------------+
|  <title>          <date> ^                                               |
|  <title>          <date> ^                                               |
|  <title>          <date> ^                                               |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Contact]------------------------------------------------------+
|  [ hi@coryso.com ]                                                       |
|                                                                          |
|  <one line>                                                              |
|                                                                          |
|  rokcso.com ^  GitHub ^  X ^                                             |
+--------------------------------------------------------------------------+
+--[footer · single column]------------------------------------------------+
| Products                                                                 |
|  outlast.ing                                                             |
|  BlueNoise                                                               |
|  ... (9)                                                                 |
|  All products ->                                                         |
| Studio                                                                   |
|  Studio                                                                  |
|  Graveyard                                                               |
|  Say hi                                                                  |
| Elsewhere                                                                |
|  rokcso.com ^                                                            |
|  GitHub ^                                                                |
|  X ^                                                                     |
| Legal                                                                    |
|  Privacy                                                                 |
|  Terms                                                                   |
| © 2024-2026 · Coryso LLC                                                 |
+--------------------------------------------------------------------------+
```

| # | Semantic tag | Information carried | Visual protagonist | 1440 (screens) | 390 (screens) |
|---|---|---|---|---|---|
| 1 | `header` + `nav[aria-label="Primary"]` | wordmark, 4 areas, contact action, current-item state | — | 0.05 (44px) | 0.09 (72px, two rows) |
| 2 | `aside[aria-label="Latest"]` | the newest thing + date + internal link | none (a single full-width ribbon) | 0.04 (32px) | 0.05 |
| 3 | `section` + `h1`, Aqua window | studio name + category definition + deck + 2 actions + 3 factual numbers | **h1 and that window's traffic lights (material debut)** | 0.9 | 0.62 |
| 4 | `section` + `h2`, Aqua window | every product: icon, name, 2-line description, status chip; `All products →` top right | **product matrix — the protagonist of the page** | 1.8 | 1.45 |
| 5 | `section` + `h2` + 3×`h3` | 3 building principles, 1 paragraph each, ≤ 40 words | none | 0.7 | 0.55 |
| 6 | `section` + `h2` + 3×`article` | 3 tombstone miniatures (name + 1-line epitaph) + `The graveyard →` | the tombstones' arched outline | 0.6 | 0.5 |
| 7 | `section` + `h2` + 3×`li` | 3 off-site articles: title + date + `^` | none | 0.5 | 0.42 |
| 8 | `section` + `h2` | email gel button + 3 off-site identities + address | the email button | 0.4 | 0.4 |
| 9 | `footer` | 4 columns + baseline (see 4.5) | none | 0.33 | 0.5 |

The homepage keeps exactly 1 `<h1>` and carries **no breadcrumb**. Body copy in blocks 5–8 is capped at 68ch, and the window itself may be wider than the text — "wide shell, narrow body" is the layering of an Aqua shell plus a B-style reading area.

The homepage does not repeat `/products/`'s full cards (a W3 §3.3 prohibition): the matrix cards here carry only icon + name + 2-line description + chip, with no Features and no screenshot, avoiding duplicate content with the index page.

### 5.2 Product index `/products/`

**Purpose**: let every shipping product be compared in one scroll, and answer "where does this thing install".
**Single primary action**: open a `/products/<slug>/`.
**Screen height**: 1440 ≈ 1.5 screens · 390 ≈ 2.7 screens.
**Protagonist**: the 3 grouped lists (the group headings outweigh any single row).

```
+--[header]----------------------------------------------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+
+--[nav[aria-label="Breadcrumb"]]------------------------------------------+
| Home › Products                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Products]-----------------------------------------------------+
|                                                                          |
|  h1    Products — <catalogue rule: grouped by what you                   |
|        install it into>                                                  |
|                                                                          |
|  deck  <N> live · <N> retired · updated <date>                           |
|                                                                          |
+--------------------------------------------------------------------------+
+--[form[role="search"] + live region]-------------------------------------+
|                                                                          |
|  [ search input 240x26 ]     <N> of <N> shown   [ Clear ]                |
|  ^ aria-live="polite" announces the count on every keystroke             |
|                                                                          |
+--------------------------------------------------------------------------+
+--[h2 · Browser extensions · 4]-------------------------------------------+
|  [ic]  BlueNoise          X noise filter       Chrome   ->               |
|  [ic]  FoldLink           clean URL copier     Chrome   ->               |
|  [ic]  Arclet Copier      URL copy + filters   Chrome   ->               |
|  [ic]  Nookmark           AI bookmarks         Chrome   ->               |
+--------------------------------------------------------------------------+
+--[h2 · Web apps · 3]-----------------------------------------------------+
|  [ic]  outlast.ing        clock game           Web      ->               |
|  [ic]  Shipstry           ship registry        Web      ->               |
|  [ic]  AttriKit           attribution          Web      ->               |
+--------------------------------------------------------------------------+
+--[h2 · Add-ons & themes · 2]---------------------------------------------+
|  [ic]  Feishu Doc Creator docs from URLs       Raycast  ->               |
|  [ic]  Hugo Bear Neo      Hugo theme           Hugo     ->               |
+--------------------------------------------------------------------------+
+--[h2 · Retired · 5]------------------------------------------------------+
|  <N> projects that used to live here.                                    |
|  [ Graveyard -> ]                                                        |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same 4-column footer on every page>                                     |
+--------------------------------------------------------------------------+
```

```
+--[header]----------------------------------------------------------------+
| Coryso Studio                                                            |
+--------------------------------------------------------------------------+
+--[nav]-------------------------------------------------------------------+
| Products  Graveyard  Studio  Writing^                                    |
+--------------------------------------------------------------------------+
+--[Breadcrumb]------------------------------------------------------------+
| Home › Products                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Products]-----------------------------------------------------+
|                                                                          |
|  h1  Products — <rule>                                                   |
|  deck <N> live · <N> retired                                             |
|                                                                          |
+--------------------------------------------------------------------------+
+--[form[role="search"]]---------------------------------------------------+
|  [ search input, full width ]                                            |
|  <N> of <N> shown  (aria-live)                                           |
+--------------------------------------------------------------------------+
+--[h2 · Browser extensions · 4]-------------------------------------------+
|  [ic] BlueNoise                                                          |
|       X noise filter                                                     |
|       Chrome               ->                                            |
|  [ic] FoldLink                                                           |
|       clean URL copier                                                   |
|       Chrome               ->                                            |
|  ... 2 more                                                              |
+--------------------------------------------------------------------------+
+--[h2 · Web apps · 3]-----------------------------------------------------+
|  ... 3 rows ...                                                          |
+--------------------------------------------------------------------------+
+--[h2 · Add-ons & themes · 2]---------------------------------------------+
|  ... 2 rows ...                                                          |
+--------------------------------------------------------------------------+
+--[h2 · Retired · 5]------------------------------------------------------+
|  [ Graveyard -> ]                                                        |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same single-column footer>                                              |
+--------------------------------------------------------------------------+
```

| # | Semantic tag | Information carried | Visual protagonist | 1440 | 390 |
|---|---|---|---|---|---|
| 1 | `header` | same site-wide | — | 0.05 | 0.09 |
| 2 | `nav[aria-label="Breadcrumb"]` | `Home › Products` | none | 0.04 | 0.05 |
| 3 | `section` + `h1` | index name + 1-sentence catalogue rule ("grouped by delivery form") + count | h1 window | 0.35 | 0.3 |
| 4 | `form[role="search"]` + `aria-live` | filter input + "N of M shown" + Clear | **the input (the page's only focal point)** | 0.12 | 0.12 |
| 5 | `section` + `h2` + `ul`(4) | **Browser extensions**: 4 entries | the 4-row group list | 0.4 | 0.85 |
| 6 | `section` + `h2` + `ul`(3) | **Web apps**: 3 entries | the 3-row group list | 0.3 | 0.7 |
| 7 | `section` + `h2` + `ul`(2) | **Add-ons & themes**: 2 entries | the 2-row group list | 0.25 | 0.55 |
| 8 | `section` + `h2` | "N retired" + `Graveyard →` | none | 0.15 | 0.15 |
| 9 | `footer` | — | none | 0.33 | 0.5 |

**A list, not a grid.** The index page's job is "compare", so one product per row (icon 28 + name + one-sentence description + platform + `→`) lets the eye scan vertically; the homepage matrix is the grid, and its job is "browse". Two pages, two layouts — that is precisely why each of them exists.

Grouping is by **delivery form** (where it installs), not by industry label: Browser extensions answer Chrome, Web apps answer "open it in a browser and it works", Add-ons & themes answer "install it into another app". Within a group, order is `released` descending; the group name itself is an `h2`, so the index uses a real heading hierarchy (`h1 → h2 → h3`) rather than one faked with type size.

The two group orders follow **count**, not recency: the largest group comes first, because it is the most likely to be the category the visitor is looking for.

### 5.3 Product detail template `/products/<slug>/`

**Purpose**: answer "what is this / is it still alive / where do I get it", and give the one perspective only the studio can write. It also satisfies R3's 250-word gate.
**Single primary action**: outbound to the product itself (tier A = store/repo, tier B = its own domain).
**Screen height**: 1440 ≈ 2.5 screens · 390 ≈ 3.6 screens.
**Protagonist**: the 16:10 product window screenshot (tier A) / the "Why it exists" paragraphs (tier B).

```
+--[header]----------------------------------------------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+
+--[nav[aria-label="Breadcrumb"]]------------------------------------------+
| Home › Products › <product>                                              |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[<product name>]-----------------------------------------------+
|                                                                          |
|  <icon>  h1  <product name>                                              |
|          <tagline>            p.tagline, max 90 ch                       |
|                                                                          |
|  [ Live ]  [ Chrome ]   updated <date>                                   |
|                                                                          |
|  [ Get <product> ^ ]        [ <- All products ]                          |
|                                                                          |
|  ^ primary CTA sits after "What it does", no target=_blank               |
|                                                                          |
+--------------------------------------------------------------------------+
+--[figure · 16:10]--------------------------------------------------------+
|                                                                          |
|      +--------------------------------------------+                      |
|      |          <product screenshot>              |                      |
|      |          1200x750, alt text required       |                      |
|      +--------------------------------------------+                      |
|      figcaption: <what the shot shows>                                   |
|                                                                          |
+--------------------------------------------------------------------------+
+--[What it does]--------------------------+  +--[Details]-------------+
|                                          |  |                        |
| <feature 1>                              |  | <dl>                   |
|   one sentence                           |  | Platform  <value>      |
|                                          |  | Price     <value>      |
| <feature 2>                              |  | Status    <value>      |
|   one sentence                           |  | Released  <date>       |
|                                          |  | Updated   <date>       |
| <feature 3>                              |  | Licence   <value>      |
|   one sentence                           |  | Repo      <link> ^     |
|                                          |  |</dl>                   |
+------------------------------------------+  |                        |
                                              +------------------------+
+(o)(o)(o)--[Why it exists]------------------------------------------------+
|                                                                          |
|  <paragraph 1: the problem it was built for>                             |
|  <paragraph 2: what was traded away, and why>                            |
|                                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[What it doesn't do]-------------------------------------------+
|                                                                          |
|  <2-3 honest exclusions, each one line>                                  |
|  ^ this block is the studio POV; no competitor may be named              |
|                                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Related tools]------------------------------------------------+
|  <2-3 sibling cards, same component as the matrix>                       |
+--------------------------------------------------------------------------+
+--[nav[aria-label="Product switcher"] · Dock]-----------------------------+
|                                                                          |
|   [] [] [] [] [] [] [] [] []    [S]                                      |
|         (o)                                                              |
|                                                                          |
|   current: 1.18x + running dot + aria-current="page"                     |
|                                                                          |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same 4-column footer on every page>                                     |
+--------------------------------------------------------------------------+
```

```
+--[header]----------------------------------------------------------------+
| Coryso Studio                                                            |
+--------------------------------------------------------------------------+
+--[nav]-------------------------------------------------------------------+
| Products  Graveyard  Studio  Writing^                                    |
+--------------------------------------------------------------------------+
+--[Breadcrumb]------------------------------------------------------------+
| Home › Products › <product>                                              |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[<product name>]-----------------------------------------------+
|                                                                          |
|  <icon>  h1 <product>                                                    |
|  <tagline>                                                               |
|                                                                          |
|  [Live] [Chrome]                                                         |
|                                                                          |
|  [ Get <product> ^ ]                                                     |
|  [ <- All products ]                                                     |
|                                                                          |
+--------------------------------------------------------------------------+
+--[Details · spec strip]--------------------------------------------------+
|  <platform>   <price>   <status>                                         |
+--------------------------------------------------------------------------+
+--[figure]----------------------------------------------------------------+
|  +----------------------------+                                          |
|  |   <screenshot 16:10>       |                                          |
|  +----------------------------+                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[What it does]-------------------------------------------------+
|  <feature 1>                                                             |
|    one sentence                                                          |
|                                                                          |
|  <feature 2>                                                             |
|    one sentence                                                          |
|                                                                          |
|  <feature 3>                                                             |
|    one sentence                                                          |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Why it exists]------------------------------------------------+
|  <paragraph 1>                                                           |
|  <paragraph 2>                                                           |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[What it doesn't do]-------------------------------------------+
|  <exclusion 1>                                                           |
|  <exclusion 2>                                                           |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Related tools]------------------------------------------------+
|  <2 cards, stacked>                                                      |
+--------------------------------------------------------------------------+
+--[Dock -> 5x2 grid]------------------------------------------------------+
|  [] [] [] [] []                                                          |
|  [] [] [] [] []                                                          |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same single-column footer>                                              |
+--------------------------------------------------------------------------+
```

| # | Semantic tag | Information carried | Visual protagonist | 1440 | 390 |
|---|---|---|---|---|---|
| 1 | `header` | same site-wide | — | 0.05 | 0.09 |
| 2 | `nav[aria-label="Breadcrumb"]` | Home › Products › product name | none | 0.04 | 0.05 |
| 3 | `header` + `h1`, window title bar | icon + product name + `p.tagline` + status chip + platform chip + `updated` | the title bar and its 64px icon | 0.3 | 0.32 |
| 4 | `figure` | 16:10 screenshot + `figcaption` (**R3 item 2**) | **the screenshot (tier A protagonist)** | 0.6 | 0.55 |
| 5 | `section` + `h2` "What it does" | 3 rows: small icon + `h3` + 1 sentence; **the single primary CTA follows immediately after** | the 3 `h3`s | 0.5 | 0.6 |
| 6 | `aside` "Details" | `<dl>`: platform / price / status / released / updated / licence / repo | none (a definition table) | same height as 5 | collapses to a horizontal spec strip |
| 7 | `section` + `h2` "Why it exists" | 2 paragraphs: origin and trade-offs (tier B puts it early, tier A late) | **tier B protagonist** | 0.4 | 0.35 |
| 8 | `section` + `h2` "What it doesn't do" | 2–3 honest exclusions | none | 0.3 | 0.3 |
| 9 | `section` + `h2` "Related tools" | 2–3 sibling products (same `kind` first) | none | 0.2 | 0.3 |
| 10 | `nav[aria-label="Product switcher"]` | **Dock**: 9 + 1 icons, current item 1.18× + indicator dot | the Dock shelf | 0.22 | 0.25 (becomes a 5×2 grid) |
| 11 | `footer` | — | none | 0.33 | 0.5 |

The `h2` set adopts W3 §3.4's five blocks and keeps this ticket's "Why it exists" (W3's "How it works" merges into What it does, because the 3 feature rows are exactly that):
**What it does → Details → Why it exists → What it doesn't do → Related tools**. Tier A moves Details later; tier B lifts Why it exists to directly after What it does. One template, order decided by `tier`.

Block 6 is two columns at 44/26 on ≥1024; below 768 Details becomes a three-cell horizontal spec strip under the h1 (platform · price · status), because "can I install it here" is the fact this page most needs up front and should not sink to the bottom of the page.

The primary CTA (`Get <product> ^`) must sit **after the h2 What it does** and must not sit in the hero above the content — because R3 requires the first screen to give value (body copy) before asking the visitor to leave. No `target="_blank"`.

### 5.4 Graveyard `/graveyard/`

**Purpose**: trade a public display of failure for credibility; at the same time give the 5 old project names a deep-linkable entity.
**Single primary action**: `See what's alive →` (`/products/`).
**Screen height**: 1440 ≈ 1.5 screens · 390 ≈ 2.2 screens.
**Protagonist**: the tombstones' arched outline (the site's only non-rectangular container).

```
+--[header]----------------------------------------------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+
+--[nav[aria-label="Breadcrumb"]]------------------------------------------+
| Home › Graveyard                                                         |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Graveyard]----------------------------------------------------+
|                                                                          |
|  h1    Graveyard                                                         |
|                                                                          |
|  p.lede <what this page is> · <why keep it> · <N> projects               |
|                                                                          |
+--------------------------------------------------------------------------+
+--[h2 · About this place]-------------------------------------------------+
|  <one paragraph: why the failures are kept in public>                    |
+--------------------------------------------------------------------------+
+--[h2 · The departed]-----------------------------------------------------+
|                                                                          |
|  .--------.      .--------.      .--------.                              |
| /          \    /          \    /          \                             |
|| <name>     |  | <name>     |  | <name>     |                            |
|| <desc>     |  | <desc>     |  | <desc>     |                            |
|| <epitaph>  |  | <epitaph>  |  | <epitaph>  |                            |
|+------------+  +------------+  +------------+                            |
|                                                                          |
|  .--------.      .--------.                                              |
| /          \    /          \                                             |
|| <name>     |  | <name>     |                                            |
|| <desc>     |  | <desc>     |                                            |
|| <epitaph>  |  | <epitaph>  |                                            |
|+------------+  +------------+                                            |
|                                                                          |
|  each article has h3 + id: #oregex #oh-my-nav #z-lib-one ...             |
|                                                                          |
+--------------------------------------------------------------------------+
+--[h2 · What we learned]--------------------------------------------------+
|  <2-3 one-line lessons, each linked from a tombstone>                    |
|                                                                          |
|  [ See what's alive -> ]                          <- /products/          |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same 4-column footer on every page>                                     |
+--------------------------------------------------------------------------+
```

```
+--[header]----------------------------------------------------------------+
| Coryso Studio                                                            |
+--------------------------------------------------------------------------+
+--[nav]-------------------------------------------------------------------+
| Products  Graveyard  Studio  Writing^                                    |
+--------------------------------------------------------------------------+
+--[Breadcrumb]------------------------------------------------------------+
| Home › Graveyard                                                         |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Graveyard]----------------------------------------------------+
|                                                                          |
|  h1  Graveyard                                                           |
|  p.lede <what/why> · <N>                                                 |
|                                                                          |
+--------------------------------------------------------------------------+
+--[About this place]------------------------------------------------------+
|  <one paragraph>                                                         |
+--------------------------------------------------------------------------+
+--[The departed]----------------------------------------------------------+
|                                                                          |
|    .--------.                                                            |
|   /          \                                                           |
|  | <name>     |                                                          |
|  | <desc>     |                                                          |
|  | <epitaph>  |                                                          |
|  +------------+                                                          |
|                                                                          |
|    .--------.                                                            |
|   /          \                                                           |
|  | <name>     |                                                          |
|  | <desc>     |                                                          |
|  | <epitaph>  |                                                          |
|  +------------+                                                          |
|  ...x5, 1 column                                                         |
|                                                                          |
+--------------------------------------------------------------------------+
+--[What we learned]-------------------------------------------------------+
|  <lesson 1>                                                              |
|  <lesson 2>                                                              |
|                                                                          |
|  [ See what's alive -> ]                                                 |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same single-column footer>                                              |
+--------------------------------------------------------------------------+
```

| # | Semantic tag | Information carried | Visual protagonist | 1440 | 390 |
|---|---|---|---|---|---|
| 1 | `header` | same site-wide | — | 0.05 | 0.09 |
| 2 | `nav[aria-label="Breadcrumb"]` | `Home › Graveyard` | none | 0.04 | 0.05 |
| 3 | `section` + `h1`, window | page name + `p.lede` (what this is, why it is kept) + count | h1 window | 0.3 | 0.3 |
| 4 | `section` + `h2` "About this place" | 1 paragraph: why the failures are public | none | 0.2 | 0.25 |
| 5 | `section` + `h2` + 5×`article[id]` | each tombstone: `h3` name, description, epitaph, optional archive link | **the arched tombstones** | 0.6 | 1.1 |
| 6 | `section` + `h2` "What we learned" | 2–3 one-line lessons + `See what's alive →` | none | 0.3 | 0.45 |
| 7 | `footer` | — | none | 0.33 | 0.5 |

Every tombstone carries an `id` (`#oregex`, `#oh-my-nav`…), and no tombstone gets its own page — five dead products each holding a URL would dilute the crawl budget, while an anchor already satisfies the need to "cite one specific thing". **No timeline and no year scale between tombstones**: the data holds no trustworthy launch/shutdown dates, so inventing one would be fabrication (W3 §3.5 agrees: if you can't make it up, don't add it).
"What we learned" is this page's exit, not decoration: it pushes the visitor forward from "I have seen death" to `/products/`, keeping the page from becoming a dead end that only provokes a sigh.

### 5.5 Studio `/studio`

**Purpose**: answer "who is this / why trust them / how to get in touch", and carry the identity information the homepage cannot hold.
**Single primary action**: mailto.
**Screen height**: 1440 ≈ 1.5 screens · 390 ≈ 2.2 screens.
**Protagonist**: the email gel button.

```
+--[header]----------------------------------------------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+
+--[nav[aria-label="Breadcrumb"]]------------------------------------------+
| Home › Studio                                                            |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Studio]-------------------------------------------------------+
|                                                                          |
|  h1    Coryso Studio — <one-line category definition>                    |
|                                                                          |
|  p.lede <who> · <since when> · <where>                                   |
|                                                                          |
|  <year founded> · <N> live · <N> retired · <city, ST>                    |
|                                                                          |
+--------------------------------------------------------------------------+
+--[How we build]----------------------------------------------------------+
|  h2 <claim 1>                                                            |
|  <one paragraph, <=120 words>                                            |
|                                                                          |
|  h2 <claim 2>                                                            |
|  <one paragraph, <=120 words>                                            |
|                                                                          |
|  h2 <claim 3>                                                            |
|  <one paragraph, <=120 words>                                            |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Contact · id="contact"]---------------------------------------+
|                                                                          |
|  [ hi@coryso.com ]                                                       |
|                                                                          |
|  <one line: what to send / what not to send>                             |
|                                                                          |
|  Coryso LLC · <registered address>                                       |
|  rokcso.com ^   GitHub ^   X ^                                           |
|                                                                          |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same 4-column footer on every page>                                     |
+--------------------------------------------------------------------------+
```

```
+--[header]----------------------------------------------------------------+
| Coryso Studio                                                            |
+--------------------------------------------------------------------------+
+--[nav]-------------------------------------------------------------------+
| Products  Graveyard  Studio  Writing^                                    |
+--------------------------------------------------------------------------+
+--[Breadcrumb]------------------------------------------------------------+
| Home › Studio                                                            |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Studio]-------------------------------------------------------+
|                                                                          |
|  h1  Coryso Studio —                                                     |
|      <category def>                                                      |
|  p.lede <who> · <since> · <where>                                        |
|                                                                          |
|  <N> live · <N> retired                                                  |
|                                                                          |
+--------------------------------------------------------------------------+
+--[How we build]----------------------------------------------------------+
|  h2 <claim 1>                                                            |
|  <paragraph>                                                             |
|                                                                          |
|  h2 <claim 2>                                                            |
|  <paragraph>                                                             |
|                                                                          |
|  h2 <claim 3>                                                            |
|  <paragraph>                                                             |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Contact]------------------------------------------------------+
|  [ hi@coryso.com ]                                                       |
|  <one line>                                                              |
|  Coryso LLC · <address>                                                  |
|  rokcso.com ^  GitHub ^  X ^                                             |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same single-column footer>                                              |
+--------------------------------------------------------------------------+
```

| # | Semantic tag | Information carried | Visual protagonist | 1440 | 390 |
|---|---|---|---|---|---|
| 1 | `header` | same site-wide | — | 0.05 | 0.09 |
| 2 | `nav[aria-label="Breadcrumb"]` | `Home › Studio` | none | 0.04 | 0.05 |
| 3 | `section` + `h1` | studio name + category definition + 4 facts (founded / shipping / retired / located) | h1 window | 0.4 | 0.38 |
| 4 | `section` + `h2` + 3×`h3` | "How we build", 3 items (the full version of homepage block 5, each ≤ 120 words) | none | 0.6 | 0.75 |
| 5 | `section` + `h2`, `id="contact"` | email primary button + 3 off-site identities + entity name and registered address | **the email button** | 0.4 | 0.45 |
| 6 | `footer` | — | none | 0.33 | 0.5 |

Homepage block 5 and this page are in a "summary / full text" relationship, not a duplicate: 1 sentence each on the homepage, 1 paragraph each here. This is the only cross-page content reuse the design permits.

### 5.6 Legal template `/privacy/`, `/terms/`

**Purpose**: compliance, and honouring the "we collect nothing" promise the privacy page itself makes (which is why no analytics script and no cookie banner are allowed here).
**Single primary action**: none. Exit = the first footer column.
**Screen height**: privacy ≈ 1.4 screens · terms ≈ 2.0 screens · 390 respectively ≈ 2.4 / 3.4 screens.
**Protagonist**: none — this is a reading area, B-style restraint (no gradients, 1px hard rules, readable type size).

```
+--[header]----------------------------------------------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+
+--[nav[aria-label="Breadcrumb"]]------------------------------------------+
| Home › Privacy                                                           |
+--------------------------------------------------------------------------+
         +(o)(o)(o)--[Privacy Policy]---------------------------------+
         |                                                            |
         |  h1   Privacy Policy                                       |
         |  p.last-updated <time>2025-10-23</time>                    |
         |                                                            |
         |  ----------------------------------------------            |
         |                                                            |
         |  h2#our-approach  <section heading>                        |
         |  <paragraph — max width 68ch>                              |
         |  <paragraph>                                               |
         |                                                            |
         |  ----------------------------------------------            |
         |                                                            |
         |  h2#local-storage  <section heading>                       |
         |  <paragraph>                                               |
         |                                                            |
         |  ... 7 sections (terms: 12)                                |
         |      separated by 1px rules, NOT one window per section    |
         |      every h2 carries an id for deep links                 |
         |                                                            |
         +------------------------------------------------------------+
         ^ window 760px wide, centred; body column <=68ch
+--[footer]----------------------------------------------------------------+
| <same 4-column footer on every page>                                     |
+--------------------------------------------------------------------------+
```

```
+--[header]----------------------------------------------------------------+
| Coryso Studio                                                            |
+--------------------------------------------------------------------------+
+--[nav]-------------------------------------------------------------------+
| Products  Graveyard  Studio  Writing^                                    |
+--------------------------------------------------------------------------+
+--[Breadcrumb]------------------------------------------------------------+
| Home › Privacy                                                           |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Privacy Policy]-----------------------------------------------+
|                                                                          |
|  h1  Privacy Policy                                                      |
|  p.last-updated <date>                                                   |
|                                                                          |
|  --------------------------------                                        |
|                                                                          |
|  h2#our-approach  <heading>                                              |
|  <paragraph, full width>                                                 |
|                                                                          |
|  --------------------------------                                        |
|                                                                          |
|  h2#local-storage  <heading>                                             |
|  <paragraph>                                                             |
|                                                                          |
|  ... 7 sections                                                          |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same single-column footer>                                              |
+--------------------------------------------------------------------------+
```

| # | Semantic tag | Information carried | Visual protagonist | 1440 | 390 |
|---|---|---|---|---|---|
| 1 | `header` | same site-wide | — | 0.05 | 0.09 |
| 2 | `nav[aria-label="Breadcrumb"]` | `Home › Privacy` | none | 0.04 | 0.05 |
| 3 | `h1` + `time` inside `header` | document name + `Last updated` | none | 0.2 | 0.22 |
| 4 | N×`section` + `h2[id]` inside `main` | 7 / 12 clause sections, `h2`s separated by 1px rules; each `h2` carries an `id` for in-page deep links | none | 1.1 / 1.7 | 2.1 / 3.1 |
| 5 | `footer` | — | none | 0.33 | 0.5 |

**The two legal pages use 1 window, not one window per section.** This is a deliberate exception to "wrap every content block in a window" (see §10): a legal document is one object, splitting it into N windows pretends it is N independent objects, and N title bars would overpower the body. The body column inside the window is 760px (≈68ch) wide and the window itself narrows to 760px and centres — 16px body copy at 1180px would run to 140ch, which is unreadable.
Every `h2` carries an `id` (a W3 §3.6 requirement, for "jump to section" deep links), but **there is no in-page TOC**: the terms page is 12 sections over 2 screens, and a TOC's navigational gain is less than its own height. Legal pages get no `aside` and no marketing CTA.

### 5.7 404

**Purpose**: rescue a wrong turn back to the product index.
**Single primary action**: go to `/products`.
**Screen height**: 1440 ≈ 0.8 screens · 390 ≈ 1.2 screens.
**Protagonist**: the `h1` and the 9 quick icons.

```
+--[header]----------------------------------------------------------------+
| Coryso Studio  | Products  Graveyard  Studio  Writing^   ( Say hi )      |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Page not found]-----------------------------------------------+
|                                                                          |
|  h1    <one line: this page does not exist>                              |
|                                                                          |
|  <one line: what probably happened>                                      |
|                                                                          |
|  [ Browse all products -> ]        [ Go home ]                           |
|                                                                          |
+--------------------------------------------------------------------------+
+--[h2 · Everything we ship]-----------------------------------------------+
|  anchored on the same 9 products as /products/:                          |
|                                                                          |
|  [ic] outlast.ing   [ic] BlueNoise   [ic] FoldLink   [ic] Shipstry       |
|  [ic] Arclet Copier [ic] Nookmark    [ic] Feishu ... [ic] Hugo ...       |
|  [ic] AttriKit                                                           |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same 4-column footer on every page>                                     |
+--------------------------------------------------------------------------+
```

```
+--[header]----------------------------------------------------------------+
| Coryso Studio                                                            |
+--------------------------------------------------------------------------+
+--[nav]-------------------------------------------------------------------+
| Products  Graveyard  Studio  Writing^                                    |
+--------------------------------------------------------------------------+
+(o)(o)(o)--[Page not found]-----------------------------------------------+
|                                                                          |
|  h1 <one line>                                                           |
|  <one line>                                                              |
|                                                                          |
|  [ Browse all products -> ]                                              |
|  [ Go home ]                                                             |
|                                                                          |
+--------------------------------------------------------------------------+
+--[Everything we ship]----------------------------------------------------+
|  [ic] outlast.ing    [ic] BlueNoise                                      |
|  [ic] FoldLink       [ic] Shipstry                                       |
|  ... 5 more                                                              |
+--------------------------------------------------------------------------+
+--[footer]----------------------------------------------------------------+
| <same single-column footer>                                              |
+--------------------------------------------------------------------------+
```

| # | Semantic tag | Information carried | Visual protagonist | 1440 | 390 |
|---|---|---|---|---|---|
| 1 | `header` | same site-wide (this page needs navigation most of all) | — | 0.05 | 0.09 |
| 2 | `section` + `h1` | one sentence + primary button + secondary home button | the primary button | 0.45 | 0.5 |
| 3 | `section` + `h2` + `ul` | every product's icon + name (no descriptions), including the three exits W3 §3.7 requires: Home / Products / Graveyard | the icon grid | 0.3 | 0.6 |
| 4 | `footer` | — | none | 0.33 | 0.5 |

**It does not display "the address you requested was…"**: that would need JS reading `location`, and it buys nothing — the address bar already shows it. `/products/` is the only page on the site that loads JS, and 404 does not break that rule for this.

### 5.8 Heading slot semantics

No copy is written here; this only fixes what each position carries.

| URL | `<title>` slots | `h1` slots | deck / `p.lede` slots | `h2` slot set |
|---|---|---|---|---|
| `/` | studio name + category definition (≤60 characters) | studio name + one-sentence category definition | what we make + for whom + since when (≤140 characters) | Latest · Products · How we build · Graveyard · Writing · Contact |
| `/products/` | product index + count + studio name | product index name + catalogue rule | one sentence: N shipping in total, grouped by delivery form | the 3 form group names · Retired |
| `/products/<slug>/` | product name + one-line positioning + studio name | product name | `p.tagline` (≤90 characters, not a heading) | What it does · Details · Why it exists · What it doesn't do · Related tools |
| `/graveyard/` | retired projects + count + studio name | page name | `p.lede`: what this is, why it is kept | About this place · The departed · What we learned |
| `/studio/` | studio name + the "about" intent word | studio name + one-sentence category definition | `p.lede`: what we do + since when + where | How we build · Contact |
| `/privacy/` | document name + studio name | document name | `Last updated` + `<time>` | each clause section heading (≤4 words) |
| `/terms/` | same as above | same as above | same as above | same as above |
| `/404` | "Not found" + studio name | one sentence acknowledging the wrong turn | none | Everything we ship |

Every page's `<title>` must satisfy: ① contains the studio name; ② contains no pile-up of separators (do not join three or more fragments with ` | `); ③ does not repeat the first 30 characters of any other page.

---

## 6. Homepage narrative (8 sections)

| # | Section | The one sentence the visitor must believe | 1440 screens | Note |
|---|---|---|---|---|
| 1 | Status ribbon | "this studio is still moving" | 0.04 | 32px full-width band, carries a date. The date is its entire source of credibility — a "NEW" with no date is decoration |
| 2 | Identity window | "this is a studio that makes products, not one that takes contract work" | 0.9 | **the Aqua material's debut section** ↓ |
| 3 | Product matrix | "9 things are running and I can pick one at a glance" | 1.8 | protagonist of the page, the only block taller than 1 screen |
| 4 | How we build | "their trade-offs match my taste" | 0.7 | 3 items, 1 sentence each. Today's Philosophy is 3 paragraphs; compress to 3 sentences |
| 5 | Graveyard miniature | "they dare to display their failures, so the claims about what's alive are believable too" | 0.6 | 3 tombstones + 1 exit. The cheapest credibility asset on the site |
| 6 | Writing | "there is a real person who writes behind this" | 0.5 | 3 off-site links + dates. No page (§2.2 Q3) |
| 7 | Contact | "I can email a specific person right now" | 0.4 | email gel button |
| 8 | Footer | "everything the site holds is here, I don't have to guess" | 0.33 | the terminus of the site's IA |

**The Aqua material's showcase section = section 2.** Three things appear on it at once, and all three appear first here and only here:
- **window frame + traffic lights** — the h1 is wrapped in an Aqua window, and the title bar carries the metaphor "this is document number 0";
- **gel buttons** — `Browse N products →` is the blue glass primary, `Say hi` the grey glass secondary;
- **pinstripe floor** — the window floats on a 1px fine-stripe background.

The Dock does **not** debut in this section (it lives on `/products/<slug>/`). That is a deliberate trade-off: the homepage already has the product matrix, the Dock is the same list rendered a second way, and putting both on one page tells it twice (§4.6).

The shared constraint on sections 4–7: **each section makes exactly one claim**. Today's homepage About + Philosophy is 5 paragraphs of lyricism holding down the space of 2 screens with no verifiable statement in them; compressed to 4 sections, the product matrix has the room to be the protagonist.

**Premises and risks of this narrative**: section 2 puts "studio identity" on the first screen, and only section 3 delivers the product matrix. That order assumes the site's purpose is "product acquisition". If the author answers charter §9.3 with "the studio takes client work / provides endorsement", the first screen's protagonist should become "what we're working on + how to reach us", the product matrix demoted to the second screen — and that would force the 8 sections here to be re-ordered (see OPEN-4).

---

## 7. Interaction inventory

**Conclusion up front: one JS file site-wide, loaded only on `/products/`; no interaction is marked "required".**
JS's only job is the client-side filtering R5 specifies. With JS off: the input does not render (`<html class="no-js">` plus a one-line inline script in the head that strips the class, `.no-js .aq-search { display: none }`), and the full product list stays readable. So the hard constraint in §3 — "the site is fully usable with JS disabled" — holds, and the site still needs no JS in order to be read.
Decision rule: if an interaction needs JS, first ask "is this something a link could do". Of the 19 items, 9 are link navigations, 7 are carried by CSS state or media queries, 3 by HTML attributes and image `alt`; only item 19 (filtering) needs JS, and it is progressive enhancement rather than a requirement.

| # | Interaction | Trigger | Feedback | JS level |
|---|---|---|---|---|
| 1 | Primary nav navigation | click / Enter / Tab+Enter | page loads, the selected segment turns black glass | none |
| 2 | Current-area marking | page load | `aria-current` + black glass segment | none |
| 3 | Breadcrumb backtracking | click an ancestor item | page loads | none |
| 4 | Product entry → detail | click the product name (the `<a>` inside the `<h3>`), or the card's pseudo-element extending the hit area | page loads | none |
| 5 | Product entry hover | pointer enters | 1px lift + border changes to `--aq-border-control` | none (CSS) |
| 6 | Product entry keyboard focus | Tab | **2px `--aq-focus-ring` outline + 4px `--aq-focus-halo` + 1px dark separation ring** (§11.2 correction 3) | none (CSS) |
| 7 | Gel primary button | hover / `:active` | highlight shifts 1px + inner shadow deepens | none (CSS) |
| 8 | Outbound primary action | click | leaves in the same tab (**no** `target="_blank"`); `rel="noopener"` | none |
| 9 | Dock product switch | click an icon | page loads (internal detail page) | none |
| 10 | Dock current item | page load | 1.18× + indicator dot below + `aria-current="page"` | none |
| 11 | Dock single-item zoom | `:hover` / `:focus-visible` | that item `scale(1.12)`, neighbours unmoved; static under reduced-motion | none (CSS) |
| 12 | Status ribbon internal link | click | page loads | none |
| 13 | Email action | click | the operating system's mail client | none (static `mailto:`) |
| 14 | Tombstone anchor deep link | click an external `#id` link | scrolls to that tombstone + `:target` highlight | none (CSS) |
| 15 | Legal page section deep link | click `#section` | scrolls to that `h2` | none (CSS) |
| 16 | Back to top | click the footer's `Back to top` | scrolls to `#top` | none (anchor) |
| 17 | Graphite dark | system preference changes | site-wide token switch | none (`prefers-color-scheme`) |
| 18 | Icon load failure | image 404 | CSS gradient fill on a fixed-size chip + `alt` text | none (CSS fill + alt) |
| 19 | **Product filtering** | typing in the `/products/` input | non-matching entries get `hidden`, `aria-live="polite"` announces "N of M shown" | **progressive enhancement** |

Hard rules for item 19 (R5):
- Does not change the URL, does not write `history`, does not emit `SearchAction`, does not build `/search/`. W1 §5.6's `<form action="/search/" method="get">` conflicts with this; see §10 C6.
- Filtering affects display only (the `hidden` attribute) and never removes nodes from the DOM: otherwise the product set Googlebot sees would change with state.
- When there are no results, group headings are not hidden; the whole block is replaced by an empty-state row (see §8).

Three global behaviour constraints:

- **No scroll animation, no entrance animation, no parallax, no scroll hijacking.** `scroll-behavior: smooth` applies only under `prefers-reduced-motion: no-preference`.
- **No sticky header.** The 6-screen homepage solves going back with the footer's full IA plus `Back to top`.
- **No theme toggle.** Graphite is driven by system preference.

---

## 8. State design

| State | Will it occur | Copy position | Handling |
|---|---|---|---|
| **Loading** | **No** | — | All content is pre-rendered. No skeleton, no spinner: a statically pre-rendered page has no client-side loading phase |
| **Empty list · products** | No | — | If the passed set is empty, `/products/` is not published, and the tab and the footer column are hidden too. Rendering a "No products yet" shell is forbidden |
| **Empty list · tombstones** | Possible (once everything is retired) | the tombstone grid position, 1 centred line | "The graveyard is empty." + 1 sentence of "here's hoping it stays that way" + the primary button repointed at `/products/`. **Must not** leave an empty container behind |
| **Empty list · related products** | Possible (when there is only 1 product) | the Related tools block is not rendered at all | No heading, no "Coming soon" |
| **No search results** | **Yes** (R5 filtering) | below the search box, in the former group area | Three lines: "Nothing matches "<term>"." + one sentence of "try a shorter keyword or a platform name" + a `[Clear filter]` button. **Do not hide the search box** (otherwise the term cannot be changed), and do not write the empty state in a 404 voice. With no results, group headings are hidden along with their whole group, leaving no empty `h2` |
| **Results** | Yes (the normal case) | to the right of the search box, `aria-live="polite"` | "N of M shown". The number is the only thing that needs announcing; group changes are not announced (otherwise a screen reader reads a long block on every keystroke) |
| **Image failure** | Possible | the icon slot | fixed 44×44 chip + CSS gradient fill + `alt` text. The layout must not collapse |
| **No JS** | Yes (crawlers, script blockers, old browsers) | — | the search box does not render (hidden by `.no-js`), the full list renders as usual. **This is the proof that core content is independent of JS** |
| **404** | Yes | the `/404` page's `h1` | one sentence of acknowledgement + `Browse all products` primary button + icon grid + site-wide nav. The HTTP status must be 404; a soft 404 served with status 200 is not allowed |
| **5xx / hosting failure** | Yes | the host's page | Not controllable, not designed. But `robots.txt` and `sitemap.xml` must be reachable at the static layer |
| **Legal page missing `Last updated`** | No | — | That field is part of the publish gate; if it is missing the page is not published |

All state copy lands in **the same position**: inside that block's content area, on the first line below the window's title bar. No toasts and no modals are allowed; only the search state is written by JS, and what it writes is the text node of a container that already exists.

---

## 9. Responsive strategy

Four breakpoints, each doing exactly one thing: giving up one kind of density.

| Breakpoint | Container | Product grid | Product detail | Footer | **Gives up** | **Keeps** |
|---|---|---|---|---|---|---|
| **≥ 1280** (1440 baseline) | 1180 centred | 3 columns, card 383×168 | 44/26 two columns | 4 columns | nothing | everything: screenshot, Facts sidebar, Dock shelf, 2-line description |
| **1024–1279** | 960 centred | 3 columns, card 309×168 | 44/26 two columns | 4 columns | the homepage hero's generous whitespace (40→28px) | 3-column grid, sidebar, Dock, 2-line description |
| **768–1023** | fluid, 24px edge | **2 columns**, card 352–480×160 | **1 column**; Facts → a three-cell spec strip under the h1 | 2 columns | side-by-side body/sidebar, 4-column footer, the card's 2nd description line | screenshot, group headings, chips, breadcrumb, 1-line description |
| **≤ 767** (390 baseline) | fluid, 16px edge | **1 column**, icon 44 + 1-line name + 2-line description | 1 column; screenshot 16:10 full width; Dock → **5×2 icon grid** | single column stacked, column headings keep their order | card hover state (no hover), any two-column layout, the Dock's shelf metaphor, the top Say hi button | all 9 products, all 5 tombstones, the breadcrumb, all text |

Both ends (1440 / 390) are wireframed in §5; the two middle steps are structural interpolation and are not drawn separately.

**Three hard rules**

1. **Do not hide body copy with `display: none`.** Google's mobile-first index renders the page at 390; hiding descriptions at ≤767 means the body copy drops out of the index. To compress, use `-webkit-line-clamp` (the text stays in the DOM and stays partly visible); to reflow, change the layout. This rule is why the ≤767 product grid is **1 column** rather than "2 columns of icons + no description" — the latter saves 4 screens but costs 9 descriptions in the index.
2. **No hamburger drawer.** 4 tabs fit on one 390 row; a drawer hides 100% of the navigation to buy back 36px, and still pays the focus-trap cost (§4.7).
3. **No horizontal scroll containers.** Nav, Dock and group grids show no `overflow-x: auto` at any breakpoint — scroll affordances are invisible on touch, which amounts to randomly losing an item. If it doesn't fit, reflow or change the column count.

Breakpoints stack one-way with `min-width` (`640 / 768 / 1024 / 1280`), not with a `max-width` override chain, so no undefined range opens up between the four steps.

4. **Layout does not depend on font metrics (R7 / §11.3 OPEN-1).** Every chrome height (header 44/36, ribbon 32, tab segment, gel button, search box 26) is written in absolute px and paired with an absolute `line-height`; no `width` may hug the text width (tab segments divide equally, buttons take their width from `padding`). The layout must not shift when the font stack degrades to Tahoma / Segoe UI — this is the only IA-level consequence of R7's "the period feel comes from material, not from letterforms".

---

## 10. Conflicts with the charter

**C1 · "Every content block is wrapped in an Aqua window" (argument 2) is broken on the legal pages.**
`/privacy/` (7 sections) and `/terms/` (12 sections) carry the whole text in 1 window, with sections separated by 1px rules, not one window per section. Reason: a legal document is one object; 19 title bars would make the reader think there are 19 independent matters and would squeeze the body into secondary information. Charter §4's layering principle — "shell in A, reading area in B" — outranks argument 2 here. If the Lead demands strict consistency, it is argument 2's scope of application that needs rewriting, not this page.

**C2 · "JS does enhancement (Dock interaction, search filtering, progressive animation)" (hard-constraint table) shrinks in this design to a single item.**
The charter permits three classes of JS enhancement; this design uses one: the search filtering R5 requires (one file, one page). Dock zoom becomes pure CSS, and progressive animation is removed by the "no scroll animation" principle and by `prefers-reduced-motion`. This is a **narrowing** of the charter's permission rather than a violation, but the Lead needs to confirm acceptance of the "no animation" cost.

**C4 · The primary nav's item set does not match W1 §5.4.**
W1's tab bar is `Home / Products / Graveyard / About / Contact` (5 tabs, `/about/`, `/contact/`); this design is wordmark + `Products / Graveyard / Studio / Writing^` + a right-slot `Say hi` (`/studio/`, no `/about/`, no `/contact/`).
Both satisfy "≤ 5". This design is kept for these reasons: ① W1's `Home` tab duplicates the wordmark exactly (two entrances pointing at `/`), consuming one of the slots; ② splitting `/about/` and `/contact/` into two pages would leave "who we are" and "how to reach us" with one screen of content each, whereas merging them into `/studio/` reaches the same non-thin-page standard as R3.
If the Lead chooses the W1 version, three things must change together: the sitemap (two more URLs), the breadcrumbs, and footer column 2.

**C5 · The Dock's default behaviour differs from W1 §5.14, and the link target is inconsistent.**
W1: `position: sticky; bottom: 0`; `<a href="https://shipstry.com/">` (external); `aria-label="Products"`.
This design: not bottom-pinned; `<a href="/products/shipstry/">` (internal); `aria-label="Product switcher"`.
Reason: ① the detail pages R3 creates need internal-link sources, and a row of outbound links would leave all 9 detail pages reachable only from the homepage and the index; ② a bottom-pinned Dock permanently consumes 76px on mobile and duplicates the footer; ③ two `<nav>`s both named "Products" would produce duplicate names in a screen reader's landmark list (the main tab bar is already named Primary; renaming the Dock to switcher is what makes them distinguishable).
W1 needs to confirm: with sticky switched off, does `--aq-dock-h`'s vertical breathing room still hold? (This design assumes it does.)

**C6 · W1 §5.6's search box violates R5.**
W1 writes `<form class="aq-search" role="search" action="/search/" method="get">` and carries a `<button type="submit">Search</button>`. R5 is explicit: pure client-side filtering, no URL produced, no `/search/`.
This design changes it to: `<form role="search">` (no `action`, no `method`) + `<input type="search">` + no submit button (Enter does not submit; the `submit` event is `preventDefault`ed). W1's visual spec (26 tall, 200/240 wide, L2 well-colour fill) is kept in full; only the form behaviour is removed.

**C3 · "The Dock is a product switcher / quick access" (argument 3) is confined to product detail pages only.**
The charter does not specify where the Dock appears. This design narrows it from "potential global control" to "scoped secondary navigation", because on the homepage it would duplicate the same list as the product matrix. If the Lead requires the Dock on the homepage's first screen, then whether the homepage matrix gives way has to be decided at the same time — the two cannot share a screen.

---

## 11. OPEN

**OPEN-1 · Where the Dock debuts.**
This design puts the Dock only at the foot of `/products/<slug>/`, at the cost of hiding the most recognisable control from a first homepage visit (it takes one click to reach it). That is what "don't duplicate the product matrix" buys. If the Lead rates the Dock's brand value above the rule "don't tell the same list twice", two decisions are needed: whether the homepage hero carries a quick-jump Dock of no more than 4 items, and whether the homepage matrix then degrades to a single "see all products" entrance. Both must be answered together, otherwise the homepage ships two product lists.

**OPEN-2 · Are R2's `/privacy/` `/terms/` "slash only" or "slug changed as well"?**
The canonical URL list R2 gives writes `/privacy/` and `/terms/`, while the status quo is `/privacy-policy` and `/terms-of-service`. This file follows the literal reading: change the slug, pay two 301s (§3.3).
If the Lead's intent was only to normalize trailing slashes without changing slugs, the correct form is `/privacy-policy/` and `/terms-of-service/`, and the migration cost drops to zero 301s. The delta between the two readings is exactly the two rows in the §3.3 table. I follow the literal reading because R2 states explicitly "no exceptions" and "changing this decision = a site-wide rewrite of canonical + sitemap + internal links + JSON-LD `@id`" — it has already priced a URL change as an acceptable whole-package cost.

**OPEN-3 · Should "studio" be a standalone page?**
This design rules that `/studio/` should exist (the homepage has to keep "one protagonist", and About + Philosophy + Contact together run about 2 screens, which would dilute the product matrix if they stayed). But that call rests on a content premise: this page has more to say than the existing 5 paragraphs (About 2 + Philosophy 3 + Contact 1). If the author can actually supply no more than 300 words, `/studio/` becomes a thin page, and the correct move then is to fold "How we build" back into the homepage and make Contact a footer anchor, rather than propping up a page. Only the author can confirm this premise (charter §9.1).

**OPEN-4 · The homepage's first-screen protagonist depends on the site's purpose (charter §9.3).**
This design's section 2 (Identity window) puts "studio identity" on the first screen, and only section 3 delivers the product matrix. That is inferred from current-site facts (self-built products dominate, no service pricing).
If the author answers that the site's purpose is "the studio takes client work / provides endorsement", the first screen's protagonist should become "what we're working on + how to reach us", the product matrix demoted to the second screen, and the email CTA lifted to screen 1 — which would force §6's narrative to be re-ordered and §5.1's wireframe to be redrawn. This ticket does not pre-build a second version, because two narratives would weaken each other.

**OPEN-5 · The actual number of detail pages is 0–9, not 9.**
Once R3 turns the gate into a hard condition, how many pages can ship depends entirely on whether the author can supply 9 sets of "≥250 words + a real screenshot". That number feeds back into: the height of footer column 1, whether the Dock still has 9 icons (below 4 the Dock does not hold up and should degrade to "Related tools"), and whether the homepage matrix needs 3 columns (below 4 products, 2 is more sensible). This file lays out nine, but at implementation these count-sensitive points must be driven by build-time data, not hard-coded.

---

*This file describes only information architecture, wireframes and interaction behaviour. Visual tokens and component pixel specs are in W1 (`10-visual-language.md`), with one `--aq-*` as the sole authority; the exact wording of title/description, structured data and crawl strategy are in W3 (`30-seo-a11y.md`).*
