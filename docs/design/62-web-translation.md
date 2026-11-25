# 62 · How Apple Translated Aqua onto the Web (2001–2007)

> **What this document is.** A research record, not a spec. It answers one question: between 2001 and
> 2007, how did Apple turn a *desktop* interface into *web pages*, and where do today's Aqua tribute
> sites diverge from that? It exists because this project is a web page wearing a desktop skin, which
> is a category error waiting to happen, and the boundary is not obvious.
>
> **Evidence standard.** Every claim below is either (a) something I read out of an archived snapshot's
> HTML/CSS/assets, with the snapshot timestamp, or (b) explicitly labelled to the contrary:
> `GENRE` = a convention of modern tribute sites, `UNVERIFIED` = I could not confirm it,
> `DESKTOP` = a Mac OS X fact that the web cannot confirm. Nothing in this file is inferred from memory
> of what 2007 "felt like".

---

## 0. Conclusions at a glance

1. **Apple never put window chrome on a content page.** Across four snapshots spanning 2003–2008
   (a product page, two home pages, a store home) the page frame contained exactly zero title bars, zero
   traffic lights and zero Dock. The desktop appeared only as **a picture inside the article** — a
   256×210 screenshot of a whole Aqua desktop, and a 235×235 photo of the retail box. The desktop was
   *figure*, never *ground*.
2. **The chrome was bitmap.** In 2004 every navigation label on apple.com was a `<img>`. As late as
   2008 the Apple Store's global bar was one 982×152 PNG holding four states of up to eight tabs, with
   `text-indent: -9999em` hiding real text. The era's look was *pictures of a toolbar*, not a CSS system.
3. **Apple's own web chrome was not blue.** Measured from the store's nav sprite: a silver gradient
   `#cacaca → #848484`, hover `#929292 → #595959`, selected near-black `#141414 → #4e4f4e`. The blue
   happened in links and buttons, not in chrome.
4. **The most-copied genre signature is not what Apple did.** The 2007–08 Store's product grid was
   `li.product { width:120px; height:80px }` with **black** names that turned `#0085CF` on hover. The
   palette of the department stylesheet is `#000` (85 uses), `#666` (66), `#333` (59), `#999` (16), and
   `#0085CF` (9). A grid of bright-blue names is a **modern** convention.
5. **The page measure barely moved; the type did.** 680px shell with a 450px text column in 2003, 2004
   *and* early 2007. Body type was 10px (2003 base), 12px (2004 body), 10–12px (2008 store). Apple's own
   homepage today uses **17px**. Same company, same job, +42% type and +44% shell.
6. **Pinstripe was a band, not a texture.** The 2004 header background is a 1×52 GIF: one `#e9e9e9` line
   every 4px on white (1.21:1), behind a 52px strip of chrome, two darker rules under it. The
   content area beneath it is `background: #fff`. Nothing sat on the stripes but labels.
7. **The reference site's restraint is real and its numbers are not.** `aqua.duca.dev` reproduces the
   store's *structure* closely (5-segment silver bar with a black selected segment, a hairline breadcrumb
   with Help/Account/Cart on the right — that is genuinely what `#guide` + `#breadcrumb` + `#user_nav`
   were). But its palette fails AA where it is loudest: `#2f7de0` **3.85:1**, `#7a8089` **3.75:1**
   (3.49:1 on page), focus ring `#6cb0f7` **2.15:1**.
8. **The genre's unit of design is a desktop widget; the web's unit is a section.** That single
   difference generates almost every failure in §6.
9. **The most dangerous element for us is the one our own brief mandates**: §5 argument 2, "every
   content block is wrapped in an Aqua window". It is the one thing Apple's web never did, and it is
   what forces the traffic-light question to exist at all.
10. **Era-faithful small type is the trap, not the win.** Here the genre is *faithful* and the
    faithfulness is the bug (§6.4). We already ruled against it (brief §5 argument 4); this document
    supplies the evidence that the ruling is necessary rather than merely tasteful.

---

## 1. The real thing: the layout grammar, 2001–2007

### 1.1 The four snapshots this is based on

| # | Page | Snapshot | What it represents |
|---|---|---|---|
| S1 | `apple.com/macosx/` | `20031008122040` | The product-marketing page, tab-strip era |
| S2 | `apple.com/` | `20040403174238` | The home page, tab-strip era |
| S3 | `apple.com/` | `20070101144518` | The home page, four months before the iPhone redesign |
| S4 | `store.apple.com/` | `20080724093553` | The Apple Store, black-bar + store-chrome era |

Two structural eras, not one. Through S3 the page was a **680px centred column** with a two-row image
tab strip and a 450px text column. By S4 it was a **982px shell** with a 38px black-bar-with-sprite and a
`#primary`/`#module` box system. The 2003 design was still serving apple.com's home page in January 2007
— the same `#tabs` div, the same `/main/css/global.css` — so "the 2001–2007 look" is one continuous
design, and the redesign that people remember as "the Apple look" landed *after* the period we cite.

### 1.2 S1–S3: the 680px page

