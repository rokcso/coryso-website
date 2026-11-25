# 63 · UI Pass: Layout Doctrine, Materials and Colour Semantics

> **What this file is.** The decision record for one design pass over the built
> site. It records what the HIG's *layout* chapter actually requires (which
> `60-aqua-visual-reference.md` did not cover — that file measured materials),
> what changed, what was deliberately left alone, and which earlier statements
> are now superseded.
>
> **Status.** Implemented in `src/styles/aqua.css`, `detail.css`, `pages.css`
> and four components. Evidence labels follow `60` §0: **Verified** = quoted from
> an Apple HIG edition; **Measured** = read off a screenshot; **Ours** = a
> decision this project made and is not claiming as Apple's.

---

## 0. Method

Primary source for this pass: the **Layout Guidelines** chapter of the Apple HIG
(Leopard edition, 2008-06-09), read in full, plus the 2009 edition's Controls
and Window chapters. Second source: the corpus of 2009 HIG text cross-checked
against the 2002 and 2004 PDFs already cited in `61`.

The pass had one rule: **a visual value may change only if the record supports
it, and a UI problem may be fixed only at the layer that owns it.** Two of the
fixes below (the dock monogram, the undefined `--aq-border-soft`) are bugs, not
choices, and are listed as such.

---

## 1. What the layout chapter says (Verified)

These are quotations, and every one of them changed a number in the stylesheet.

**Centre equalization is a requirement, not a style.**

> "In Mac OS X, content should always be center-equalized in windows and panes."
> — Layout Guidelines

> "**Center equalization** simply means that the visual weight is balanced on the
> right and left side of the content area. It does not mean **center
> justification**, where the left and right sides of an imaginary vertical line
> drawn through the center of a window contain exactly the same number of items
> or characters."
> — Layout Guidelines

**Inconsistency is read as meaning.**

> "People tend to ignore symmetry and balance, but notice inconsistency. When
> there is inconsistency in a window users not only notice it, but often assume
> that there is a functional reason for the difference. To avoid misleading
> users, therefore, be sure that any inconsistencies in your window are there
> because you want to call attention to an element in the window."
> — Layout Guidelines

This is the sentence that turned a 12px misalignment into a defect rather than a
detail (R11 below).

**Spacing is on a 4px grid.**

> "All spacing between dialog elements involves a multiple of 4 pixels— 4, 8, 12,
> 16, 20, or 24 pixels."
> — Adopting the Aqua Interface, "Control Positioning in Dialogs"

**The numbered margins.**

| Rule | Value | Source |
|---|---|---|
| Window body margin, sides and bottom | **20px** ("18 also acceptable, but asymmetry is noticed") | Layout Guidelines |
| Title bar → first control | **14px** (12px to a tab view) | Layout Guidelines, Tab View Specifications |
| Between individual controls | **8px** | Layout Guidelines |
| Between push buttons, horizontal or stacked | **≥ 12px** (10 small, 8 mini) | Controls, Push Button Specifications |
| Above and below a horizontal separator | **12px** | Layout Guidelines |
| Between groups of controls | **12px** | Layout Guidelines |
| Section label → first control in the section | **8px** | Layout Guidelines |
| Between the content and a bottom-corner Help control | **≥ 16px** | Layout Guidelines |
| Alert side margin / bottom margin | **24px / 20px**, icon 64×64 | Layout Guidelines |
| Group box interior | 16px sides and bottom, 10px top | Layout Guidelines |

**Segments must be the same width.**

> "Be sure to make the width of each segment the same, because a segment of a
> different width might imply that it has different behavior or is of greater or
> lesser significance than the others."
> — Controls, Segmented Control Specifications

**Which is content and which is chrome.** The single most consequential quote
for this pass:

> "All window-frame areas have a gray gradient surface. In the window body,
> content views (such as text or column views) display a white background by
> default; the surrounding window-body background is a shade of light gray."
> — Windows, Window Appearance (10.5)

**Label effects are banned.**

> "Push button label text should not have a shadow or any other effects on it."
> — Controls, Push Button Specifications

**Fixed sizes, for reference** (unchanged by this pass, but it is why the button
scale below collapses to one size): push buttons 20/17/15px with 14/10px end
caps; text fields 22/19/15px target height; tab views 20/17/15px; segmented
control icons 17×15 at regular size.

---

## 2. Rulings

