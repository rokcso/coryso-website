# W6 · Copy final: Coryso Studio

> Status: final, paste-ready. Scope: this file only.
> Upstream: `00-brief.md` (charter), `99-design-spec.md` (rulings), `20-ia-wireframes.md` §5.8 + §6 (slots).
> **Voice baseline**: `docs/design/demo/index.html` (Lead's homepage demo). This file is written by the same hand.

---

## 0. How to use this file

### 0.1 Three things you must know first

**① The demo exists and it is the voice baseline; but it aligns the layout, not the prose.**
I checked the demo's 9 product cards against `assets/data/products.json` word by word:

| State | Count | Products |
|---|---|---|
| **word-for-word identical** to `products.json` (ignoring whitespace and dash form) | 4 | outlast.ing · BlueNoise · Shipstry · Hugo Bear Neo |
| **cosmetic edit** of punctuation or one word | 4 | Arclet Copier · Nookmark · AttriKit · FoldLink (truncated) |
| genuinely rewritten | **1** | Feishu Document Creator |

Conclusion: the demo's **shell copy** (title / lede / How we build / Graveyard intro / Contact) is new, good, and written in this project's hand; the demo's **product card descriptions** are transplanted old strings, and 6 of them still carry the "dash + abstract triad" growth this project exists to remove.

**So: copy the shell from the demo; replace every product description per §10 of this file.** This does not overturn the demo. It finishes the part the demo did not do.

**② The homepage copy is inherited from the demo in full, with only 2 places marked `⟳ REPLACE`.** See §2.

**③ This file contains no fact unsupported by existing material.** No screenshots, no user counts, no prices, no ratings, no numbers beyond release dates. Every place the author must supply something is marked `OPEN:`.

### 0.2 Placeholders (must be generated from a data source at build time)

| Placeholder | Source | Current rendered value |
|---|---|---|
| `{nLive}` | length of `products.json` | `9` |
| `{nRetired}` | length of `graveyard.json` | `5` |
| `{newest}` | `name` of the entry with the greatest `released` | `BlueNoise` |
| `{newestDate}` | same `released`, formatted `August 2026` | `August 2026` |
| `{since}` | JSON-LD `foundingDate` | `2024` |
| `{city}` | JSON-LD `address` | `Sheridan, Wyoming` |

**Hard rule**: `Nine` / `9` / `five` / `5` — **not one of them may be hand-written.** The demo currently hard-codes `Nine products live` in four places — in `<title>`, `description`, the ribbon, and body text — so when N goes from 9 to 2, all four are wrong at once, and it directly violates `99-design-spec.md` §1.7 (count-sensitive layout) and G9. This is the demo's only hard defect.

### 0.3 Character-count conventions

`len(string)`, counted by character in English, `—` counts as 1, a space counts as 1. UTF-8, no trailing spaces. **Word count** counts letter/digit tokens only; a standalone `—` is not a word.

**Text-length rule**: per the ruling in `99-design-spec.md` §7.1 — English **≥250 words**; if a page is authored in Chinese, the gate is **≥500 characters**; both are **floors, not targets**, and **headings and repeated list items are not counted**.

> Every character count and word count in this file was measured by script, **not estimated**. Every number that appears here (including every feature in §10) can be recomputed with the same script.
> The word counts in §10 **count feature body text only** and exclude feature subheads — under the §7.1 convention that headings are not counted, the numbers here are a **conservative floor**.

---

## 1. Voice rules

### 1.1 One admission first: good sentences are already in this repo

The existing corpus is **polarised**, not average. What separates the poles is not "written well or not" — it is **one identifiable construction**:

> **`[abstract claim]` + `—` + `[three abstract qualities in parallel]`**

That construction appears **4 times** across the 7 old product descriptions and **once** in the Philosophy paragraph. It is the entire source of "a machine wrote this". The other pole in the same files (the graveyard epitaphs, the homepage Archive sentence) has none of it and no growth.

**Decisive evidence**: git log shows BlueNoise / FoldLink / outlast.ing were the last to be added (`b72e7ce`), and those three are exactly the product descriptions that **contain no abstract triad**.

> **Verdict: the author has already walked out of it. This spec does not add a foreign accent; it fixes the drift that already happened.**

### 1.2 Rule table A · Syntax (allowed / banned, each with a real example)

| # | ✅ Allowed | In-site basis | ❌ Banned | In-site basis |
|---|---|---|---|---|
| A1 | short declarative sentence, subject is **a person or a thing** | "Some projects live on, while others have served their time." (11 words, two concrete subjects) | abstract noun as subject | "Coryso Studio is where thoughtful engineering meets human intuition." (who meets whom?) |
| A2 | `—` followed by **a checkable fact or a concrete object** | "Questions, bug reports, half-formed ideas — all welcome." (three concrete things) | `—` followed by **evaluation or elevation** | "until only the essential remains—powerful, intuitive, beautiful" |
| A3 | admits failure, cost, limit | "Too many layers. Time to simplify." / "Built as a learning exercise." | outcomes only | "We strip away complexity until only the essential remains" |
| A4 | every item in a noun list is **countable on your fingers and verifiable** | "Markdown links, short links, or QR codes" (FoldLink) | every item in the list is a **feeling** | "intelligent organization, complete privacy, effortless workflow" (Nookmark) |
| A5 | numbers come from a data source or a checkable fact | "Nine products live." (should render from `products.json`) | degree adverbs with no source | "lightning-fast performance" |
| A6 | imperative opens with **a concrete action** | "Filter noisy replies, posts, and ads locally" (BlueNoise) | opens with **a vision** | "Where inspiration meets workflow" |
| A7 | two sentences need not form a paragraph; fragments are legal | "Wrong window." / "Simple rules; a very public scoreboard." | semicolon-chaining 3 or more independent clauses | (no counter-example in the old draft; banned pre-emptively) |

### 1.3 Rule table B · Words

| # | ✅ Should appear | Basis | ❌ Should not appear | Basis |
|---|---|---|---|---|
| B1 | product names, platform names, format names | "Chromium" (FoldLink), not "browsers" | category jargon as an adjective | "AI-driven", "feature-rich" |
| B2 | concrete time and price | "Last ship August 2026", "Free" | "NEW" with no date | W2 §6 para 1: an undated NEW is decoration |
| B3 | first person plural **only to accept responsibility** | "We read and reply to every genuine email." | "We" + abstract verb | "we delight", "we craft", "we empower" |
| B4 | dry humour (self-deprecation, anticlimax, literalism) | "Navigational Inception." / "The graves are silent today." | mocking users or competitors | W2 §5.3 is explicit: competitors are never named |
| B5 | at most one metaphor per sentence | "a very public scoreboard" | metaphor inside a metaphor | "where inspiration meets workflow" |

### 1.4 Three core rules (mechanically decidable)

> These three cover 90% of decisions, and each can be settled with `grep` or one manual pass.

#### Rule 1 · Concrete beats evaluative

**Test**: any adjective in the sentence — if deleting it leaves the information unchanged, delete it.
**Executable check**: find every `A, B, and C` triad; if all three items are **qualities or experiences** rather than objects → violation, rewrite or delete.

```
✅ allowed triad (objects): Markdown links, short links, or QR codes
✅ allowed triad (facts): Since 2024 · Sheridan, Wyoming · 9 live, 5 retired
❌ banned triad (qualities): powerful, intuitive, beautiful
❌ banned triad (qualities): intelligent organization, complete privacy, effortless workflow
❌ banned triad (qualities): minimal design, focused reading, writing that feels natural
```

#### Rule 2 · The dash introduces facts, never elevation

**Test**: whatever follows `—` must begin with **a noun phrase, a number, or a checkable fact**.
**Executable check**: if `— ` is immediately followed by an adjective or an abstract noun (productive / beautiful / effortless / powerful / seamlessly) → violation.

```
✅ Half-formed ideas — all welcome. (noun)
✅ A real-money leaderboard game — you buy time. (clause, but with a concrete action)
❌ it quietly solves problems—making your workflow smoother and your thinking clearer (elevation)
```

**Quota**: site-wide `—` ≤ 10, single page ≤ 4. The homepage currently has 2 (demo), compliant.

#### Rule 3 · Close on a fact, not an aphorism

**Test**: the last sentence of a paragraph — if deleting it costs the reader only **mood** and not **information**, delete it.
**Permitted variation**: a short **anticlimax sentence** may close a paragraph ("Too many layers. Time to simplify."), because it states the reason for the failure — that is information.

```
✅ "The list is short because we finish things, not because we run out of ideas." (explains why the list is short)
✅ "Too many layers. Time to simplify." (explains what was cut)
❌ "That's not how thoughtful tools should work." (pure attitude)
❌ "That's really what this is all about." (pure wind-down)
```

**Quota**: at most ≤ 2 paragraphs may close on an aphorism. The current design uses it once (the last sentence of the Contact paragraph, "Spam and unsolicited advertising are not.").

### 1.5 Site-wide quota table (assertable at build time)

| Item | Quota | Test |
|---|---|---|
| `doesn't …—it …` construction | **1 site-wide, and already spent** | any addition must keep `grep -c "doesn't.*—it"` at 0 |
| abstract quality triads | 0 | manual; run `grep -E "(\w+), (\w+), and (\w+)"` and judge each hit |
| exclamation mark `!` | 0 | `grep -c "!<"` = 0 |
| `—` site-wide | ≤ 10 | `grep -o "—" \| wc -l` |
| aphoristic paragraph endings | ≤ 2 paragraphs | manual |
| hand-written numbers (9 / five / Nine) | 0 | `grep -nE "\b(Nine\|Five\|nine\|five\|9\|5) (products\|live\|retired)"` |
| `<strong>` as a subhead | 0 | the `**Elegant solutions win.**` form is banned |

### 1.6 Mixed-script setting and `:lang(zh)`

The site is `html lang="en"`, body copy all English. A native-script product name may appear in exactly three legal places, and **must be wrapped in `lang="zh-Hans"`**:

| Position | Markup | Note |
|---|---|---|
| Feishu / Lark context | `Feishu (<span lang="zh-Hans">{native name}</span>)` | only at `/products/feishu-document-creator/`, on first appearance, once; `Feishu` alone after that |
| Skillix description | `Xiaobot (<span lang="zh-Hans">{native name}</span>)` | only on `/graveyard/` |
| future native-script product names | `<span lang="zh-Hans">…</span>` | wrap the whole name, never split it |

> **One exception in W1 §3.3, settle it at the same time**: W1 sets `:lang(zh)` to `line-height: 1.75`; if that lands on an **inline** `<span>` it lifts the line from 26px to 28px and breaks the 4px grid. Ruling: the `:lang(zh)` line-height declaration **applies to block-level elements only** — `p:lang(zh), li:lang(zh), div:lang(zh)`; an inline native-script span inherits the English line-height. See §17 conflict 4.

---

## 2. Homepage, 8 sections (final copy, slot by slot)

> **Inheritance statement**: except the two marked `⟳ REPLACE`, everything below is **word-for-word identical to the demo** and paste-ready.

### Section ① Status ribbon `aside[aria-label="Latest"]`

**⟳ REPLACE (1/2)** — the demo ribbon reads `Nine products live. Five retired. Last ship August 2026.`:
- Defect a: numbers hand-written (§0.2 hard rule).
- Defect b: W2 §6 para 1 requires "the latest thing + a date + an internal link"; the demo has the date but no internal link and no concrete "thing".
- Defect c: duplicates the fact numbers in section ② (the same fact said twice).

**Final**:

```html
<aside aria-label="Latest">
  <p>
    <span class="dot" aria-hidden="true"></span>
    Last ship: <a href="/products/bluenoise/">BlueNoise</a>,
    <time datetime="2026-08">August 2026</time>.
    {nLive} live, {nRetired} retired.
  </p>
</aside>
```

| Item | Value |
|---|---|
| Render | `Last ship: BlueNoise, August 2026. 9 live, 5 retired.` |
| Length | 53 characters |
| SEO intent | brand term (BlueNoise) + freshness signal (`<time>` is the only "still moving" evidence Google reads) |

### Section ② Identity window

```html
<div class="aq-titlebar">
  <h2>About this studio</h2>
  <span class="aq-count">Est. {since}</span>
</div>
```

| Slot | Final | Length | Note |
|---|---|---|---|
| title-bar `h2` | **About this studio** | 17 | demo copy |
| counter at the right of the title bar | **Est. 2024** | 9 | demo copy; from `foundingDate` |
| `h1` | **Coryso Studio** | 13 | demo copy. **W2 §5.8 asks for "studio name + category definition"; the demo moved the definition into the lede. Adopt the demo**: the title bar already reads "About this studio", and restating the definition in `h1` would put three synonymous lines in one window. The SEO requirement is carried by `<title>` (see §9). |
| `p.lede` | **We build small software that stays out of the way. Nine of them are running right now. Five have been laid to rest.** | 115 | demo copy; `Nine`/`Five` become placeholders |
| primary button | **Browse the store** | 16 | demo copy |
| secondary button | **How we build** | 12 | demo copy |
| fact row | **Since {since} · {city} · {nLive} live, {nRetired} retired** | 50 | ⚠️ the demo does not render this row. **Add it**, because W2 §5.1 requires 3 fact numbers; and because section ① has been changed to stop repeating counts, the two do not duplicate |

**SEO information in the deck slot**: the lede in section ② is the first 60 words above the fold and carries "what we do + for whom". The current version says "small software" but not "for whom".

**⟳ REPLACE (2/2) · optional, Lead picks one**:

| Option | Copy | Length | Reason |
|---|---|---|---|
| **A (keep the demo copy)** | `We build small software that stays out of the way. Nine of them are running right now. Five have been laid to rest.` | 115 | identical to the demo; three-stage rhythm; "laid to rest" buries the graveyard in the first screen, which is a good plant |
| **B (suggested replacement)** | `We build small software that stays out of the way: Chrome extensions, web apps, a theme, and one attribution tool. Nine live, five retired.` | 139 | puts **searchable category words** (extension / web app / theme) above the fold, consistent with W3 §4.1 for the homepage description; the cost is losing the "laid to rest" plant |

**My recommendation: A.** Why: the category words already appear in `<title>`, in `description`, and in section ③; forcing them in again above the fold is repetition; and the "laid to rest" sentence is the only place on the site that turns the graveyard into narrative rather than a section link, which should not be traded for SEO. **If the Lead rules SEO first, use B and change `description` in step (§9).**

### Section ③ Product matrix

```html
<div class="aq-titlebar">
  <h2>The store</h2>
  <span class="aq-count">{nLive} items</span>
</div>
<p class="aq-panelhead">Everything on this shelf is live</p>
```

| Slot | Final | Length |
|---|---|---|
| title-bar `h2` | **The store** | 9 |
| counter | **9 items** | 8 |
| panel head | **Everything on this shelf is live** | 32 |
| section-end action | **All {nLive} products →** | — |

> ⚠️ **Two reservations about "The store"** (not blocking release, but the Lead should know):
> 1. Of the 9 products at least 4 are free, 1 is an open-source theme, and 1 is a free Raycast extension. "Store" promises "for sale", and the fact is "mostly not for sale". W2 §5.2 names the group `Products`, and the primary navigation is `Products`.
> 2. The "store / shelf" metaphor comes straight from the reference site `aqua.duca.dev` (an Apple Store imitation). Charter §4 says plainly: "do not copy the reference site's copy or its signature effects". **This is the deepest borrowing in the whole set.**
>
> **Suggestion**: `h2` = **Products** (consistent with navigation and URL), panel head = **Everything here is live**. If the Lead thinks Aqua's brand feel matters more, keep the demo copy — no acceptance gate is affected.

**Card copy**: `name` / `tagline` / `summary` for the 9 cards, see §10. The 6 abstract-triad descriptions in the demo cards **must be replaced** (§0.1).

**Card action label (`a.go`)**: the demo writes `Visit site` on all nine. That is the old site's `Learn More` problem recurring. W3 §3.8 A1 requires anchor text to name its target, and "Visit site" is **untrue** for the 4 products that do not live on their own domain. Final:

| Product | Card action label | Target |
|---|---|---|
| outlast.ing | `Visit outlast.ing` | own domain |
| BlueNoise | `View on GitHub` | GitHub repo |
| FoldLink | `Visit foldlink.app` | own domain |
| Shipstry | `Visit shipstry.com` | own domain |
| Arclet Copier | `Visit arcletcopier.com` | own domain |
| Nookmark | `Add to Chrome` | Chrome Web Store |
| Feishu Document Creator | `Open in Raycast` | Raycast Store |
| Hugo Bear Neo | `View on GitHub` | GitHub repo |
| AttriKit | `Visit attrikit.com` | own domain |

### Section ④ How we build

**Inherited from the demo in full, not a word changed.** These three are the best copy in the repo; only word counts are logged here.

| # | `h3` | Body (demo copy) | Words |
|---|---|---|---|
| 1 | **Small on purpose** | Every product here does one thing. The list is short because we finish things, not because we run out of ideas. | 21 |
| 2 | **Boring where it counts** | The interesting part is the product. Everything underneath it is dull, written down, and replaceable. | 15 |
| 3 | **Ship, then listen** | We would rather watch someone use it than argue about it. The second version comes from what we saw. | 19 |

> All three are ≤40 words (W2 §5.1 block 5). All three pass the three rules of §1.4: no abstract triad, no elevatory dash, and each closes on a fact ("we finish things" / "replaceable" / "what we saw").

### Section ⑤ Graveyard teaser

**⟳ REPLACE (suggested)** — the demo intro:

> `Some projects live on. Others have served their time. We keep the retired ones in plain sight, because a studio that hides what did not work is telling you something.`

Two things can change:
1. The original site has `Some projects live on, while others have served their time.` — the comma plus `while` makes it **one sentence** (the pivot sits inside it); the demo split it into two, and the second sentence's "Others" loses the thing it was measured against. The original is better.
2. `is telling you something` is a blurred ending — it hints at an accusation without making it. Rule 3: a paragraph should close on a fact.

**Final**:

> `Some projects live on, while others have served their time. We keep the retired ones in plain sight. A studio that only shows what worked is showing you a portfolio.`

| Item | Value |
|---|---|
| Length | 165 characters (near-identical to the demo's 166, so the layout does not move) |
| Changes | restore `, while`; drop `because`; replace the blurred ending with a concrete contrast (portfolio) |

**Three tombstones** (`{name}` / `what` / `epitaph`) use the demo's shortened versions, but the `what` line follows the audit in §12:

| Name | `what` line | Epitaph |
|---|---|---|
| Oregex | An online toolkit for regular expressions. | Patterns tested, lessons learned. |
| Oh My Nav | A navigation directory for navigation sites. | Too many layers. Time to simplify. |
| Z-lib One | A directory tracking the latest accessible URLs. | Grateful for every reader served. |

Section-end action: **Visit the graveyard →**

### Section ⑥ Writing

**Structural defect**: W2 §6 para 6 requires "3 outbound links + dates"; the demo gives one paragraph and one link. Take one or the other — I suggest **following W2**, because "a dated list of posts" is a stronger trust signal than "we have a blog", and the demo paragraph already says everything that paragraph can say.

**Final (preferred, needs data from the author)**:

```html
<div class="aq-titlebar"><h2>Notes from the workshop</h2></div>
<ul>
  <li><a href="https://rokcso.com/…" rel="noopener">{post title 1}</a> <time datetime="…">{Mon YYYY}</time></li>
  <li><a href="https://rokcso.com/…" rel="noopener">{post title 2}</a> <time datetime="…">{Mon YYYY}</time></li>
  <li><a href="https://rokcso.com/…" rel="noopener">{post title 3}</a> <time datetime="…">{Mon YYYY}</time></li>
</ul>
<p><a href="https://rokcso.com" rel="noopener">rokcso.com ↗</a></p>
```

`OPEN: needs the author — titles + publish dates + absolute URLs for 3 posts.`

**Fallback (if the author does not supply, use the demo copy, not a word changed)**:

> `Development notes, design decisions, and the things we got wrong the first time. Written on the same blog since before this studio had a name.`
> `Read the blog ↗`

| Item | Value |
|---|---|
| Length | 142 characters |
| `OPEN` | "since before this studio had a name" asserts when rokcso.com started; the author has to confirm it holds |

### Section ⑦ Contact

**Inherited from the demo in full.**

| Slot | Final | Length |
|---|---|---|
| `h2` | Contact | 7 |
| body | We read and reply to every genuine email. Questions, bug reports, half-formed ideas — all welcome. Spam and unsolicited advertising are not. | 140 |
| email (real `mailto:`, not JS-generated) | hi@coryso.com | 13 |
| button | Write to us | 11 |

> This is the only paragraph on the site that closes on an aphorism (quota 1/2 spent). Keep it.
> `hi@coryso.com` must be written as `<a href="mailto:…">` in the HTML — the current site injects it from `main.js`, and without JS it is an empty span (W2 P11, W3 §3.6).

### Section ⑧ Footer

| Column | `h3` | Content |
|---|---|---|
| 1 | Coryso Studio | `An independent studio making small software in Sheridan, Wyoming.` (demo copy, 65 characters) |
| 2 | Products | `All products` · `Graveyard` |
| 3 | Elsewhere | `Blog` · `GitHub` · `X` (all `rel="noopener"`) |
| 4 | Legal | `Privacy Policy` · `Terms of Service` |
| bottom line | — | `Copyright © {since}–{year}, Coryso LLC. All rights reserved.` + registered address |

> ⚠️ the demo footer has only 3 columns and no Legal column (Privacy/Terms are crammed into the bottom line). W2 §4.5 specifies 4 columns. **Add the 4th column per W2**: legal pages cannot enter the primary navigation, and the footer is their only permanent entry point.

---

## 3. `/products/` product index

| Slot | Final | Length | SEO intent |
|---|---|---|---|
| `<title>` | `{nLive} products — Coryso Studio` → `9 products — Coryso Studio` | 26 | category word (products) + count (the long tail "9 products" is worthless, but a number in `<title>` lifts click-through) |
| `h1` | **Products — grouped by where you install them.** | 45 | scenario word: "where you install" maps directly onto "chrome extension" / "raycast extension" intent |
| `p.lede` | `{nLive} live · {nRetired} retired · updated {monthYear}` → `9 live · 5 retired · updated August 2026` | 40 | freshness |
| breadcrumb | `Home › Products` | — | — |

**Semantic group names (`h2`, ordered by count descending, not by age)**

| `h2` | Count | Members |
|---|---|---|
| **Browser extensions** | 4 | BlueNoise · FoldLink · Arclet Copier · Nookmark |
| **Web apps** | 3 | outlast.ing · Shipstry · AttriKit |
| **Add-ons & themes** | 2 | Feishu Document Creator · Hugo Bear Neo |
| **Retired** | 5 | `{nRetired} projects that used to live here.` + `Graveyard →` |

**Search box copy (R5: client-side only, no URL, no submit button)**

| Slot | Final |
|---|---|
| `<label>` (visually hidden allowed) | `Filter products` |
| `placeholder` | `Filter by name or platform` |
| live region (`aria-live="polite"`) | `{shown} of {nLive} shown` |
| Clear button | `Clear` |
| empty result | `Nothing matches “{q}”.` |
| empty result, second line | `Clear the filter to see all {nLive}.` |

> The empty result is one of the places on the site that most needs voice, and the only place where curly quotes `“”` are allowed (because it is the user's own input, quoted back).

---

## 4. `/products/<slug>/` detail template

`h2` set (order per W2 §5.3; the A/B tier is decided by `tier`):

| `h2` | Final |
|---|---|
| 1 | **What it does** |
| 2 | **Details** |
| 3 | **Why it exists** |
| 4 | **What it doesn't do** |
| 5 | **Related tools** |

| Slot | Final |
|---|---|
| `p.tagline` | per product, see §10 (≤60 characters; W2's ceiling is 90, ours is stricter) |
| `dl` labels | `Platform` · `Price` · `Status` · `Released` · `Updated` · `Licence` · `Repo` |
| primary CTA | per product, see §10 (**not** `Get <product>` — that hides whether the target is a store, a repo, or the product's own site) |
| secondary CTA | `← All products` |
| status chip | `Live` · `Beta` · `Retired` |
| platform chip | `Chrome` · `Chromium` · `Raycast` · `Hugo` · `Web` |
| `figcaption` format | one sentence, `{action} in {product name}`, e.g. `Cleaning a URL before copying it in FoldLink.` |
| Dock `aria-label` | `Product switcher` (must not collide with the tab bar's `Primary`) |
| Dock tooltip | the product name, word-for-word equal to `name` |

**Writing rules for "What it doesn't do" (this section is part of the template, not advice)**:

- 2–3 items, one line each, and **every item must be a verifiable exclusion**, not modesty.
- No competitor may be named (W2 §5.3).
- These items take **the product as their subject**, not "we don't".

```
✅ Doesn't sync. Bookmarks live in one browser profile, on one machine.
✅ Doesn't strip parameters it doesn't recognise — you get a preview first.
❌ We believe in keeping things simple and honest.
❌ Not as powerful as some other tools.
```

---

## 5. `/graveyard/`

| Slot | Final | Length | SEO intent |
|---|---|---|---|
| `<title>` | **Graveyard — retired Coryso Studio projects** | 42 | brand term + "retired" intent |
| `h1` | **Graveyard** | 9 | — |
| `p.lede` | `{nRetired} projects we built, shipped, and stopped. Kept here because the reasons are more useful than the products were.` | 112 | "why stopped" intent |
| `h2` | **About this place** · **The departed** · **What we learned** | — | — |

**`About this place` (final)**:

> `Nothing on this page broke. Each of these was finished, used, and then outlived by something — a replacement, a better idea, or the end of a problem. We keep them listed because a studio that only shows what is still running is showing you half a record.`

254 characters. Checked sentence by sentence against the rules: no triad, the dash introduces facts only ("a replacement, a better idea, or the end of a problem" are three concrete causes), and the paragraph closes on a claim rather than an aphorism.

**`What we learned` (final, 2–3 one-line lessons)**:

1. `A tool nobody returns to was never a tool. It was a demo.` — for Oh My Nav
2. `Anything a search box already does will lose to the search box.` — for Oregex / URLxcode
3. `A directory is only as good as the thing it points at.` — for Z-lib One / Skillix

Section-end action: **See what's alive →** (→ `/products/`, the single primary action of W2 §5.4)

---

## 6. `/studio/`

| Slot | Final | Length |
|---|---|---|
| `<title>` | **Studio — Coryso Studio** | 22 |
| `h1` | **Coryso Studio** | 13 |
| `p.lede` | `A small independent studio in {city}. Building since {since}. One inbox, and we answer it.` | 98 (rendered) |
| fact row | `Since {since} · {city} · {nLive} live, {nRetired} retired` | 50 |

> `One inbox, and we answer it` answers "who is this" without claiming an unverified team size (**do not write "one person" or "a team of N" — neither has a source**).

**`How we build` (three items, ≤120 words each, in a summary / full-text relationship with the homepage)**

The three homepage items (§2 section ④) are final. What follows is the expanded version; the expansion **may only add "what this means for the person doing the work", never internal process detail** (that is fact and has to come from the author).

**1 · Small on purpose** (59 words)
> Every product here does one thing. Arclet Copier copies URLs; it does not also sort your tabs. The list is short because we finish things, not because we run out of ideas — a feature that ships is a feature somebody maintains for the rest of its life, and we would rather maintain nine small things than one large one.

`OPEN: if the product count changes, the last sentence's "nine small things" has to change; or rewrite the whole sentence so it does not depend on a number.`

**2 · Boring where it counts** (58 words)
> The interesting part is the product. Everything underneath it is dull, written down, and replaceable. That is not modesty, it is the only way a small studio gets to change its mind later. If the build is boring, the product can be reconsidered; if the build is clever, the build decides what the product is allowed to become.

**3 · Ship, then listen** (49 words)
> We would rather watch someone use it than argue about it. The second version comes from what we saw. This is also why the graveyard is public: the projects there were not abandoned, they were answered — by a better idea, by a smaller version, or by nobody needing them.

`OPEN: the author needs to supply one concrete example (which product's second version came from watching), otherwise this paragraph stays at the level of principle.`

**Contact section**: the same copy as homepage section ⑦ + `hi@coryso.com` + `Coryso LLC · 30 N Gould St Ste N, Sheridan, WY 82801` + `Blog / GitHub / X`.

> ### `/studio/` word account (measured): **fails the gate**
>
> lede 16 words + the three How we build items at 166 words total (59 / 58 / 49) + Contact 21 words = **203 words** (excluding navigation, footer and `h2` labels).
> The §1.6 gate is **300 words**. **Short by 97.**
>
> This is a direct conflict between this file and §1.6, and **voice cannot close it**: the missing 97 words have to be the author's concrete experience (what was built, what was changed, what was refused), otherwise I am inventing a CV on the author's behalf.
>
> **Two options, pick one**:
> ① the author supplies roughly 100 words of real experience → build the page;
> ② per §1.6, do not build `/studio/`; fold `How we build` back into homepage section ④ and make Contact a footer anchor.
>
> **I recommend ②.** The three items in homepage section ④ have already answered "why trust you", and `/studio/` can only say the same thing in 100 more words, not more credibly. **Page count is a cost, not an achievement.**

---

## 7. 404

| Slot | Final | Length |
|---|---|---|
| `<title>` | **Wrong window — Coryso Studio** | 28 |
| `h1` | **Wrong window.** | 13 |
| second line | `The page moved, or it never existed. Everything we ship is listed below.` | 72 |
| primary button | `Browse all products →` | — |
| secondary button | `Go home` | — |
| `h2` | **Everything we ship** | 18 |

> `Wrong window` is the Aqua pun (a window of the app / the wrong window), and it satisfies W2 §5.7's "admit the wrong turn in one sentence". If it is judged too cute, fall back to `Page not found.` + `That URL isn't one of ours.`
> **Do not display** "the address you requested is …" (that needs JS reading `location`, already rejected in W2 §5.7).
> `robots: noindex,follow`; no JSON-LD.

---

## 8. Site-wide fragments

| Item | Final | Constraint |
|---|---|---|
| primary navigation | `Products` · `Graveyard` · `Studio` · `Writing` | W2 §4.2; `Writing` is an outbound link to rokcso.com, with `↗` |
| navigation right slot | `Say hi` | drops into the footer at ≤1023 |
| `nav` aria-label | `Primary` | unique |
| breadcrumb aria-label | `Breadcrumb` | unique |
| Dock aria-label | `Product switcher` | unique |
| breadcrumb separator | `›` (U+203A) | word-for-word identical to the `name` in the JSON-LD `BreadcrumbList` |
| skip link | `Skip to content` | — |
| copyright | `Copyright © 2024–2026, Coryso LLC. All rights reserved.` | year hard-coded, not filled by JS (W2 §4.5) |
| address | `30 N Gould St Ste N, Sheridan, WY 82801` | footer only |

---

## 9. Metadata matrix

> Conflict warning: the canonical examples in W3 §4.1 use `/privacy`, `/terms`, `/graveyard` (no trailing slash), which conflicts with `99-design-spec.md` §1.3. **§1.3 wins**: keep the original slug + trailing slash.

| Page | `<title>` | Length | `description` | Length |
|---|---|---|---|---|
| `/` | `Coryso Studio — small software that stays out of the way` | 56 | `An independent studio in Sheridan, Wyoming. {nLive} products live, {nRetired} retired. We build small software that stays out of the way.` | 122 |
| `/products/` | `{nLive} products — Coryso Studio` | 26 | `Every product Coryso Studio has live: Chrome extensions, web apps, a Raycast extension, a Hugo theme. Grouped by where you install them.` | 136 |
| `/products/outlast-ing/` | `outlast.ing — real-money leaderboard game` | 41 | ← `summary` from §10 (single source) | 154 |
| `/products/bluenoise/` | `BlueNoise — a noise filter for X` | 32 | ← `summary` | 155 |
| `/products/foldlink/` | `FoldLink — clean links from any tab` | 35 | ← `summary` | 153 |
| `/products/shipstry/` | `Shipstry — a ship registry for makers` | 37 | ← `summary` | 145 |
| `/products/arclet-copier/` | `Arclet Copier — copy URLs without tracking` | 42 | ← `summary` | 148 |
| `/products/nookmark/` | `Nookmark — private AI bookmarks for Chrome` | 42 | ← `summary` | 154 |
| `/products/feishu-document-creator/` | `Feishu Document Creator — Raycast extension` | 43 | ← `summary` | 148 |
| `/products/hugo-bear-neo/` | `Hugo Bear Neo — a Hugo theme for writers` | 40 | ← `summary` | 146 |
| `/products/attrikit/` | `AttriKit — self-hosted ad attribution` | 37 | ← `summary` | 151 |
| `/graveyard/` | `Graveyard — retired Coryso Studio projects` | 42 | `Five projects Coryso Studio built, shipped, and retired: Oregex, Oh My Nav, Z-lib One, Skillix, URLxcode. What each one did and why it stopped.` | 143 |
| `/studio/` | `Studio — Coryso Studio` | 22 | `A small independent software studio in Sheridan, Wyoming. How we choose what to build, how we finish it, and how to reach the person writing back.` | 146 |
| `/privacy-policy/` | `Privacy Policy — Coryso Studio` | 30 | `What Coryso Studio collects (nothing), what stays on your device, and where the local data goes if you export it.` | 113 |
| `/terms-of-service/` | `Terms of Service — Coryso Studio` | 34 | `The terms for using Coryso Studio products: what you may do, what you own, what we do not promise, and how disputes are handled.` | 128 |
| `/404` | `Wrong window — Coryso Studio` | 28 | `The page moved or never existed. Every live product is listed here.` | 67 |

**Mandatory items**
- `og:site_name` site-wide = `Coryso Studio`. The live site says `Coryso LLC` on the two legal pages (W3 §4.1). **This must change**: it is the only inconsistent entity name on the page.
- `og:image:alt` is currently the same string on every page, `Coryso Studio - Code with care, build with delight` (4 pages + graveyard). **The moment that slogan retires, 4 alt texts become empty words.** Rewrite alt per page, describing what that page actually shows.
- `Organization.slogan` is currently `Code with care, build with delight`. See §15 and §16 OPEN-3.
- A product page's `description` = the `summary` in §10, **word-for-word identical across HTML / JSON-LD / meta** (G2). Three mismatches and the build fails.

---

## 10. The 9 products

### 10.0 Common contract

| Field | Constraint |
|---|---|
| `name` | **frozen, do not change.** Brand + URL identity + the G2 word-for-word requirement. `Feishu Document Creator` at 23 characters triggers the old site's `.long-title` styling — that is a layout problem, not a reason to rename |
| `tagline` | ≤60 characters. It is `p.tagline`, not a heading |
| `title` | ≤60 characters, `{name} — {category/platform ≤30 characters}` |
| `summary` | **120–155 characters**, single source, word-for-word in all three places |
| `features[]` | 3–5 items, each `{title, body}`, body one sentence |
| `cta` | names its target; never `Get` / `Visit site` / `Learn More` |

**The "word account" for each entry below = the total body word count I can write without inventing anything** (feature bodies + figcaption), excluding navigation, labels and feature subheads.

> ### ⚠️ The gate has changed: screenshots are no longer a gate
>
> `99-design-spec.md` §7.2, new ruling:
> 1. **The detail-page content gate looks at body length only, not screenshot count**; a missing screenshot is logged as `OPEN` and **does not block release**.
> 2. **Index pages do not exist to serve screenshots.**
> 3. **Emoji are banned as icons** → where there is no icon, use a deterministic monogram tile (initials + hue hashed from the name).
>
> This overturns item 2 of R3 as I read it when I started ("≥1 real screenshot"). **Everything below follows §7.2.**
>
> Net effect: **the only gate is 250 words**. That is the harder reading, because it removes "we don't have the material" as an excuse — and what follows will show that the problem was never the screenshots.
>
> ⚠️ note that `99-design-spec.md` **is not internally aligned**: the R3 row in §1.2 still says "≥250 words + ≥1 real screenshot", which contradicts §7.2 outright. **The Lead has to change that R3 row**, otherwise how many assertions `validate-content.mjs` makes is undecided.

---

### 10.1 outlast.ing

| Field | Value | Length |
|---|---|---|
| `name` | `outlast.ing` | — |
| `tagline` | `A leaderboard game where the clock eliminates you.` | 50 |
| `title` | `outlast.ing — real-money leaderboard game` | 41 |
| `summary` | `A real-money leaderboard game. Buy time, compete to stay on top, and watch the clock decide who outlasts everyone. Simple rules; a very public scoreboard.` | 154 |
| `cta` | `Visit outlast.ing` | — |
| `tier` | B (own domain) | — |

**features (3 items, 39 words)**

1. **Time is the resource.** `You buy it, and the purchase is what keeps you listed.` (11)
2. **The board is public.** `Everyone's remaining time is on the same leaderboard, so position is never private.` (13)
3. **The clock decides.** `Nobody wins on a decision. When your time runs out, the outcome was already settled.` (15)

**Word account**: 39 + figcaption 12 = **51 words**. **199** short of 250.

`OPEN: needs the author — (1) the unit time is priced in and the price range; (2) whether the "real-money" payment and withdrawal flow involves a third party; (3) launch date and current status (live/beta); (4) one real screenshot (§7.2: non-blocking).`

> **SEO reality**: the word `outlast` is 100% owned by a horror game series; this domain will never win it. The only winnable term is the exact string `outlast.ing`, at a search volume of roughly zero. **The value of this page is the brand entity, not traffic.**

---

### 10.2 BlueNoise

| Field | Value | Length |
|---|---|---|
| `name` | `BlueNoise` | — |
| `tagline` | `A noise filter for X, running on your machine.` | 46 |
| `title` | `BlueNoise — a noise filter for X` | 32 |
| `summary` | `A browser extension for X that filters noisy replies, posts, and ads. The matching runs locally, so the timeline gets quieter and nothing is reported back.` | 155 |
| `cta` | `View on GitHub` | — |
| `tier` | A (GitHub is the only official page) | — |

**features (4 items, 51 words)**

1. **Noise first.** `Replies, posts, and ads that read as noise are removed before you scroll past them.` (15)
2. **Matching happens locally.** `The rules run in your browser, not on a server.` (10)
3. **The timeline comes back.** `What is left is the part of X you were reading for.` (12)
4. **The rules are readable.** `The source is on GitHub, so what gets filtered is inspectable rather than promised.` (14)

**Word account**: 51 + figcaption 11 = **62 words**. **188** short of 250.

`OPEN: needs the author — (1) which browsers are supported (JSON-LD does not list them; the W2 index page files all 4 extensions under Chrome, but `products.json` only says "browser extension"); (2) whether filtering is rule-driven or model-driven; (3) whether users can define their own rules / allowlists; (4) screenshot.`

---

### 10.3 FoldLink

| Field | Value | Length |
|---|---|---|
| `name` | `FoldLink` | — |
| `tagline` | `Clean links, copied properly, from many tabs.` | 45 |
| `title` | `FoldLink — clean links from any tab` | 35 |
| `summary` | `A Chromium extension that strips tracking parameters, then copies the result as a plain URL, Markdown link, short link, or QR code, from one tab or many.` | 153 |
| `cta` | `Visit foldlink.app` | — |
| `tier` | B (own domain) | — |

**features (4 items, 52 words)**

1. **The parameters come off.** `The extension reads the URL, finds the parameters that only exist to identify you, and drops them.` (17)
2. **Four formats.** `Plain URL, Markdown link, short link, or QR code — one action, whichever you need.` (14)
3. **One tab or many.** `Select several tabs and copy them in a single pass.` (10)
4. **Chromium, not one vendor.** `Built for Chromium browsers rather than a single build of them.` (11)

**Word account**: 52 + figcaption 11 = **63 words**. **187** short of 250.

`OPEN: needs the author — (1) is "short link" a self-hosted shortener or a third party? (2) are QR codes generated locally or by a service? (3) the separator format for multi-tab copies; (4) screenshot.`

> **SEO reality**: `remove tracking parameters` / `copy url as markdown` is the **only scenario term in this group with real search volume and soft competition**, but the main battle is on `foldlink.app` (tier B; W2 §3.1 rules out keyword slugs). The page on this domain carries the brand only.

---

### 10.4 Shipstry

| Field | Value | Length |
|---|---|---|
| `name` | `Shipstry` | — |
| `tagline` | `A ship registry for makers and early adopters.` | 46 |
| `title` | `Shipstry — a ship registry for makers` | 37 |
| `summary` | `A ship registry. Makers post what they built, early adopters find it before the crowd, and the order comes from the community rather than a desk.` | 145 |
| `cta` | `Visit shipstry.com` | — |
| `tier` | B (own domain) | — |

**features (3 items, 43 words)**

1. **Makers post.** `Every entry is something someone actually put out, posted by the person who made it.` (15)
2. **Early adopters read first.** `The audience is looking for what is next, not for what already trended.` (13)
3. **Maker-first, community-driven.** `The maker posts first and the community responds second. That order is the whole difference.` (15)

**Word account**: 43 + figcaption 10 = **53 words**. **197** short of 250 — **the lowest in the set.**

`OPEN: needs the author — (1) the actual submit / discover flow; (2) what "community-driven" means concretely: voting, comments, or editorial picks? **I would not write a single word on this on the product's behalf**; (3) whether the difference from Product Hunt can be stated publicly; (4) any user numbers or listing counts; (5) screenshot.`

> **In this entry's `summary`, "the order comes from the community rather than a desk" is my **inference** from "community-driven", not a fact. If the author confirms the mechanism is voting, change it to `the order comes from votes`; if it is editorial picks, the whole sentence has to be rewritten. **This must be checked before release.**

---

### 10.5 Arclet Copier

| Field | Value | Length |
|---|---|---|
| `name` | `Arclet Copier` | — |
| `tagline` | `Copies the current URL, minus the tracking.` | 43 |
| `title` | `Arclet Copier — copy URLs without tracking` | 42 |
| `summary` | `A Chrome extension that copies the address of the page you are on, with the parameters you do not want stripped out, as a plain link or as Markdown.` | 148 |
| `cta` | `Visit arcletcopier.com` | — |
| `tier` | B (own domain) | — |

**features (4 items, 53 words)**

1. **The current URL, cleaned.** `One action copies the address of the page you are on.` (11)
2. **Parameter filtering.** `Query parameters you do not need can be stripped before the link is copied.` (14)
3. **Markdown output.** `The same link can come out as Markdown, ready for an issue, a doc, or a chat.` (17)
4. **Free.** `It is free on the Chrome Web Store and on arcletcopier.com.` (11)

**Word account**: 53 + figcaption 10 = **63 words**. **187** short of 250.

`OPEN: needs the author — (1) is parameter filtering an allowlist, a denylist, or automatic detection? (2) are there keyboard shortcuts? (3) how the overlap with FoldLink is explained to readers (**both products do "copy a clean URL"; this is the only functional overlap between products on the site, and Related tools has to address it head-on, or readers will assume one of them is abandoned**).`

---

### 10.6 Nookmark

| Field | Value | Length |
|---|---|---|
| `name` | `Nookmark` | — |
| `tagline` | `Bookmarks that stay on your device, sorted by AI.` | 49 |
| `title` | `Nookmark — private AI bookmarks for Chrome` | 42 |
| `summary` | `A Chrome extension for bookmarks. They stay in your browser, the AI writes each description, and nothing leaves the machine unless you export it yourself.` | 154 |
| `cta` | `Add to Chrome` | — |
| `tier` | A (the Chrome Store listing has no room for narrative) | — |

**features (4 items, 57 words)**

1. **Bookmarks stay local.** `Saved pages live in Chrome's own storage on your machine, not in an account on a server.` (17)
2. **The AI writes the description.** `Each bookmark gets a generated summary, so a list of bare titles becomes something you can scan.` (17)
3. **You can export.** `Local means local, but not locked: data leaves the device only when you export it.` (15)
4. **Free.** `It is free on the Chrome Web Store.` (8)

**Word account**: 57 + figcaption 11 = **68 words**. **182** short of 250.

> ### ⚠️ The highest-risk copy contradiction in the project
>
> The privacy page says: `This data never leaves your device unless you explicitly export it.`
> The product page wants to say: `AI writes each description`.
>
> **If AI inference calls a remote API, then "bookmark content never leaves the device" is false** — the summary feature has to send the title or body out before it can generate anything.
>
> The two sentences cannot both be true unless (a) the model runs locally (WebGPU/WASM), or (b) only titles leave and the privacy page says so explicitly.
>
> **Action: `OPEN: needs the author to confirm where AI inference runs.` Until that is confirmed:**
> - in `summary` I wrote `nothing leaves the machine unless you export it`, and **that sentence cannot ship until it is confirmed**;
> - if inference is remote, change it to: `the extension sends the page title to a model to write the description; bookmarks themselves stay in Chrome's storage` (and change the privacy page to match);
> - this is a legal risk, not a voice problem. **It should be raised as a blocking item in P2A.**
> 
> `OPEN: also needed — (1) whether a login is required (the W3 §4.2 example says "no account", but **nothing in the repo supports that sentence**, so I did not use it); (2) screenshot.`

---

### 10.7 Feishu Document Creator

| Field | Value | Length |
|---|---|---|
| `name` | `Feishu Document Creator` | — |
| `tagline` | `Documents from Feishu URLs, without the tab.` | 44 |
| `title` | `Feishu Document Creator — Raycast extension` | 43 |
| `summary` | `A Raycast extension for Feishu and Lark. Paste a document URL and get the document, without leaving the keyboard for a browser tab. Free on Raycast.` | 148 |
| `cta` | `Open in Raycast` | — |
| `tier` | A (Raycast Store listing) | — |

**features (3 items, 35 words)**

1. **From a URL.** `Paste a native Feishu or Lark document URL; the extension takes it from there.` (14)
2. **Inside Raycast.** `It runs as a Raycast command on macOS, so the document opens without a browser detour.` (16)
3. **Free.** `Free on the Raycast store.` (5)

Native-script handoff (first appearance, once only): `Feishu (<span lang="zh-Hans">{native name}</span>)`, see §1.6.

**Word account**: 35 + figcaption 10 = **45 words**. **205** short of 250 — **one of the lowest in the set.**

`OPEN: needs the author — (1) does it create a blank document or copy an existing one? "Creator" is ambiguous; (2) is Feishu login / OAuth required; (3) screenshot (non-blocking).`

> The icon gap is already closed by the monogram tile in §7.2 (emoji banned), so it is **no longer blocking the author**. But the demo uses a 🐦 emoji tile for Feishu, which **violates §7.2 and must become an `F` monogram**.

---

### 10.8 Hugo Bear Neo

| Field | Value | Length |
|---|---|---|
| `name` | `Hugo Bear Neo` | — |
| `tagline` | `A Bear Blog theme, ported to Hugo.` | 34 |
| `title` | `Hugo Bear Neo — a Hugo theme for writers` | 40 |
| `summary` | `A Hugo theme ported from Hugo Bear Blog, itself from Bear Blog. Upvote buttons, a generated table of contents, and type that stays out of the way.` | 146 |
| `cta` | `View on GitHub` | — |
| `tier` | A (GitHub repo) | — |

**features (4 items, 54 words)**

1. **A port, not a rewrite.** `It comes from Hugo Bear Blog, which came from Bear Blog. The lineage is the feature.` (16)
2. **Upvote buttons.** `Reader upvotes are built in rather than bolted on with a third-party widget.` (13)
3. **A table of contents.** `Long posts get one automatically instead of needing a hand-written shortcode.` (11)
4. **Readable before you commit.** `The templates are on GitHub, so you can read them before you fork anything.` (14)

**Word account**: 54 + figcaption 10 = **64 words**. **186** short of 250.

`OPEN: needs the author — (1) **licence** (the `Licence` field in `Details` is mandatory and there is no source in the repo; do not write MIT, that is a guess); (2) whether a specific Hugo version is required; (3) screenshot (non-blocking).`

> The icon gap is closed the same way by a monogram; the demo's 🧸 emoji tile must become an `H` monogram (§7.2).

> **SEO reality**: `hugo bear blog theme` is **the second term in this group that might win** — the competition is a single-digit number of GitHub repos, most of them thin English pages.

---

### 10.9 AttriKit

| Field | Value | Length |
|---|---|---|
| `name` | `AttriKit` | — |
| `tagline` | `Ad attribution you host on your own server.` | 43 |
| `title` | `AttriKit — self-hosted ad attribution` | 37 |
| `summary` | `First-party ad attribution on your own server. The click data stays where you put it, setup is meant to take an hour, and the vendor invoice goes away.` | 151 |
| `cta` | `Visit attrikit.com` | — |
| `tier` | B (own domain) | — |

**features (3 items, 33 words)**

1. **Self-hosted.** `It runs on your server. Click data does not pass through anyone else's.` (13)
2. **First-party.** `Attribution is measured on your own domain, from links you control.` (11)
3. **One hour, allegedly.** `The setup claim on the tin is sixty minutes.` (9)

**Word account**: 33 + figcaption 10 = **43 words**. **207** short of 250 — **the lowest in the set.**

> ### Two numbers must be re-checked by the author or the page does not ship
> `80%+ cost savings` and `1-hour setup` are **the only quantified claims in the old descriptions**, and neither has a source (no benchmark, no comparison, no date). Rule B3: an undefined number cannot go into copy.
>
> - I kept the "one hour" but **demoted it to a wry report** (`The setup claim on the tin is sixty minutes.`) — that turns the claim into the author's phrasing rather than a factual statement.
> - I **did not write `80%+` into `summary`**. It can appear on the detail page only if the author supplies: the comparison (against which vendor or which method), the date, and the basis.
> - `OPEN: needs the author — a source for both of the above, otherwise the detail page's `What it doesn't do` should carry the line: `Doesn't quote a percentage we cannot show the working for.``

---

### 10.10 The realistic account of the 250-word gate

**Conclusion: with the material available, 0 of the 9 products can clear the gate — and it has nothing to do with screenshots.** §7.2 has taken screenshots out of the gate; the only gate left is 250 words. The arithmetic:

| Product | Body words I can honestly write | Short of 250 by |
|---|---|---|
| outlast.ing | 51 | 199 |
| BlueNoise | 62 | 188 |
| FoldLink | 63 | 187 |
| Shipstry | 53 | 197 |
| Arclet Copier | 63 | 187 |
| Nookmark | 68 | 182 |
| Feishu Document Creator | 45 | **205** |
| Hugo Bear Neo | 64 | 186 |
| AttriKit | 43 | **207** |

**The best of them (Nookmark) reaches 68 of 250 — 27% complete.** That is not copy written without effort; it is material that does not exist.

**Why the gap is this size**: of the 250 words R3 asks for, the largest block is `Why it exists` — origin and trade-offs. That is **fact only the author holds**. The features I can write add up to 33–57 words (excluding figcaptions), because that is all the existing material supports. **The remaining 190-plus words, in any phrasing, are fabrication.**

**So the correct move is not "write the copy longer", it is P2A**:
- the author gives a 150–200 word spoken account of each product's origin → I edit it into this voice;
- products that clear the gate get a detail page; the rest fall back to an index entry per R3 (visually consistent, **not** a `Coming soon` page);
- screenshots, icons and licences that are missing are all logged `OPEN` and **do not affect release** (§7.2).

**This is the most important section in this file.** It converts the 250-word gate from a "copy task" back into a "material task" — and specifically a **spoken-material** task, not an image one. With the screenshot gate removed, the remaining 190-word gap has become harder, not easier, to avoid.

---

## 11. Copy compensation for products short of material

### 11.1 Confirmed gaps

| Missing | Product | Evidence | Impact |
|---|---|---|---|
| **icon** | Feishu Document Creator, Hugo Bear Neo | `products.json` has no `icon_img` (W2 §1.1) | **no longer an obstacle**: §7.2 rules for a monogram tile, emoji banned |
| **icon** | Oregex, Oh My Nav, Z-lib One | `graveyard.json` has no `icon_img` (only 2 of the 5 have one) | as above, monogram |
| **screenshot** | **all 9, status unknown** | no product screenshot assets anywhere in the repo | **non-blocking item** (§7.2) |
| **spoken body text** | all 9 | no origin record anywhere in the repo | **the only real gate** |

> The icon and screenshot rows now both look like gaps and have in fact already been absorbed by design. **They are listed here so they stop being used as reasons to block.**

**The 3 that most need material from the author (reordered by how much they block — looking only at the spoken gap)**:

1. **Shipstry** — body 53 words (second lowest in the set), and the core mechanism (whether community-driven means voting, comments, or editorial picks) is **completely unknown**. **The one product whose description might be wrong**: my `summary` currently contains an inference and must be checked before release.
2. **Nookmark** — where AI inference runs is unknown, so the privacy page's "data does not leave the device" may not hold. This is a **legal risk**, and it outranks any word-count problem.
3. **AttriKit** — body 43 words (lowest in the set), and the only quantified claims in the old description (`80%+`, `1-hour`) **have no source at all**. Either supply the basis, or those two numbers can never appear.

> Note: Feishu Document Creator has even less body text (45 words), but it **has no risk item**, it is just short. So it ranks 4th, not 3rd — "short" can be fixed, "wrong" cannot ship.

### 11.2 Writing that works without screenshots

With no screenshot, **do not describe how it looks; describe what happens**. Three reusable techniques:

**Technique 1 · The state-change sentence.** Write "before → after", not the interface. A state change is evidence a screenshot cannot supply, and it is harder for a reader to doubt.

```
❌ A clean, minimal interface that makes copying links a pleasure.
✅ The URL loses its tracking parameters before it reaches your clipboard.
   What you paste is what a stranger can open.
```

**Technique 2 · The verb sequence.** Replace one adjective with 3 consecutive actions. The reader can play it back without a picture.

```
❌ One-click, frictionless workflow.
✅ Paste the URL, pick the format, done — the same three steps for nine tabs as for one.
```

**Technique 3 · The exclusion sentence.** "It doesn't do X" is easier to believe than "it does Y", because nobody markets what they did not build.

```
✅ Doesn't sync. Doesn't phone home. Doesn't ask you to make an account.
```

**Preferred technique per product when images are missing**

| Product | Technique | Ready-made sentence |
|---|---|---|
| FoldLink | 1 | `The parameters come off before the link reaches your clipboard.` |
| BlueNoise | 1 | `What is left in the timeline is the part of X you were reading for.` |
| Nookmark | 1 | `A list of bare titles becomes a list you can scan.` |
| Arclet Copier | 2 | `One action copies the address of the page you are on.` |
| Feishu Doc Creator | 2 | `Paste a native Feishu or Lark URL; the extension takes it from there.` |
| Hugo Bear Neo | 3 | `Long posts get a table of contents without a hand-written shortcode.` |
| AttriKit | 1 | `Click data does not pass through anyone else's server.` |
| outlast.ing | 1 | `When your time runs out, the outcome was already settled.` |
| Shipstry | — | **cannot be compensated.** With the mechanism unknown, any phrasing is fabrication |

> **But the screenshot gap cannot be closed with voice.** R3 was right: on a product page with no real screenshot, Aqua's skeuomorphic vocabulary has nowhere to land and the page degrades into stacked text. The techniques above make the **index entry** and the **front half of the body** stand up; they do not get a detail page through the gate.

---

## 12. Graveyard epitaph audit

### 12.1 Item by item

| # | Project | Current epitaph | Verdict | Action |
|---|---|---|---|---|
| 1 | Oregex | `Patterns tested, lessons learned.` | **the best four-words-plus-four-words on the site.** `tested` is what the product did, `learned` is what the author got; one comma turns tool history into personal history | **keep, word-for-word.** no change of any kind |
| 2 | Oh My Nav | `Too many layers. Time to simplify.` | good. It admits a design error of its own, and "layers" is this product's literal disease (a directory of directories). `Time to simplify` is a little slogan-like, but it is an apology, not promotion, so it can stay | **keep, word-for-word** |
| 3 | Z-lib One | `Grateful for every reader served.` | the only one in the set with feeling. Respectful, not mocking (which is the requirement). But it **does not say why it died**, only what the attitude was | **keep** (one warm sentence in a set of five is good; two would cloy) |
| 4 | Skillix | `Curating knowledge, one column at a time.` | **the weakest of the five.** It restates the product description instead of drawing a lesson; `one … at a time` is a stock construction; and it admits not one word of failure | **suggested replacement** (below) |
| 5 | URLxcode | `Built as a learning exercise. Discontinued, yet a private version survives.` | the content is good (two real facts), but 14 words is too long, `yet` is too written-formal, and a tombstone has no room for a second line | **suggested cut to 8 words** (below) |

### 12.2 Two rewrites (final)

**Skillix**

> `A reading list is not a product.`

7 words. It is a real lesson (aggregation is not a product), it explains why the project stopped, and it mocks nobody — what is rejected is the author's own judgement, not the reader's taste. It keeps the original's mildness and drops the brochure.

**URLxcode**

> `A learning exercise. A private copy survives.`

7 words. Both real facts (the learning purpose, the private build still running) are there, the `yet` turn is carried by a full stop, and it is shorter and harder. The private copy still running was the most human detail among these five and has to survive.

### 12.3 Three other description lines (not epitaphs)

| Project | Current | Final |
|---|---|---|
| Oregex | `An online toolkit for regular expressions — test, debug, and master patterns.` | `An online toolkit for regular expressions.` |
| Skillix | `Your curated gateway to Xiaobot.net's finest columns — discover, explore, grow.` | `A reading list for Xiaobot columns.` |
| URLxcode | `A collection of URL online tools for encoding, decoding, parameter parsing, and JSON conversion.` | `URL encoding, decoding, and JSON conversion, in one page.` |

All three changes do one thing: **delete the abstract triad after the dash** (`test, debug, and master` / `discover, explore, grow`) and keep the concrete object before it.

### 12.4 Z-lib One: a decision that is not about voice

`A Z-Library directory with real-time updates of the latest official accessible URLs.`

- **I keep the original name.** Remove Z-Library and the sentence becomes "a directory tracking the latest accessible URLs" — URLs of what? The description loses its meaning.
- **But this is the author's risk decision, not a copy decision.** Listing it on `/graveyard/` is signing the studio's public site as the people who built infrastructure for a shadow library.
- **De-branded variant (offered as an option)**: `A link directory for a public-domain reading archive.` — but that is **inaccurate**, because Z-Library is not a public-domain library. **I do not recommend the variant**, because it creates a worse problem than vagueness: a false description.

> **Recommendation**: keep the original name, put the reason in `About this place` (`Each of these was finished, used, and then outlived by something`), and argue no further.

### 12.5 Tone check

Five epitaphs checked one by one against the requirement: **respectful, not mocking**.
- Not one mocks users, competitors or the market.
- All of them attribute the failure to the author (layers / not a product / learning exercise).
- One (Z-lib One) is thanks, one (Oh My Nav) is an apology.

**Passes.** The only thing to guard against is somebody writing "killed by the market" or "users didn't buy it" on a future tombstone — that would break the conditions this tone depends on immediately.

---

## 13. Legal pages

### 13.1 Ruling: **readability rewrite only, not a word of substance changed**

Why (this is return over risk, not preference):
- The privacy page's substantive claim (`No cookies, no tracking pixels, no analytics that identify you. Nothing.`) **I checked against the code and it holds**: no analytics, no gtag, no third-party scripts anywhere on the site. The claim is true, so **do not touch it**.
- Rewriting substantive terms creates a new obligation ("is the new version in step with what the code actually does?"), and Phase 2 introduces a build step — that is the moment behaviour changes, not the moment to rewrite copy.
- **Changing substance = taking on new liability, for zero return.**

So: **headings tightened + first-line summaries, body sentences untouched.**

### 13.2 Headings (W2 §5.8: ≤4 words)

**`/privacy-policy/`** — all 7 existing h2s are already ≤4 words, **only one needs tightening**:

| Current | Final | Why |
|---|---|---|
| Our Approach | `Our approach` | sentence case is enough (restraint, not title case) |
| What We Don't Collect | `What we don't collect` | already compliant |
| What We Do Value | `What we care about` | the current heading mirrors the previous one grammatically (we don't collect / we do value); the mirroring is good, but "What We Do Value" is awkward to read aloud |
| Local Storage | `Local storage` | already compliant |
| No Third Parties | `No third parties` | already compliant |
| Changes | `Changes` | already compliant |
| Questions? | `Contact` | **use `Contact` site-wide**; `Questions?` is the only interrogative heading on the site and clashes with the declarative tone of every other heading |

**`/terms-of-service/`** — 12 h2s, **only one over length**:

| Current | Final |
|---|---|
| How You Can Use Our Products (6 words) | `Using our products` |
| the other 11 | keep, sentence case only |

### 13.3 First-line summaries (one `<p class="lede">` per section)

Add **one line** under the `h2` and delete nothing. This is pure gain: readers can scan, and not one word of the original is lost.

```html
<h2 id="what-we-dont-collect">What we don't collect</h2>
<p class="lede">Personal data. No cookies, no pixels, no analytics.</p>
<!-- ↑ the new line -->
<p>We take privacy seriously because we value our own privacy too. …</p>
<!-- ↑ original, untouched -->
```

| Section | The new line |
|---|---|
| Our approach | `Privacy is a design constraint here, not a policy page.` |
| What we don't collect | `Personal data. No cookies, no pixels, no analytics that identify you.` |
| What we care about | `Your trust, and nothing that has to be stored to keep it.` |
| Local storage | `Some tools keep your data in your browser. It stays there.` |
| No third parties | `Nothing is collected, so nothing is shared.` |
| Changes | `We post changes here and change the date above.` |
| Contact | `Ask us anything about how a product handles data.` |
| Using our products | `Personal or commercial use is fine. Three things are not.` |
| Your data and privacy | `Local data stays yours. We claim no rights to it.` |
| Intellectual property | `The code and the brand are ours. Some repos have their own licence.` |
| Disclaimers | `Software breaks. We fix it. We do not promise zero downtime.` |
| Limitation of liability | `Liability is capped, as it is on every software page.` |
| Changes and updates | `The date above is the current version.` |
| Account termination | `Stop using it whenever. Ask us to delete and we will.` |
| Governing law | `Wyoming law, Sheridan County courts.` |

**Sentences that must not be touched** (these are load-bearing; changing one word changes the scope of liability):

```
"as is" · "without warranties of any kind, express or implied"
"To the maximum extent permitted by law"
"without regard to conflict of law principles"
"Continued use of our products after changes means you accept the updated terms."
"For paid products or services, our total liability is limited to the amount you paid us in the past 12 months."
```

### 13.4 Three things that must be handled but are **not** mine to decide

1. **The `Last updated` date has to change.** Adding summaries is also a modification. Once done, `<time datetime>` / JSON-LD `dateModified` / sitemap `lastmod` must all be updated (W3 §3.6: the three must agree). **The author or your legal reviewer confirms the date before it is filled in.**
2. **The terms page says `Most of our products are currently free to use`.** But AttriKit claims cost savings and outlast.ing is "real-money". **"Most" is the qualifier kept for paid products**; please confirm it holds — if it does not, this is the only potentially misleading sentence on the terms page.
3. **`og:site_name` on the two legal pages says `Coryso LLC`.** Everywhere else on the page it is `Coryso Studio`. This is not legal substance, it is a metadata bug, and it **must be fixed** (W3 §4.1 already gives both line numbers).

---

## 14. SEO reality check

### 14.1 The conclusion first

**This domain cannot win any head category term, and bending the copy toward category terms is a net loss.** The reason is structural, not a matter of ranking technique:

- The site has roughly **1,235 words** of crawlable prose in total (measured in W3 §1.1). At that size it does not even count as "relevant" for category terms.
- 5 of the 9 products have their own domain, and 4 have their "official page" on the Chrome Store / Raycast / GitHub. **Those platforms carry an order of magnitude more domain authority than coryso.com**; competing for the same term from this domain is competing with itself (W2 §3.1 ruled this; I agree).
- No backlinks, no update cadence, no depth. Copy cannot fix any of those.

**So the copy has exactly two SEO jobs**: ① hit the brand terms exactly; ② let scenario long-tail terms appear naturally in **product page body text** (not stuffed into titles).

### 14.2 Product by product: winnable / not winnable

| Product | Brand term (winnable) | Category term (not winnable) | Scenario term (the only one worth writing) | Verdict |
|---|---|---|---|---|
| **outlast.ing** | `outlast.ing` (≈0 volume) | — | — | **`outlast` is 100% owned by a horror game series.** Even the brand term only holds with `.ing` attached. **Give up every non-exact term** |
| **BlueNoise** | `BlueNoise extension` (new term, winnable) | `X noise filter` / `twitter reply filter` (the Chrome Store wins) | `filter replies on X locally` | brand winnable, scenario writable, category hopeless |
| **FoldLink** | `FoldLink` | `remove url tracking parameters` (held by big sites and tool directories) | `copy url as markdown from multiple tabs` | the scenario term **really is winnable**, but the battle is on `foldlink.app` |
| **Shipstry** | `Shipstry` | `product hunt alternative` (**completely unwinnable**, saturated with listicles and high-DA sites) | — | the brand term is new and has zero volume. **SEO value of this page ≈ 0; its value is entity and trust** |
| **Arclet Copier** | `Arclet Copier` | `copy url without tracking` (Chrome Store + big sites) | `copy current tab url as markdown chrome` | long tail worth a try, head terms hopeless |
| **Nookmark** | `Nookmark` | `bookmark manager` (**unwinnable**, a 20-year-old category) | `on-device ai bookmark descriptions` | **the youngest category term in the set** ("AI bookmark" is new), but the competition is already mature store listings |
| **Feishu Document Creator** | `Feishu Document Creator` / `Feishu Raycast` (Chinese-language query) | `raycast extension` (unwinnable; Raycast's own directory wins) | **`Feishu Raycast extension` (Chinese-language query) / `Lark Raycast`** | ⭐ **the most winnable term in the set.** A Chinese-language audience + Raycast + Feishu is a three-way intersection with very little supply. This is **the only one of the 9 products whose query ranks if the copy is right** |
| **Hugo Bear Neo** | `Hugo Bear Neo` / `Hugo Bear Blog` | `hugo theme` (unwinnable) | **`hugo bear blog theme` / `bear blog theme hugo`** | ⭐ the second most winnable. The competition is a single-digit number of GitHub repos |
| **AttriKit** | `AttriKit` | `ad attribution` / `post-purchase attribution` (**unwinnable**; the enterprise domains of Segment / Triple Whale / Rockerbox) | `self-hosted first-party attribution` | the only crack is the `self-hosted` qualifier. Head terms are absolutely hopeless |

### 14.3 Terms this domain cannot win (named, not skirted)

| Query | Why it cannot be won |
|---|---|
| `chrome extension` / `browser extension` | held by the Chrome Store itself and by aggregators; this domain will not reach page 3 |
| `bookmark manager` / `ai bookmark manager` | a 20-year-old category, dense with store pages and review sites |
| `hugo theme` / `best hugo themes` | held by aggregator lists (themes.gohugo.io) |
| `product hunt alternative` | hunting ground for listicles and high-DA content sites |
| `ad attribution` / `attribution software` | enterprise SaaS; backlink and content volume differ by three orders of magnitude |
| `regex tester` / `url encoder` / `url decoder` | **these three had volume historically, but the products behind them are dead** (Oregex / URLxcode). Using tombstone pages to chase them is a doorway page, worse than not trying. **Explicitly not doing it** |
| `z-library` / `z-lib` | legal and brand risk, plus dominated by high-authority domains. **Explicitly not doing it** |
| `outlast` | a horror game series. **Explicitly not doing it** |

### 14.4 Three actionable trade-offs

1. **Titles carry brand + scenario, never category.** Every `<title>` in §9 follows this: in `Nookmark — private AI bookmarks for Chrome`, `for Chrome` is the scenario and `bookmark manager` is the category — **I did not use the latter**.
2. **Scenario terms go in the first body paragraph, not the title.** The first sentence of each product page's `Why it exists` is the only place a scenario term may appear naturally.
3. **Do not build keyword pages for the graveyard.** Keep the 5 old project names as anchors (W2 §5.4 ruled this; I agree) and do not build URLs for them.

> **One honest line**: this site's SEO goal should change from "win category terms" to "hold all 9 brand terms on this domain + 2 genuinely winnable scenario terms (`Feishu Raycast`, a Chinese-language query, and `hugo bear blog theme`) + the graveyard as a credibility asset". **Seeing that clearly is more useful than pretending to win.**

---

## 15. Banned word list

> Test: could **another studio lift this word unchanged**? If yes, it is banned.

| ❌ Banned | Why (with in-site evidence) | ✅ Replacement |
|---|---|---|
| `revolutionize` / `disrupt` | no information, and it clashes with a small-tool positioning | name the specific action it replaces: `you copy one link instead of five` |
| `seamless` / `seamlessly` | **on the record**: current meta `work so seamlessly, you'll forget they're even there` | name the handover point: `the link lands where you already paste` |
| `effortless` / `frictionless` / `zero friction` | **on the record**: `zero friction` (Arclet), `effortless workflow` (Nookmark) | give the step count: `two clicks` / `one action` |
| `empower` | no object, no action | `you can …` + a concrete action |
| `cutting-edge` / `state-of-the-art` | expires on its own in six months | a version number or a date |
| `elevate` / `unlock` / `supercharge` | marketing verbs; readers are immune | delete the verb, keep the object |
| `robust` / `powerful` / `scalable` | undefined; **on the record**: `powerful, intuitive, beautiful` | give a number, or delete the sentence |
| `intuitive` / `beautiful` / `elegant` | evaluation over information. **On the record**: `Elegant solutions win.` | describe which step it removes |
| `delightful` / `with soul` / `with care` | **on the record**: `crafting digital products with soul`, `Code with care, build with delight` | delete. Charter §9.1 has already retired this class of slogan |
| `journey` | personifies a tool | `release` / a concrete time span |
| `workflow` (as subject) | abstract subject + circular reasoning (**on the record**: `effortless workflow`, `where inspiration meets workflow`) | make a person or a tool the subject: `you paste; it strips` |
| `lightning-fast` | **on the record** (Nookmark JSON-LD) | `opens on the same click`, or give a millisecond figure |
| `feature-rich` | **on the record** (Hugo Bear Neo JSON-LD) | list 3 specific features |
| `AI-driven` / `AI-powered` (as adjectives) | explains nothing | say what the AI **does**: `writes the description` |
| `craft` / `crafting` (as verbs) | **on the record** (meta description) | `build` / `make` |
| `world-class` / `best-in-class` / `game-changing` | unprovable | delete |
| `we're passionate about` | no information | say what you did and did not do |
| `immersive` / `next-generation` | no information | delete |
| `Learn More` / `Click here` / `Check it out!` / `Visit site` | **anchor-text violation** (W3 §3.8 A1). `Visit site` is the demo's nine-in-a-row repeat of it | name the target: `Add to Chrome` / `View on GitHub` / `Visit foldlink.app` |
| `NEW` without a date | W2 §6 para 1: an undated NEW is decoration | `Last ship: BlueNoise, August 2026` |
| `Coming soon` / `#` links | W2 §2.5: worse than not having the URL at all | do not build the page |

---

## 16. OPEN list (blocking items first)

| # | OPEN | What it blocks | Owner |
|---|---|---|---|
| **O1** | **a 150–200 word spoken account of each of the 9 products' origins** | **the only real gate**: `wordCount(body) ≥ 250` → all 9 detail pages | author |
| **O2** | ~~a 150–200 word origin account per product~~ → promoted to O1 | — | — |
| **O3** | whether `Code with care, build with delight` is formally retired | it is `Organization.slogan`, `WebSite.description`, and **`og:image:alt` on 4 pages**. Retiring it = 6 structured-data edits + 6 alt edits | author + Lead |
| **O4** | whether Nookmark's AI inference is local or remote | **legal**: whether the privacy page's "data does not leave the device" holds | author |
| **O5** | the concrete mechanism behind Shipstry's `community-driven` | that product's `summary` currently contains my inference | author |
| **O6** | the source for AttriKit's `80%+` and `1-hour` | whether a quantified claim can appear on the detail page | author |
| **O7** | Hugo Bear Neo's licence | `Licence` in the `Details` table is a mandatory field | author |
| **O8** | shipping the monogram tiles (emoji banned) | the demo's 🐦 / 🧸 emoji tiles already violate §7.2 | front end |
| **O9** | titles + dates + URLs for 3 posts | whether homepage section ⑥ can follow W2 (otherwise use the fallback) | author |
| **O10** | a new `Last updated` date for the legal pages | after the summary rewrite, `<time>` / JSON-LD / sitemap must move together | author |
| **O11** | whether the terms page's "Most of our products are currently free" still holds | the only potentially misleading sentence on the terms page | author |
| **O12** | whether `/studio/` reaches ≥300 words | if not, do not build the page; fold How we build back into the homepage (§1.6) | Lead |
| **O13** | homepage lede uses A (demo copy) or B (with category words) | §2 section ② | Lead |
| **O14** | whether `The store` stays (the metaphor comes from the reference site; most products are free) | §2 section ③ | Lead |

---

## 17. Conflicts with the charter and upstream documents

> Per the charter §6 contract: do not change upstream documents; record it here.

**Conflict 1 · W2 §5.8's homepage `h1` slot vs the demo.**
W2 asks for `h1` = "studio name + a one-line category definition"; the demo's `h1` is only `Coryso Studio`, with the definition in the `lede`. **This file adopts the demo** (reasoning in §2 section ②), with SEO handled by `<title>`. If the Lead wants strict compliance with W2, change it to `<h1>Coryso Studio — small software that stays out of the way</h1>` (56 characters) and delete the lede's first sentence — **but that puts three synonymous lines in one window**.

**Conflict 2 · W3 §4.1's canonical form vs the consolidated draft §1.3.**
The W3 examples are `/privacy`, `/terms`, `/graveyard` (no trailing slash); §1.3 rules for keeping the original slug + trailing slash. **Everything here follows §1.3**: `/privacy-policy/`, `/terms-of-service/`, `/graveyard/`.

**Conflict 3 · W3 §4.1's homepage description formula vs the demo.**
W3 asks the description to contain "2–3 product category words"; the demo's description only has `small software` and no category words. **This file uses the demo's description** (122 characters, compliant) and puts the category words in §2 section ② option B and in the `/products/` description. If the Lead picks option B, the homepage description should change to the version with category words at the same time.

**Conflict 4 · W1 §3.3's `:lang(zh)` line-height vs the 4px grid.**
If W1's `:lang(zh){line-height:1.75}` applies to an inline `<span>`, it pushes a 26px line to 28px and breaks the 4px grid in §4.1. **Suggestion**: restrict the declaration to block-level selectors (`p:lang(zh), li:lang(zh), div:lang(zh)`) and let inline Chinese inherit the English line-height. See §1.6.

**Conflict 5 · W2 §5.1's "3 fact numbers" vs the demo's ribbon.**
The demo puts the counts in the ribbon and section ② has no fact row. W2 requires 3 facts in section ②. **This file keeps both without duplicating**: the ribbon carries only "latest + date + internal link", section ② carries `Since · City · 9 live, 5 retired`.

**Conflict 6 · the demo's `<h2>` precedes its `<h1>`.**
The window's title-bar `<h2>About this studio</h2>` comes before `<h1>Coryso Studio</h1>` in the DOM, which creates a `heading-order` problem. This is a structural consequence of the layout, **not of the copy**, but the copy side can mitigate it without loss: where the title-bar text does not need to carry outline duty, replace the `<h2>` with `<p class="aq-titlebar-text">` and downgrade the semantics with `aria-hidden`. **This one is for the Lead / front end to rule on; I am only flagging it.**

**Conflict 7 · `99-design-spec.md` contradicts itself: R3's screenshot gate vs §7.2.**
The R3 row in §1.2 still says "≥250 words + ≥1 real screenshot"; §7.2 says "body length only, not screenshot count". This file follows §7.2. **The Lead needs to pin §1.2's R3 row and delete the screenshot clause**, otherwise the assertion count in `validate-content.mjs` cannot be determined.

**Conflict 8 · `40-stack.md`'s schema declares both `summary` and `metaDescription`.**
The field table in §2 lists 17–22 fields, including all four of `tagline` / `summary` / `metaTitle` / `metaDescription`. But G2 requires the product description to be **word-for-word identical across HTML / JSON-LD / meta description**. Two description fields = two sources of truth = the same failure mode as the live site's JSON-LD drift.
**Suggested ruling**: delete `metaDescription` and have `description` always read `summary`; or keep it but make `validate-content.mjs` assert `metaDescription === summary`. **Do not keep both without an assertion.**

**Conflict 9 · the demo uses emoji as icons.**
The demo uses emoji tiles for Feishu Document Creator (🐦) and Hugo Bear Neo (🧸); §7.2 has ruled that **emoji are banned as icons** and monograms are used instead. Those two cards are fine in voice and already non-compliant in implementation. This file keeps their emoji **only as fixture placeholders**; before release they become `F` / `H` monograms.

**Conflict 10 · the `summary` ceiling is exactly maxed out.**
`40-stack.md` V2 asserts `summary.length ≤ 155`; BlueNoise's `summary` in this file is **155**, the rest are 145–154. **It is legal but has zero headroom**: any later tweak fails the build. Adding punctuation to a `summary` means removing characters elsewhere in the same string.

---

## 18. One-page cheat sheet

```
site-wide quotas (assertable at build time)
  "doesn't …—it …"   0 new uses (quota of 1 already spent)
  abstract quality triads   0
  exclamation marks   0
  — site-wide   ≤10
  aphoristic paragraph endings   ≤2 (currently 1)
  hand-written counts   0 (always {nLive} / {nRetired})

three core rules
  1 concrete over evaluative: delete the adjective, information unchanged → delete
  2 the dash introduces facts only: what follows — must be a noun / number / checkable fact
  3 close on a fact: delete the last sentence, only mood is lost → delete

strings that must not change
  name (9 products) · epitaphs 1/2/3 (Oregex / Oh My Nav / Z-lib One)
  load-bearing legal sentences (§13.3) · the demo's three How we build items · the demo's Contact paragraph

strings that must change
  demo product card descriptions ×6 (abstract triads)
  demo's "Visit site" ×9 → named targets
  demo's Nine/9 ×4 → placeholders
  og:site_name "Coryso LLC" ×2 → "Coryso Studio"
  og:image:alt one slogan site-wide → redrawn per page
```