```
+--[ 52px tiled pinstripe band, full viewport width ]--------------------+
|            [ 725px two-row tab strip · every label an <img> ]            |
|   Apple Store iPod+iTunes .Mac QT Support MacOSX  32px                 |
|   (o) HotNews Switch HW SW M4M Edu Pro Biz Dev   20px                  |
+------------------------------------------------------------------------+

                              680px centred
                        +----------------------------------------------+
                        | #content  450px              | #sidebar 200px |
                        | h1 24px · body 12px          | 40px buy badges |
                        | prose · images floated l/r   | 10px link lists |
                        |----------------------------------------------|
                        | #breadcrumb  10px · centred                  |
                        | #footer  10px · 1px #a1a5a9 rule             |
                        +----------------------------------------------+
```

Numbers, all read from the archived stylesheets:

- `#main, #breadcrumb, #footer { width: 680px }`; `#content { float:left; width:450px }`;
  `#sidebar { float:right; width:200px; font: 10px ... }` — `apple.com/main/css/global.css`, `20040403174238`.
- Type ramp in the same file: `body { font: 12px 'Lucida Grande' … }`, `table, td { font: 10px … }`,
  `h1 { 24px }`, `h2 { 16px }`, `h3 { 12px }`, `h4 { 10px }`. The *default* size for tabular content was
  **10px**.
- The 2003 product page's `fonts.css` declares `font: 10px 'Lucida Grande', Geneva, Verdana, Arial,
  Helvetica, sans-serif` and sizes 9/10/11/12/13/14/15/16/18/24 (`20031008122040`). Its widths: 680, 215,
  200, 170.

**The pinstripe.** The header band's background is one image, `1bg.gif`, 1×52 px, tiled horizontally.
Decoded pixel column, top to bottom: `#fafafa / #e9e9e9 / #fafafa / #ffffff` repeating on a **4px
period** for the first 30 rows, then `#b4b4b4` at row 32, a soft `#fbfbfb → #e0e0e0` gradient, `#848484`
at row 48, `#c7c7c7`, `#f9f9f9`. So: a very low-contrast pinstripe, a shadow line, a gradient, and a
rule — a *band with a bottom edge*, 52px tall, and nothing else. The page body underneath is
`background: #fff`. (`20040403174238`, `http://a772.g.akamai.net/7/772/51/6c91a531b2fde3/www.apple.com/t/2002/us/en/i/1bg.gif`)

### 1.3 The navigation tab strip

Two rows, both made entirely of images, both inside one `<div id="tabs">`:

| Row | Height | Form | Items |
|---|---|---|---|
| Primary | 32px | flat row of `<img>`, no separator art | Apple 118 · Store 98 · iPod+iTunes 98 · .Mac 98 · QuickTime 98 · Support 98 · Mac OS X 117 |
| Secondary | 20px | **capsule** — `1.1left.gif` 21px + ten `<img>` segments + `1.1right.gif` 22px | Hot News, Switch, Hardware, Software, Made4Mac, Education, Pro, business, Developer, Where to Buy |

Total secondary width 725px, each segment its own bitmap at its own width (71, 55, 71, 66, 78, 72, 38, 65,
75, 91). Every `<a>` carried an `onclick="adclick(...)"` tracker and an `alt` on the image — the label
lived in `alt`, not in text. (`20040403174238`)

By S4 this had become **one 38px bar** with seven items at a fixed 103px each, `line-height: 38px`, and
`text-indent: -9999em` over real text:

```css
#globalheader { width: 982px; height: 38px; }
#globalheader #globalnav li { float: left; width: 103px; }
#globalheader #globalnav li a { height: 38px; line-height: 38px;
  overflow: hidden; text-indent: -9999em; width: 103px;
  background-image: url("i/aos/global/nav/globalnavbg.png"); }
/* over -38px, pressed -76px, on -114px */
```
(`20080724093553`, `store.apple.com/rs1/css/aos-global.css`; sprite is 982×152 — four 38px states.)

Measured from that sprite, centre column, y=0→35 with a 2px black rule at the bottom:

| State | Gradient | Meaning |
|---|---|---|
| normal | `#cacaca → #c3c3c3 → #a4a4a4 → #848484` | light top, dark bottom = raised |
| hover | `#929292 → #838383 → #6e6e6e → #595959` | same curve, darker |
| pressed | `#3c3c3c → #6f6f6f → #828282 → #6e6e6e` | **inverted** = pushed in |
| selected | `#141414 → #1d1d1d → #393939 → #4e4f4e` | near-black tab, rounded top corners |

Two things follow. First, the inversion-on-press is the actual mechanic; a static "black selected
segment" without its four companions is one quarter of the object. Second, the labels were **bitmaps with
baked-in embossing** — a dark glyph with a light 1px shadow below on the light states, inverted on the
dark ones. Rendering the same labels as live CSS text gets you the geometry and loses the light.

### 1.4 The breadcrumb bar

S4's bar is the ancestor of everything the genre calls a "breadcrumb bar":