Numbering continues from `99-design-spec.md` §1; these are additive and none of
them overrides a ruling above them.

| ID | Ruling | Why |
|---|---|---|
| **R8** | **Two surface layers, not one.** A window body is `--aq-white`; a card, list body or group box is `--aq-surface-1` (`#f4f6f8`); `--aq-surface-0` (`#dfe4ea`) is only the desk. | The HIG's own model (§1). Before this pass `--aq-surface-1` was *both* the window body and the card fill — a gray card on a gray body on a gray page. Nothing read as an object because nothing was one. |
| **R9** | `--aq-surface-0` deepens `#e6e9ee` → `#dfe4ea`; `--aq-surface-1` `#f7f8fa` → `#f4f6f8`; `--aq-surface-2` `#dfe3e9` → `#e9edf1`. | The desk has to be *behind* the document. At 1.05:1 the old ground was invisible under the old body; a white document needs a ground that is measurably darker or it floats on nothing. Every pair re-measured in §4. |
| **R10** | **Spacing tokens on the 4px grid**: `--aq-gap-1…8` (4/8/12/16/20/24/32). Window body **20px**; between windows **32px**; control gaps **12px**; grid gaps **16px**. | §1's grid rule, plus the ratio that was broken: 30px between windows against 22px inside them is almost 1:1, so five windows read as one striped field. Separation must exceed insulation. |
| **R11** | **The title bar's horizontal padding equals the body's (20px).** | Apple aligns a window's text to one left edge; the HIG says readers *assume meaning* in a misalignment. The old 8px vs 22px put the bar's text 14px left of the content below it — for no reason a reader could act on. |
| **R12** | Window corner **6px** (measured ≈6px at 1×, `60` §3.3); wells and list rows **4px**; buttons stay 13px (half of 26). | A 4px window corner is visibly tighter than the measured object. One radius for "frame", a smaller one for "inset". |
| **R13** | **One button size.** 26px tall, 13px label, no label text-shadow, gloss clipped to the top 22%. The `--lg`/`--sm` sizes and `aq-btn--lg` are deleted. | Aqua shipped regular/small/mini and no "large"; 28px and 32px were web buttons wearing the material. 26px is the smallest height that clears WCAG 2.2 §2.5.8 (24px) — the same conflict `61` §11 records. The label goes 11px → 13px because 13 is the system font size, and the gloss is clipped by arithmetic, not taste: 22% of 26px is 5.7px and the 13px label's cap tops start at ~8px, so no glyph pixel ever sits on the highlight. |
| **R14** | **Blue is one thing again.** Product names are `--aq-text-primary` at rest and take the accent on hover; the selected tab is near-black (`#151515→#3f3f3f`), not navy. Blue remains for links and the default/primary button only. | `62` §1.6 measured Apple's own store grid: `strong` black, `#0085CF` on hover. Nine blue names spent the accent on the least actionable thing in the card. In Aqua blue means "this is the default action, Return fires it" (`60` §5.2) — a selected nav tab is not an action. The near-black selected state is the measured store sprite (`62` §1.3). |
| **R15** | **A card carries no hover lift, transform or shadow.** Hover feedback belongs to the two real links inside it. | A container that rises under the pointer promises an action it does not have — R6, and `61` §8's "match a graphic element with users' expectations of its behavior". The card is an `<article>`, not a link. |
| **R16** | **The graveyard is one inset list**, not five cards: a shared frame, hairline separators, rows that end at their content. | Five separate boxes with 14px of desk between them said "five unrelated objects", and each left a hole under a one-line name. Aqua's list idiom is a frame, a fill and rules. |
| **R17** | **One paragraph rhythm for prose (16/26); the small step (14/20) for card taglines.** | `--aq-t-small` is documented in the stylesheet as "secondary prose in cards, epitaphs" and the cards were not using it. 16/24 and 16/26 for the same 16px text in the same window was exactly the "font size and type should be consistent within a window" rule in `61` §6, inverted. |
| **R18** | **Two defects fixed.** `--aq-border-soft` was referenced by `.spec` but never defined, so the declaration was invalid at computed-value time; it now uses `--aq-hairline`. `.dock .monogram` had no background, so a product with no icon asset rendered white text on the shelf — invisible. | Both are bugs, not decisions. The dock one is why the same product looked fine in the grid and broken on its own page. |
| **R19** | Contact action aligns to its paragraph; app icon **128px** with an **88px** mark at a ~21% corner. | Centre equalization: a button 650px from its own paragraph is not balanced. 128px is the measured 1× icon size; ~21% is the squircle proportion rather than a freehand radius. |