```html
<div id="guide"><div id="guide_wrap">
  <ol id="breadcrumb">
    <li id="bc-home"><a class="home">Home</a></li>
    <li class="title"><span>Welcome to the Apple Store</span></li>
  </ol>
  <div id="user_nav"><ul><li>Help</li><li>Account</li><li>Cart</li></ul></div>
</div><div id="guide_wrap_btm">&nbsp;</div>
```
```css
#breadcrumbs { font-size: 11px; color: #444; height: 36px; line-height: 34px;
  font-weight: bold; background: url(...breadcrumb_bg.png) no-repeat; }
```
And `breadcrumb_bg.png` is **980×35, filled `#fdfdfd`, with a 1px `#e5e5e5` line at the top and at the
bottom**. That is the entire material: near-white, two hairlines, one small grey Apple glyph at the left
as the home crumb (`a.home { width:15px; padding-top:36px; overflow:hidden }`).

No gradient. No glass. No folder icon. No bevel. This is the single most mis-remembered object in the
genre after the Dock.

### 1.5 The left rail

The store's sidebars were image-flyouts with product thumbnails (`macbook.gif`, `ipodnano.gif`,
`ipodclassic.gif` … — `store.apple.com/Catalog/global/nav/css/lateral-nav.css`, `20110617052012`), and
the *content* grouping on the home page was headings over bare tiles:

```html
<div class="module_top">&nbsp;</div>
<div id="aos_family">
  <h2>Apple Family</h2>
  <h3>iPhone</h3>
  <ul id="family-iphone" class="first-row"> … </ul>
  <h3 class="xs">iPod</h3>
  <ul id="family-ipod" class="hc first-row"> … </ul>
</div>
```
So the "left rail with navy headers" is not visible in this snapshot. `h2`/`h3` were **plain black text
over the grid**; the only decorated heading in the sample is the footer module's `h2 > span`, which is an
image-replaced label ("Why Buy at the Apple Store"). **A navy gradient panel header is `GENRE` for the
period we cite — `UNVERIFIED` against Apple's web of 2007–2008.** (Dark gradient section bars do appear
in *later* Apple Store designs; I did not check when they started, so this is a boundary, not a denial.)

### 1.6 The product grid

This is the finding I did not expect. Cell markup, verbatim (`20080724093553`):

```html
<li class="product" id="family-prod-nano">
  <a href="/us/browse/home/shop_ipod/family/ipod_nano"><span>
    <img src="…/new.png" class="new-icon" alt="NEW">
    <img src="…/shelves/ipodnano.jpg" alt="">
    <br/>
    <strong>iPod nano</strong> From $149
  </span></a></li>
```
```css
li.product { position: relative; float: left; width: 120px; height: 80px; }
ul#family-iphone a:hover strong,
ul#family-servers a:hover strong,
ul#business-selects a:hover strong { color: #0085CF; }
```

Read that twice. The cell is **120×80**, it has **no border, no background, no radius, no shadow**, the
name is a `<strong>` that is **black by default and cyan on hover**, and the price is inline text after
it. The blue in the grid is a *hover* state, not a resting colour. `#000` appears 85 times in the
department stylesheet; `#0085CF` nine times.

Boxes on the store were reserved for **editorial**: `.module_top` + `.modulecontent` + `.module_btm`
three-slice rounded panels around promos and the "Why Buy at the Apple Store" footer block — i.e. the box
marked *"this is not a list, this is an argument"*.

### 1.7 The "buy" button

The 2003 software page's purchase control is `buynow06232003.gif`, `20031008122040`, **40×40**:

- a **circle**, not a capsule, not a pill;
- gradient `#92c7ef` (top) → `#51a6e5` → `#1d8ddc` (bottom), with a 1px lighter rim at the very top;
- white text `#f5f9ff`, **two lines**, "Buy" / "Now", ~9px, tight;
- a soft grey drop shadow below (`#bcbdbe`, `#e8e8e8`).

No specular horizon, no inner bevel, no arrow disc, no chevron. And it repeated twice in a 215px rail,
under the product name and price, both as plain text.

**`UNVERIFIED`:** the 2008 Store's "Add to Cart" treatment. The department CSS has no button art I could
isolate, so I decline to describe it.

### 1.8 The footer

S1–S3: `#footer { font-size: 10px; border-top: 1px solid #a1a5a9 }` — one hairline, centred 10px text,
a search form, "Site Map | Search Tips", "Visit the Apple Store online or at retail locations ·
1-800-MY-APPLE", a country `<select>`, then "Contact Us | Terms of Use | Privacy Policy", then the
copyright. Small print had its own class name: `.sosumi { font-size: 10px !important; color: #76797c }`
— yes, named after the system alert sound. The web's legal text was already a separate typographic
register, and Apple had a word for it.

S4: a `module footerblock` — an image-headed panel of four feature cells (icon, `h3`, `p`, right-aligned
`p.more > a "Learn more"`), plus a "Check your order" panel. The `p.more` right-aligned "Learn more" is
the era's link idiom and it survives usefully.

### 1.9 What was *not* carried over from the desktop

Presence of desktop vocabulary in the four snapshots' page frames:

| Desktop object | On S1 | S2 | S3 | S4 |
|---|---|---|---|---|
| Window title bar as a page/section frame | no | no | no | no |
| Traffic lights | no | no | no | no |
| Dock | no | no | no | no |
| Menus / menu bar | no | no | no | no |
| Sheets, drawers, palettes | no | no | no | no |
| Blue gel | **yes**, 1 (buy button) | no | no | no |
| Pinstripe | no | **yes**, header band only | no | no |
| Rounded three-slice panel | — | — | — | **yes** (modules) |
| Segmented capsule | no | **yes** (secondary nav) | yes | no |
| Desktop screenshot | as a figure, 256×210 | no | as a 640×360 movie | as shelf thumbnails |

The desktop appeared, but only in the last row: as content.

---

## 2. What was deliberately left out, and how the exception was framed

**The restraint.** On S1 the whole page is prose. Long prose — three paragraphs of 60–120 words per
product feature, fourteen feature entries, a sidebar of news and press quotes. The only furniture is a
tab strip, a hairline, and two 40px blue circles. The page's job was to be *read*, so the desktop was
banned from the frame.

**The exception, and its framing.** Where the desktop did appear, it appeared as a **captioned figure
inside the text column**:

- `index_ubershot_010503.jpg`, 256×210, alt "Uber Screen Shot" — a photograph of a complete Aqua desktop:
  blue background, two windows with title bars and traffic lights, Safari's brushed-metal chrome, and a
  Dock with eleven icons and running indicators. It sits in the 450px column, between two paragraphs,
  below a heading about Safari.
- `jagbox06232003.jpg`, 235×235 — a 3-D photograph of the retail box, on white, with a soft shadow. The
  *marketing object*, not the interface.

The framing was: **a figure with an alt text, at figure scale** (256px wide in a 450px column, i.e. 57%
of the measure), inside an argument, captioned by the surrounding prose. The page did not become the
desktop; it contained a picture of it.

The 2007 home page pushed this furthest and still obeyed it: `#billboard > #movie` was a **640×360
QuickTime movie** of the product, with a JS-off fallback image — the desktop as *motion picture content*
in a 680px column, beside a headline and an "all new ads →" link.

**Why this is the most useful finding in the file.** A picture of an interface is a claim about a
product. A frame of an interface is a claim about *this page* — it says "this is a window, these are its
controls, this is its title". On a marketing page that claim is false, and the falser it is the more the
page has to work to deny it (greyed traffic lights, `aria-hidden`, no hover, no cursor change — our own
R6 workaround, which is an answer to a problem Apple never created).

---

## 3. Typography on the web

**The stack was the desktop's stack.** Not a lookalike:

| Snapshot | Declared stack | Source |
|---|---|---|
| 2003 product page | `'Lucida Grande', Geneva, Verdana, Arial, Helvetica, sans-serif` | `fonts.css`, `20031008122040` |
| 2004 home + all pages | `'Lucida Grande', Geneva, Arial, Verdana, sans-serif` | `global.css`, `20040403174238` |
| 2008 store | `'Lucida Grande', Geneva, Arial, Verdana, sans-serif` | `aos-global.css`, `20080724093553` |

Same typeface as the OS, three sizes apart. Platform-specific variants show up too: the 2003 file also
declares `Helvetica, Arial, sans-serif`, `Verdana, Geneva, Arial, Helvetica, sans-serif` and even
`Times, serif` for different sections — a reminder that a "font stack" in 2003 was a per-tag decision,
not a token.

**The compromises, as numbers.**

| Role | 2003 | 2004 | 2008 store | apple.com today |
|---|---|---|---|---|
| Body / `table, td` | 10px | 12px (body), **10px** (tables) | 10–12px | **17px** |
| `h1` | 24px | 24px | 16px bold | 32–40px |
| `h2` | 18px | 16px | 12px bold | 21px |
| Small print | 9–10px | 10px `.sosumi` | 10px | 12–14px |

So the honest statement of the compromise is not "Apple used a different font on the web" — it is
**"Apple used the same font at 10–12px, and let tables default to 10px, because 10px Lucida Grande on a
2003 1024×768 panel was legible and the page had to fit 680px"**. Three concessions are visible in the
CSS and all three are legibility concessions: a hard `!important` on `.sosumi`; an explicit
`10px/14px` and `10px/1.7em` line-height on small text (`aos-global.css`); and bold as the default for
11px breadcrumbs (`font-weight: bold` at 11px, `#444` — small text compensated with weight, not size).

`DESKTOP` for context: Aqua's own controls were 13px. Nothing in the web CSS I read uses 13px as a base.
The web was *smaller than the desktop it was imitating* — an inversion worth remembering, because it
means "13px like Aqua" is already a compromise in Aqua's favour, and our 16px body is a bigger one.

---

## 4. Density and scanning