---

## 3. Deliberately not done

| Thing | Why not |
|---|---|
| **Removing the window frame as a section container** | `62` §7.7 recommends it, and the argument is sound. It is also a change to information architecture and to `20-ia-wireframes.md`, not a UI pass: every page's heading structure, breadcrumb and JSON-LD assume a titled block. Recorded as open (O1), not silently changed. |
| **A 20px button** (Apple's regular size) | Fails WCAG 2.2 §2.5.8's 24px target floor. The conflict is real and stays decided in favour of the floor — `61` §11. |
| **Removing the Dock** | It is a real `<nav>` of real links (R6-compliant) and `20-ia` places it deliberately. `62` §7.8 would demote it; that is a separate IA decision. |
| **Removing the 🌻 epitaph mark** | The repo forbids emoji *as icons* (`ProductIcon.astro`), and this is a decorative mark restored by the author in `be7e1eb`. It is the one OS-drawn glyph on the site and it will render differently on macOS, Windows and Android. Flagged (O2), not removed. |
| **Rewriting `10-visual-language.md`** | Its §0.2/§1.1 surface tables and its §2.2/§5.2–5.4 chrome specs now lag the implementation (they still describe the navy title bar and traffic lights that `82edbe9` removed). Superseded in §5 below rather than edited in place, so the history stays readable. |

---

## 4. Verification

**Build.** `pnpm build` — 16 pages, no errors.

**Contrast.** Every pair re-measured against the surface it actually sits on.
(`#1f2328`/white 15.80, `#474d55`/white 8.53, `#5f666f`/white 5.81,
`#474d55`/well 7.88, `#5f666f`/well 5.36, `#175fb8`/white 6.24,
`#175fb8`/well 5.76, `#175fb8`/ground 4.88, `#282828`/title bar 9.00,
`#474d55`/title bar 5.21, tab label 7.27, selected tab 15.52,
button label 7.57–10.58, button border 11.94, input border 4.10,
focus ring 4.13 on white and 3.23 on the ground.) The lowest body-text pair on
the site is `#175fb8` on the ground at **4.88:1**, so the darker desk did not
cost legibility anywhere it carries text.

**Layout.** Measured in Chrome over CDP at 390 / 768 / 1440: `scrollWidth`
equals `clientWidth` at all three, and no element's right edge exceeds the
viewport. (A `--window-size=390` screenshot is misleading here — headless keeps
a wider layout viewport and crops the image; the emulated measurement is the
one to trust.)

---

## 5. Superseded in `10-visual-language.md`

| Line / section | Was | Now |
|---|---|---|
| §0.2 layer table, §1.1 Surfaces | L1 = window content area **and** cards | L1 = wells only; a window body is white (R8) |
| §1.1 values | `--aq-surface-0 #e6e9ee`, `-1 #f7f8fa`, `-2 #dfe3e9`, `-1-top #fbfcfd` | `#dfe4ea`, `#f4f6f8`, `#e9edf1`; `-1-top` deleted with the card gradients (R9) |
| §2.2, §5.2 | navy title bar, 28px, 20px white title | light measured ramp, 22px, 13px `#282828` — already true since `82edbe9`, never back-ported to this doc |
| §5.3 | traffic lights 11px, gap 8px | not rendered anywhere; the window is a titled region with no controls |
| §5.4 | `.aq-tabbar`, navy selected state | `.tabs`, near-black selected state (R14) |
| §5.5 (buttons) | three sizes incl. 32px "large" | one 26px size (R13) |
| §1.7 spacing | ad-hoc 22/26/30px | `--aq-gap-*` 4px grid (R10) |

---

## 6. Open

| ID | Item | Owner |
|---|---|---|
| **O1** | Window-as-section: keep or cut. `62` §7.7 says cut; this pass keeps it and makes it look like a document. Deciding needs a heading-structure audit across 16 templates. | design |
| **O2** | The 🌻 epitaph mark is the only OS-drawn glyph on the site; it does not render identically on the three platforms the font stack targets. Replace with a typographic mark (†) or keep as a deliberate exception? | author |
| **O3** | `10-visual-language.md` has not been reconciled with `82edbe9` or this pass. It is now the least accurate document in the record. | design |