**Above the fold.** S2 at 800×600, from declared pixel sizes: 52px header band + 345px hero (255×345 +
415×345 image pair) + 29px "Hot News" ticker = 426px, then the four-promo row begins. So one screen held
**one hero and a ticker**; the promos were half-visible. At 1024×768 the whole hero, ticker and promo row
fitted, and the footer was one scroll away. The 2004 home page is roughly 1.3 screens tall.

**S3** is the same shell with a 640×360 movie in place of the 690px image pair, four 180×120 promo tiles,
and a utility table (`#options`) carrying the retail-store finder.

**S4** is much denser: 20 `class="product"` tiles on the home page (`20080724093553`), plus three
`.module` panels, a four-cell `footerblock` and two update panels — inside 982px. The tiles are 120×80
against a 980px measure, so a shelf row holds up to eight. That is a *catalogue*, and the density is
appropriate to a catalogue.

**The measure.** 450px of text at 12px is roughly 70 characters; a 200px/215px rail beside it. Today's
equivalent is 65–80 characters in a 980–1200px shell at 17px. **The character measure has barely
changed in twenty years. The shell grew ~45% and the type grew ~42%.** Modern practice did not fix the
line length; it fixed the size and the width. That distinction matters for us: copying a 13px body does
not reproduce 2005, it reproduces 2005's *size* while keeping 2026's *viewport* — the worst of both.

**Scanning.** The era's scanning devices were: a two-level tab strip (where am I), a bold 11px breadcrumb
(how did I get here), an `h1` at 2× body size (what is this), a right rail of 40px buy buttons and 10px
links (what can I do), and `p.more` right-aligned "Learn more" (where next). No cards, no shadows, no
hover lifts. Structure was carried by **weight contrast and one hairline**, not by containers.

---

## 5. The modern retro-Aqua genre

### 5.1 Three sub-genres, three different objects

| Sub-genre | Examples | What the unit of design is | Relationship to Aqua |
|---|---|---|---|
| **Component kit** | `aqua.duca.dev` · `skeuomorph.krzysztof.studio` · `willmeyers/aqua-ui` · `nyteshade/ne-aqua-components` · `Vequan23/osx-components` | a widget: Button, Tabs, Window, Dock, iPod | Rebuilds the **desktop's controls** as web components, for use inside *other* products |
| **Store-parody marketing page** | `aqua.duca.dev`'s own home page | a product tile in a shop | Wears the **2007 Apple Store's page chrome** and merchandises the components as goods |
| **Desktop simulator** | `os.ryo.lu` | the whole desktop | Ships a **working OS shell**: virtual filesystem (IndexedDB), real windows, 31 apps, audio subsystem, AI assistant, an Electron build |

`aqua.duca.dev` is two of the three at once, which is why it is a good reference and a dangerous one.

**One detail worth stealing.** ryOS — the most complete Aqua simulation in this list — writes its own
documentation in `"Geneva", system-ui, sans-serif` on white with black text and underlined `#00f`
links. The person who built the most convincing fake Aqua desktop chose **not** to set the prose in it.
That is independent evidence for the visual layering principle in the brief §4.

### 5.2 Conventions of the genre, sorted

| Convention | Verdict | Evidence |
|---|---|---|
| Silver gradient nav bar with hairline-separated segments | **faithful** | matches the 4-state store sprite (`20080724093553`) |
| Near-black selected segment, rounded top corners | **faithful** | sprite state at `−114px`, `#141414→#4e4f4e` |
| Hairline breadcrumb strip with Help/Account/Cart on the right | **faithful** | `#guide` + `#breadcrumb` + `#user_nav`: `#fdfdfd`, `#e5e5e5`, 36px, 11px bold |
| Three-slice rounded module panel for editorial blocks | **faithful** | `.module_top` / `.modulecontent` / `.module_btm` |
| Right-aligned `Learn more ›` inside a module | **faithful** | `p.more` in `.modulecontentwrap` |
| Blue gel capsule for primary actions | **faithful in kind, exaggerated in scale** | Apple's was a 40×40 circle, 9px text (`buynow06232003.gif`); the genre's is a 160×36 pill with a gloss band and a `›` disc |
| Pinstripe everywhere, including behind body text | **exaggerated** | Apple's was a 52px band, 1px `#e9e9e9` per 4px on white (1.21:1), content on `#fff` |
| Windows / traffic lights as *product thumbnails* in a grid | **faithful** | Apple's own images were windows-in-a-picture (the 256×210 desktop shot) |
| Windows / traffic lights as *page section containers* | **exaggerated — no precedent** | not present on any of S1–S4 |
| Dock as *page navigation* | **exaggerated — no precedent** | a Dock appears only inside the 256×210 screenshot |
| Bright-blue product names in a grid | **anachronistic** | real grid was black, `#0085CF` on hover only |
| Prices, "$0", "Ships within 24 hours", "Checking stock…", NEW/SALE badges as *content* | **anachronistic** | `GENRE`. Stores had these; they marked real inventory. A component page has none |
| Navy gradient panel header | **`GENRE` / `UNVERIFIED` for 2007–08** | no such header in S4; group headings were black `h2`/`h3` |
| Body text at 10–13px | **faithful** | 10–12px everywhere in the period |
| Lucida Grande as the typeface | **faithful** | same stack, 2003 → 2008 |
| `border-radius` on every panel | **anachronistic in technique** | the era used image slices (`searchfield_leftcap.png` 20px + `_repeat` + `_rightcap.png` 10px; `module_top`/`_btm`) because IE6/7 had no radius |

---

## 6. The failure modes — each with something I actually found

### 6.1 Gloss eats contrast

Measured from the reference's own token list, on its own surfaces:

| Pair | Ratio | Passes? |
|---|---|---|
| `#2f7de0` product name on `#f7f8fa` | **3.85:1** | fails 4.5 for body text; the name renders 13px bold, which is not "large text" |
| `#2f7de0` on page `#eef0f3` | **3.59:1** | fails |
| `#7a8089` price line on `#f7f8fa` | **3.75:1** | fails |
| `#7a8089` on `#eef0f3` | **3.49:1** | fails |
| `#6cb0f7` focus ring on `#f7f8fa` | **2.15:1** | fails 1.4.11 (needs 3:1) |
| `#33383f` body ink on `#f7f8fa` | 11.11:1 | fine |

The genre's loudest colours are its least legible, and the failure lands precisely on the two things a
visitor must read: the item's name and its price. Apple's own grid — the thing being referenced — was
`#000` on white. **The genre dimmed the one part of the reference that was already accessible.**

### 6.2 Decoration competing with content

On the reference home page every tile is a *picture of an object* — an iPod, a window, a three-icon
Dock, iChat bubbles, a switch, a slider, a striped progress bar, an avatar — and every one is framed by
chrome: navy panel headers, NEW/SALE badges, `Learn more ›` pills, "Special pricing available", "Gift
wrap". The sentence that actually tells you what the thing is arrives in 11px grey under a picture of a
different thing. Content is the fourth layer.

The structural tell: the "Checking stock…" loader is *inline in the merchandise grid*, next to "hover
me" and "gift wrap". Those are not three facts about products; they are three demos wearing price tags,
and the grid reads as inventory anyway.

### 6.3 An interface metaphor that promises interactions the page does not have

Verbatim from the reference: `Buy now ▸` → `/docs/cursor`; `From $0`; `Ships within 24 hours`;
`Checking stock…`; `Special pricing available`; `Cart` in the utility strip. Every one of these is a
**commerce claim with no commerce behind it**. "Buy now" is a promise to take money; it opens a docs
page. "Checking stock…" is a spinner that resolves to nothing, forever.

This is not a small joke that everyone is in on. It is the exact mechanism our brief's R6 was written
against ("purely decorative fake controls are not allowed") — and it shows why R6 must be applied to
*semantics*, not just to hit targets. A grey traffic light is legal under R6 because it *refuses* the
affordance. A purchase button that leads to documentation is illegal under R6 even though it is fully
clickable, because the affordance it makes is false.

### 6.4 Era-appropriate type in an era of different pixels

The genre runs 11–13px body because 2007 ran 10–12px. That is faithful, and that is the problem:

- Apple's own web moved 12px → **17px** for the same job between 2004 and now (`global.css`
  `20040403174238` vs `homepage.built.css`, 2026). The company that made the look abandoned the size.
- A 13px setting on a 680px column in 2005 is not the same object as 13px on a 1180px column in 2026:
  the same glyph count now sits in a much wider field, so the text block reads as *denser and smaller*
  than the period page it is imitating, while the user's expectation has moved to 16px+.
- Apple itself compensated in CSS with weight (11px bold breadcrumbs) and hard line-heights. Copying the
  size without the compensation copies the problem and drops the fix.

### 6.5 The frame error — ground vs figure

This is the one that is specific to us. The genre's component kits are *widgets for someone else's app*,
so a window with traffic lights inside them is a truthful object: it really will be interactive. A
marketing page has no such alibi.

If you make the desktop the **ground**, three things follow mechanically:

1. Every section needs a title bar, so every section gets **two headings** — the bar's label and the
   semantic heading beneath it, or one heading doing two jobs, which the wireframes then have to police.
2. Every section now has **three controls in its corner** that do not work, so you must spend design
   budget explaining why they are grey (our R6/OPEN-3 does exactly this, at length).
3. The reader must parse an OS hierarchy (windows, z-order, sheets) that carries no interaction, so
   hierarchy becomes decoration. When hierarchy is decoration, nothing is prominent.

Apple avoided all three by keeping the desktop in a 256×210 box with an `alt` attribute. The escape
hatch is not cleverness, it is **scale**: a window drawn at 256px reads as a picture of a product; a
window stretched to 1180px reads as a claim about the page.

---

## 7. What a modern marketing site should keep

Ranked by what earns its place. "Earns" = it carries information a visitor needs, at a contrast and size
that survive 2026.

1. **The segmented tab strip as primary navigation.** Keep. It is the era's real navigation form *and* a
   real control, it compresses 4–5 destinations into 44px, and it has a genuine selected state (which the
   sprite proves was a real state, not a taste choice). Render it as **live text at 13px**, not bitmaps:
   the emboss was a Photoshop convenience, and reproducing it in CSS costs contrast for a 2px shadow.
2. **The hairline breadcrumb strip.** Keep, exactly as measured: near-white, two 1px rules, 11–12px
   bold. It is faithful *and* it is the cheapest orientation device on a 16-page site — and it does not
   pretend to be a location bar with a folder icon, which it never was.
3. **The three-slice rounded module with a right-aligned `Learn more ›`.** Keep for *editorial* blocks
   only — the one thing Apple actually used boxes for. The rule that falls out of S4: **a box means
   "this is an argument, not a list"**. Everything in a box is a claim; lists and grids get hairlines.
4. **Pinstripe as a band.** Keep, but as Apple had it: one 40–52px strip behind the header, 1px on a 4px
   period at 1.21:1. Drop it anywhere text must be read. Its job is to say "the chrome is above this
   line"; behind prose it says "this is a texture" and costs legibility for nothing.
5. **The gel button, at control scale.** Keep for real actions, at 32–40px tall with 13px label. The
   period object was 40×40 with 9px text; the genre's 160×36 gloss pill is a different, later object.
   A button that is the size of a sentence is a hero image that lies about being pressable.
6. **Monogram tiles.** Keep, and label them honestly: they are **neither** Apple nor the genre — they are
   our invention, an editorial fallback for a missing icon. Since Aqua's whole vocabulary is iconography,
   a site about nine products with three real icons *must* have a dignified fallback; a hashed-hue
   monogram is more honest than a stock glyph or an emoji.
7. **Cut: window chrome as the section container.** This is the element I would remove, and it is the
   biggest deviation from the evidence in the file. See §8 and §9.
8. **Cut: the Dock on product pages.** It is defensible (real `<nav>`, real links, no JS, one template)
   and I would still cut it, because it is the only element whose *entire* justification is "it looks like
   the reference". A 10-icon Dock at the foot of a 2.5-screen product page is a second navigation whose
   items are already in the breadcrumb, the footer and the product matrix. If it stays, it should be
   demoted to a plain "other products" list with icons — same links, no shelf, no magnification.

---

## 8. Verdict table — the elements this site currently uses

Columns: what it is in Apple's web of the period (exit: whether it existed there at all), and what to do.

| Element | Faithful / exaggerated / anachronistic | Keep / drop |
|---|---|---|
| **Segmented tab bar** | **Faithful in form** — 2-row `<img>` strip (2004), 38px 4-state sprite with black selected state (2008). **Exaggerated in execution** — ours is live CSS text at 44px; the period object was bitmaps with baked embossing, and 38px tall | **Keep**, as one 44px row of live 13px labels. Drop the emboss. Keep the black selected state — it is the best-evidenced thing in the whole vocabulary |
| **Breadcrumb strip** | **Faithful** — `#fdfdfd` fill, 1px `#e5e5e5` top and bottom, 36px, 11px bold `#444`, home glyph at left, utility links right | **Keep**, with those exact materials. Do not add glass, gradient, or a folder icon |
| **Pinstripe** | **Faithful only as a band** — 1px `#e9e9e9` per 4px on white, 52px tall, behind chrome; content on `#fff` | **Keep as a band. Drop behind text.** If a branch needs texture behind prose, it is wrong |
| **Gel buttons** | **Faithful in kind, exaggerated in scale** — real 2003 control was a 40×40 circle, `#92c7ef→#1d8ddc`, two 9px lines. A wide gloss pill with a `›` disc is a later Apple-Store idiom the period does not show | **Keep at 32–40px tall, 13px label, for real actions only.** Drop the `›` disc unless the label is a next-step link |
| **Navy panel headers** | **`GENRE` for 2007–08 / `UNVERIFIED`** — S4's group headings were black `h2`/`h3`; the one decorated module heading was an image-replaced `h2 > span` | **Keep at most one**, as the single section header that marks "this block is an argument" (it does exist as a *pattern* in later Apple Stores). Do not use it as a recurring wallpaper; every navy bar devalues the tab bar's black |
| **Window chrome (as section container)** | **Anachronistic — no precedent** | **Drop.** Not present on any of S1–S4, and the source of the double-heading and fake-control problems |
| **Title bars** | **Anachronistic as page furniture; faithful as figure caption** | **Drop as page furniture.** Keep only where a *real* `<details>`/`<summary>` collapses — i.e. the title bar of a genuinely collapsible region. Otherwise the bar is a heading wearing a costume, and the heading should just be an `h2` |
| **Inactive traffic lights** | **Anachronistic** — Apple's web never rendered them on a page. `DESKTOP`: inactive windows do dim their lights, so the *idea* is era-true, but the *web* evidence is zero | **Drop.** They are the visible tip of the window-chrome decision; if §7.7 is cut, these go with it, and R6/OPEN-3 stops being a question anyone has to answer |
| **Dock (on product pages)** | **Exaggerated — no precedent.** A Dock appears only inside the 256×210 desktop screenshot | **Drop** (or demote to an icon list). It duplicates the breadcrumb, matrix and footer |
| **Monogram tiles** | **Anachronistic** — neither Apple nor the genre; iconography was always real bitmaps | **Keep** as a labelled fallback. A grid of nine products with three icons needs a dignified default, and this is the honest one |

---

## 9. Conflicts with the charter

Recorded per the ticket contract, not edited into the charter.

**C1 · Brief §5 argument 2 vs the evidence.** "Every content block is wrapped in an Aqua window: title
bar (with traffic lights) + content area." Across four snapshots spanning the entire period, Apple's web
never did this on a content page. The argument is the site's largest unforced departure from its own
reference, and it is what makes OPEN-3 (traffic lights) and the double-heading problem exist. Options, in
order of fidelity: (a) cut window chrome to figures only, as Apple had it; (b) keep one window per page
around a real screenshot; (c) keep as specified, but then stop describing the site as faithful to the
2007 web — it would be faithful to the *2001 toolbar* and to the *genre*.

**C2 · Brief §4 "Conclusion from both" leans on the genre for the shell.** "The shell takes A's glass."
`A` is `aqua.duca.dev`, a component kit. Its glass is faithful to the *tab strip* and the *panels*, and
fails AA on its links, prices and focus ring (§6.1). Taking "A's glass" for the shell must therefore mean
A's *materials*, not A's *palette* — which is what R1/§11.2 already concluded for different reasons. This
document agrees with §11.2 and adds the measured mechanism.

**C3 · navy panel headers are treated as period vocabulary in the wireframe vocabulary.** They are not
verified for the period. If they are kept (§8) it should be on the grounds that they read as "a section
header", not on the grounds that Apple's 2007 web had them.

---

## 10. Sources

Wayback Machine snapshots — replay as `https://web.archive.org/web/<timestamp>/<url>`; assets read with
the `id_` modifier.

| Timestamp | URL | Used for |
|---|---|---|
| `20031008122040` | `http://www.apple.com/macosx/` | S1: product page grammar, `fonts.css`, buy button, screenshots, prose density |
| `20031008122040` | `.../main/css/fonts.css` (via `a772.g.akamai.net/7/772/51/69f7ea30c2e30c/...`) | 10px base, type ramp 9–24px, widths 680/215/200/170 |
| `20040403174238` | `http://www.apple.com/` | S2: two-row image tab strip, hero + promos |
| `20040403174238` | `.../main/css/global.css` | 12px body, 10px tables, 680/450/200 grid, `.sosumi`, footer rule |
| `20040403174238` | `.../t/2002/us/en/i/1bg.gif` | the 1×52 pinstripe band, decoded to `#e9e9e9` / 4px |
| `20070101144518` | `http://www.apple.com/` | S3: `#tabs` still in service; 640×360 `#movie`; 4× 180×120 promos |
| `20070102203154` | `http://store.apple.com/` | the Store's redirect stub (shows the WebObjects path) |
| `20080724093553` | `http://www.store.apple.com/` | S4: store structure, 20 product tiles, module system |
| `20080724093553` | `store.apple.com/rs1/css/aos-global.css` | 982/38/103 metrics, 4-state sprite offsets, breadcrumb 11px/36px, search-field trio, 10–12px type |
| `20090421062617` | `store.apple.com/rs1/css/i/aos/global/nav/globalnavbg.png` | sprite 982×152; state gradients sampled |
| `20090421062617` | `.../nav/breadcrumb_bg.png` | 980×35, `#fdfdfd`, 1px `#e5e5e5` top and bottom |
| `2008…` | `store.apple.com/Catalog/regional/amr/css/aos-dept.css` | `li.product` 120×80, `strong` black → `#0085CF` on hover, palette census |
| `20110617052012` | `store.apple.com/Catalog/global/nav/css/lateral-nav.css` | the sidebar was an image flyout |
| live, 2026 | `https://www.apple.com/v/homepage/a/styles/homepage.built.css` | 17px body, SF Pro — the then/now |
| live, 2026 | `https://aqua.duca.dev/` + `/docs/{introduction,window,theming}` | genre conventions, token palette, "brushed metal" window, store parody |
| live, 2026 | `https://os.ryo.lu/docs/overview` | the simulator sub-genre; `Geneva, system-ui` docs |

Genre items cited for the survey only, not used as evidence about Apple: `skeuomorph.krzysztof.studio`,
`willmeyers/aqua-ui`, `Vequan23/osx-components`, `nyteshade/ne-aqua-components`, `gregnazario/retro-ui`,
`lazizbekravshanov/mitame`, `retrostrap.dev`, `webdev.teknium.io/d/retro3/demos/aqua-pinstripe-desktop/`,
`codepen.io/andrewmillen/pen/RwqBMrO`.

**Explicitly `UNVERIFIED`:** the 2008 Store's Add-to-Cart button art; whether a navy gradient panel
header existed on Apple's web in 2007–2008; the exact diameter of Aqua's desktop traffic lights; whether
the 2007–08 store home's left rail carried a decorated header outside the `#aos_family` sample.
