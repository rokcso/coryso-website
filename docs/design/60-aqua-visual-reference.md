# 60 · Aqua Visual Reference, 2001–2007

> Research record for the Aqua-tribute surfaces. Scope: Mac OS X 10.0 through 10.5,
> plus the Apple web idiom of 2001–2007 where it is explicitly distinguished.
>
> This file is evidence, not a specification. It does not change any token or rule.
> Where it disagrees with `10-visual-language.md`, the disagreement is catalogued in §10.

---

## 0. How to read this document

| Label | Meaning |
|---|---|
| **Verified** | Stated by Apple in a Human Interface Guidelines (HIG) edition or measured directly from a 1× screenshot. Source URL given. |
| **Interpretation** | An inference from the evidence. Always labelled; never presented as Apple's word. |
| **UNVERIFIED** | No source found. The entry says what was found instead. |

**Measurement method.** Screenshots were read at native resolution with Pillow; pixel
coordinates are given so every number can be re-checked. Antialiased edge pixels are
counted in "bounding box" figures and excluded from "solid" figures. Nothing was measured
from a JPEG. Where a figure comes from an Apple HIG illustration, it is labelled as such
and not used for pixel values (those figures are print-scaled, 90–206 ppi).

**Measurement corpus.**

| Image | Size | Use |
|---|---|---|
| [Ars Technica, Jaguar title bar](https://cdn.arstechnica.net/wp-content/uploads/archive/mac-os-x-10.3/titlebar-jaguar.gif) | 360 × 22 | 1× crop; title-bar height, stripes, gradient |
| [Ars Technica, Panther title bar](https://cdn.arstechnica.net/wp-content/uploads/archive/mac-os-x-10.3/titlebar-panther.gif) | 360 × 22 | same crop, next release |
| [Ars Technica, Jaguar menu](https://cdn.arstechnica.net/wp-content/uploads/archive/mac-os-x-10.3/menu-jaguar.gif) | 280 × 220 | stripe period behind menu text |
| [DrJava on Tiger](https://upload.wikimedia.org/wikipedia/commons/c/c1/Drjava-screen-osx.png) | 1024 × 692 | full window; title bar, lights, gradient |
| [NeoOffice on Tiger](https://upload.wikimedia.org/wikipedia/commons/4/4c/NeoOffice_2.2.2_patch_7.png) | 946 × 670 | RGBA; corner radius from alpha edge |
| [Firefox 3 on Tiger](https://upload.wikimedia.org/wikipedia/commons/e/ee/Firefox_3.0.3_running_on_Mac_Tiger.png) | 1023 × 718 | Aqua scrollbar width |

Two independent screenshots (DrJava, NeoOffice) return identical title-bar and
traffic-light geometry, and the two Ars crops are exactly 22 px tall. That mutual
agreement is why the pixel values below are treated as verified.

**Relation to the other research records.** `61-hig-principles.md` covers what Apple's
written rules required; `62-web-translation.md` covers how Apple rendered Aqua on
apple.com. This file covers the OS materials themselves, measured. They were written
independently and converge on one point that matters: the stripe cycle. The Jaguar menu
measured here is `233, 250, 255, 250` (`#e9e9e9 / #fafafa / #ffffff / #fafafa`), and §2
of `62-web-translation.md` decodes Apple's 2004 `1bg.gif` header as
`#fafafa / #e9e9e9 / #fafafa / #ffffff` on the same 4 px period. Same construction, same
contrast, two different surfaces six years apart.

---

## 1. Eras and drift

Aqua is not one material. It changed on four occasions in five years.

| Release | Date | Title bar | Pinstripes | Controls | Notable |
|---|---|---|---|---|---|
| **10.0 Cheetah** | Mar 2001 | 22 px, striped, active **and** inactive | Title bars, menu bar, menus, dialogs, Dock | 20 px, gel capsule, default button pulses | Genie minimize, Dock bounce, translucent menus/dialogs |
| **10.1 Puma** | Sep 2001 | unchanged in the sources consulted | unchanged | unchanged | Dock badge notifications ("10.1 and later", HIG) |
| **10.2 Jaguar** | Aug 2002 | 22 px, still striped | Dock loses its striped background; widgets "subtly revised" | 20 px, revised gel | Dock becomes uniformly transparent |
| **10.3 Panther** | Oct 2003 | 22 px, **stripes removed**, plain vertical gradient | "nearly invisible" in menus; gone elsewhere | 20 px; flatter | Brushed-metal Finder, source lists, menu separators return |
| **10.4 Tiger** | Apr 2005 | 22 px, unified with toolbar | Gone from main windows; survives in some utilities | 20 px | Unified title/toolbar style |
| **10.5 Leopard** | Oct 2007 | 22 px, unified by default, grey gradient frame | Gone | 20/22 px depending on control | Brushed metal abolished |

**Verified:** the 2000 Aqua description explicitly places stripes on "both the active and
inactive window title-bars", and on "the menubar, pull-down menus, and dialog boxes"
([Ars Technica, Quartz & Aqua, Jan 2000](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html)).
The same article names the traffic-light metaphor and the hover glyphs.

**Verified:** Jaguar's Dock lost the pinstriped background and became "a simple, uniformly
transparent rectangle"; the Aqua widgets for "buttons, pop-up menus, sliders" were
"subtly revised" ([Ars Technica, 10.2 Jaguar](https://arstechnica.com/gadgets/2002/09/macosx-10-2/)).

**Verified:** Panther removes the stripes from title bars and heavily subdues them
elsewhere: "The pinstripes in the menu background are nearly invisible in Panther. This is
true everywhere the generic pinstripe background is used in the OS… they have been
eliminated entirely from window title bars" ([Ars Technica, 10.3 Panther](https://arstechnica.com/gadgets/2003/11/macosx-10-3/)).

**Verified:** Tiger introduces the unified title/toolbar window ("it's simply a variant of
the normal (non-metal) Aqua window style… a checkbox option called 'Unified
title/toolbar'") ([Ars Technica, 10.4 Tiger](https://arstechnica.com/gadgets/2005/04/macosx-10-4/)).
Apple had pre-announced the look before release ([Daring Fireball, Oct 2004](https://daringfireball.net/2004/10/themes)).

**Verified:** Leopard abolishes brushed metal outright: "In Mac OS X v10.5 and later, there
are no brushed metal windows… all windows display the title bar unified with the toolbar, if
a toolbar is present" ([Apple HIG, Windows, 2009](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGWindows/XHIGWindows.html)).
The same chapter describes the Leopard frame as "a gray gradient surface" with no visible
side frame.

**On the term "Aqua 2.0".** **UNVERIFIED as Apple language.** None of the HIG editions
examined (2002, 2004, 2005, 2009) uses it. The Panther-era HIG still says only "Aqua"
([Apple HIG, Aug 2004](https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf)).
"Aqua 2.0" is best treated as a community/retrospective label (**Interpretation**).

---

## 2. Pinstripes

### 2.1 Construction (measured)

The stripe is **not** one white line on a flat field. It is a 4 px cycle with **two**
1 px features: a near-white line and a distinctly darker line, with two mid-tone rows
between them. The whole cycle is then modulated by a vertical gradient.

**Jaguar title bar**, column x = 220 of the 360 px crop
([image](https://cdn.arstechnica.net/wp-content/uploads/archive/mac-os-x-10.3/titlebar-jaguar.gif)):

| y | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 255 | 255 | 241 | 234 | 241 | 254 | 240 | 233 | 240 | 253 | 238 | 229 | 235 | 248 | 232 | 224 | 228 | 240 | 225 | 217 | 221 | **127** |

Read the cycle from y = 5: `254, 240, 233, 240` → `253, 238, 229, 235` → `248, 232, 224,
228` → `240, 225, 217, 221`. The **period is exactly 4 px**; the white line is 1 px; a
darker line sits two rows below it; the base falls from ~255 to ~217 across the 22 px.

**Jaguar menu**, column x = 180 of the 280 px crop
([image](https://cdn.arstechnica.net/wp-content/uploads/archive/mac-os-x-10.3/menu-jaguar.gif)):

| y | 3 | 4 | 5 | 6 | 7 | 8 (selection) | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 250 | 233 | 250 | 255 | 250 | — | — | 255 | 250 | 233 | 250 | 255 | 250 | 233 | 250 | 255 | 250 |

Period 4: `233, 250, 255, 250`. The white line `#ffffff` is adjacent to a dark line
`#e9e9e9` and two rows at `#fafafa`. This is the same four-value cycle that
`62-web-translation.md` §2 decodes from Apple's 2004 web header image — the material was
carried from the OS to the website unchanged.

**Verified numbers:**
- Period **4 px**, one 1 px near-white line, one 1 px darker line. Measured above.
- White/dark pair contrast in the menu: **1.21:1** (`#ffffff` against `#e9e9e9`; WCAG
  relative-luminance calculation).
- The stripes sit on a gradient, not on a flat base (title bar: ~4–5 levels per cycle).

**Interpretation:** the pattern reads as a fine ridge — light line above, shadow line
below — which is why it survives at such low contrast. A single white line on a flat field
(repeating-background with an empty gap) is a different material: flatter, and it loses the
"machined" ridge.

### 2.2 Where they appeared

| Surface | Evidence |
|---|---|
| Window title bars, active **and** inactive | [Quartz & Aqua, 2000](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html) |
| Menu bar, pull-down menus, dialog boxes | same |
| Dock background (10.0–10.1) | [Jaguar review](https://arstechnica.com/gadgets/2002/09/macosx-10-2/) says the Dock lost its "pinstriped background" in 10.2 |
| Window bodies and toolbars | [Brent Simmons, May 2005](https://inessential.com/2005/05/26/os_x_user_interface_trend_goodbye_strip.html): "Remember how even title bars had stripes" |

**Verified:** in Jaguar the stripes ran **behind menu item text** — the measured menu crop
shows the 4 px cycle in the unselected rows and a solid selection colour only on the
highlighted row. So "pinstripes are never behind text" is not an Aqua rule; it is a
legibility decision made later (see §10, item 13).

### 2.3 Removal, and why

**Timeline (verified).**
1. **Panther (10.3), Oct 2003** — removed from window title bars; heavily subdued
   everywhere else ([Ars Technica](https://arstechnica.com/gadgets/2003/11/macosx-10-3/)).
2. **Tiger (10.4), Apr 2005** — gone from the main windows and the new unified toolbar;
   still present in some utilities ([Brent Simmons](https://inessential.com/2005/05/26/os_x_user_interface_trend_goodbye_strip.html)).
3. **Leopard (10.5)** — gone from the chrome entirely.

**Why.** Apple published no rationale that I could find; that is **UNVERIFIED as an
official statement**. The contemporaneous reasoning is consistent:

- **Legibility.** "Window title readability is improved with the removal of the
  pinstripes, but the pinstripes never appeared behind the window title in classic Mac OS
  anyway. If improved readability was the goal, there was no need to remove the stripes
  entirely." ([Ars Technica, Panther](https://arstechnica.com/gadgets/2003/11/macosx-10-3/))
- **Aesthetic fatigue.** "The stripes didn't wear well… people were already getting tired
  of the stripes." ([Brent Simmons](https://inessential.com/2005/05/26/os_x_user_interface_trend_goodbye_strip.html))

**Interpretation:** the removal is best read as a two-step retreat driven by perceived
busyness behind small text and by changing taste, not by a documented performance problem.
No source in this corpus attributes it to GPU cost; the stripes were a tiled bitmap and the
cost argument is unsupported.

---

## 3. Window chrome

### 3.1 Title bar height

**Verified: 22 px, including a 1 px bottom border.** Three independent lines of evidence:

1. The Ars Technica crops are **360 × 22** — the crop boundary is the title bar boundary
   ([Jaguar](https://cdn.arstechnica.net/wp-content/uploads/archive/mac-os-x-10.3/titlebar-jaguar.gif),
   [Panther](https://cdn.arstechnica.net/wp-content/uploads/archive/mac-os-x-10.3/titlebar-panther.gif)).
2. Measured in two full screenshots: the bottom border occupies y = 21 and content begins
   at y = 22 (DrJava, NeoOffice).
3. Contemporaneous developer notes: "In Aqua-land, it's currently 22 pixels"
   ([Borkware](http://www.borkware.com/quickies/one?topic=NSWindow)); "the titlebar is 22
   pixels high using the Apple developer's tool Pixie"
   ([Qt-interest, 2010](https://lists.qt-project.org/pipermail/qt-interest-old/2010-September/027131.html)).

So: **21 px of face + 1 px border**. The title text is vertically centred in the 21 px face.

### 3.2 The face, measured

**Tiger** (DrJava and NeoOffice agree exactly), column through the bar away from text:

| y | 0 | 1 | 2 | 3–5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 249 | 239 | 232 | 230 | 228 | 227 | 226 | 224 | 223 | 221 | 219 | 217 | 215 | 214 | 211 | 209 | 207 | 204 | 202 | **140** |

Hex: `#f9f9f9` at the top edge, `#e6e6e6` plateau at y 3–5, falling linearly to `#cacaca`,
then a 1 px `#8c8c8c` border.

**Panther** is identical (`249, 239, 232, 230 … 202, 140`). **Jaguar** is the same shape
with stripes (`255 → 217`, border `#7f7f7f` / 127). This is a single monotonic vertical
gradient with **no mid-bar dark band and no bottom re-lightening**.

**Interpretation:** the top two rows (249, 239) are an inner highlight, not a gloss layer.
There is no separate 50%-height sheen on an Aqua title bar; the whole 21 px face is one
gradient.

### 3.3 Radius, shadow, frame

- **Corner radius ≈ 6 px.** Measured from the alpha edge of
  [NeoOffice](https://upload.wikimedia.org/wikipedia/commons/4/4c/NeoOffice_2.2.2_patch_7.png):
  the opaque boundary at the top-left runs `(5,0) (3,1) (2,2) (1,3) (1,4) (0,5)`; a
  quarter-circle of R = 6 fits within 1 px. **Verified by measurement**; Apple never
  published a window radius.
- **Drop shadow.** Present and soft; the front window casts "a transparent shadow on the
  window behind it"
  ([Quartz & Aqua, 2000](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html)).
  Exact offset, blur and opacity: **UNVERIFIED** — no Apple document specifies them.
- **Frame.** One 1 px border; in Leopard, "no window-frame surface is visible on the sides
  of windows" ([HIG](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGWindows/XHIGWindows.html)).
- **Title text.** Dark, not white: sampled `#282828` in the NeoOffice title. Apple's HIG
  does not state a title-bar font size; the measured cap height is consistent with the
  13 pt system font (**Interpretation**).

### 3.4 Active, key, inactive — three states, not two

**Verified (2002 HIG, Windows, p. 81):** "The active window is frontmost and is visually
distinct from the other windows onscreen. **The controls in active windows have color;
controls in inactive windows do not.**"
([HIG 2002](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf))

**Verified (Leopard HIG):** three states are distinguished:
- **Key** — title-bar controls have colour.
- **Main but not key** — "active, but clear, controls"; both main and key are active.
- **Inactive** — "a lighter shade of the window-frame color"; controls have no colour.
([HIG, Windows](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGWindows/XHIGWindows.html))

Apple's own illustration of the three states:
[wn_main_key_inactive.jpg](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/art/wn_main_key_inactive.jpg).

**Interpretation:** the direction of the inactive change matters. Inactive is *lighter and
less saturated*, never darker. A dark title bar with grey lights is not a state Aqua
produced.

---

## 4. Traffic lights

### 4.1 Meaning and order

**Verified:** "The colored buttons are meant to resemble a traffic light: red to close the
window (stop), yellow to minimize the window (slow), and green to zoom the window (go)."
([Quartz & Aqua, 2000](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html))
Order is fixed at red, yellow, green from the left; the same article notes the cluster's
placement made the close button "much more prone to accidental clicks".

### 4.2 Rollover state (often forgotten)

**Verified:** "Glyphs also appear inside the widgets when the mouse is nearby ('x' for
close, '-' for minimize, and '+' for zoom), **even if the window is in the background**."
([same](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html))

So the buttons have at least three visual states: plain gel, glyph-on-hover, and
uncoloured (inactive). A static grey disc is the inactive state only.

### 4.3 Geometry (measured)

Measured identically in DrJava and NeoOffice, top-left of the window:

| Property | Value | Method |
|---|---|---|
| Left inset to first pixel of colour | **8 px** | x = 8 in both screenshots |
| Box width incl. antialiasing | **14 px** (x 8–21, 29–42, 50–63) | chromatic-pixel bounding box |
| Solid diameter | **≈ 12–13 px** | interior after 1 px antialias |
| Gap between boxes | **7 px** (x 22–28) | arithmetic |
| Centre-to-centre pitch | **21 px** | 14.5 → 35.5 → 56.5 |
| Vertical centre | **y ≈ 11.5** in a 22 px bar | bounding box 6–17 / 7–18 |

**Was this a documented constant?** Partly. Apple fixes the **set, order and placement** —
"The only controls that belong in a title bar are the close, minimize, and zoom buttons"
([Leopard HIG](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGWindows/XHIGWindows.html)) —
and the window server draws them, so applications cannot lay them out freely. But the
**numeric geometry was not published** in the HIG editions examined: **UNVERIFIED as a
documented pixel constant**. The numbers above are measurements, not Apple's published
values.

### 4.4 Colour (sampled, Tiger)

Sampled at y = 11 through each button's centre (x = 14, 36, 56) in
[DrJava](https://upload.wikimedia.org/wikipedia/commons/c/c1/Drjava-screen-osx.png):

| Light | Centre | Bright lower area | Rim |
|---|---|---|---|
| Close (red) | `#ea7870` | `#faaf9f` (y 14) | `#591014` |
| Minimize (yellow) | `#fcc757` | `#ffec79` (y 13) | `#7a3013` |
| Zoom (green) | `#a0d85b` | `#d1ff8a` (y 14) | `#1e4111` |

**Interpretation (shading):** the luminance profile is not a simple top-lit sphere. The
top-centre is the *darkest* part of the body, a thin bright rim runs around the top, and the
lower half brightens toward a near-white bottom edge. That is a jelly/translucent read —
light appearing to pass through the body — not the standard "white gloss on the top half"
button treatment. Values above are point samples; they will vary by release and by display
colour profile.

### 4.5 States

| State | Appearance | Source |
|---|---|---|
| Key window | Full colour | [Leopard HIG](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGWindows/XHIGWindows.html) |
| Main, not key | "active, but clear" — uncoloured, still active | same |
| Inactive | No colour (grey) | [HIG 2002, p. 81](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf) |
| Pointer near | x / − / + glyph inside the disc | [Quartz & Aqua](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html) |

---

## 5. Gel / Aqua controls

### 5.1 The size scale

**Verified** — push button heights, from the HIG editions of 2000–2005:

| Size | Height | End caps | Label font | Source |
|---|---|---|---|---|
| Regular ("full size") | **20 px** | 14 px | 13 pt system font | [HIG 2002, p. 121](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf); [HIG 2004, p. 156](https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf); [Tiger HIG](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf) |
| Small | **17 px** | 10 px | 11 pt small system font | same |
| Mini | **15 px** | — | 9 pt mini system font | [HIG 2004, p. 156](https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf) |

- **There was no "large" control size.** All editions examined list "regular, small, and
  mini" only ([Tiger HIG](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf);
  [Leopard HIG, Controls](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGControls/XHIGControls.html)).
  A 32 px control is not an Aqua size.
- Text input fields are a different scale: **22 / 19 / 15 px**
  ([HIG 2004, p. 188](https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf);
  [Leopard HIG, Controls](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGControls/XHIGControls.html)).
- Standard OK/Cancel width: **68 px** (2004) / **69 px** (2000–2002); spacing **12 px**
  regular, 10 px small, 8 px mini
  ([HIG 2004, p. 156](https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf)).

### 5.2 Colour semantics

**Verified:** "All push buttons are clear except the default button—the button selected by
pressing the Return key—which uses the default color (in addition to pulsing)."
([HIG 2002, p. 121](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf);
same in [HIG 2004](https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf)
and [Tiger HIG](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf).)

This is the single most consequential semantic in the whole system: **blue means "this is
the default action, and Return will trigger it"**, not "this is the important button". A
blue button that is not the Return default is, in Aqua terms, lying.

**Verified:** the default button **pulses**: "A default button has color and pulses to let
the user know that it is the default."
([Tiger HIG](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf); repeated in
[HIG 2002, p. 121](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf).)

### 5.3 Gloss, pressed state, and the label

- **Label.** Push-button text is the 13 pt system font (Lucida Grande), per the 2002 HIG
  quoted above. The 2009 HIG adds a rule that matters for us: "Push button label text
  should not have a shadow or any other effects on it"
  ([Leopard HIG, Controls](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGControls/XHIGControls.html)).
  **Interpretation:** in 10.0–10.4 the white-on-blue label did carry a subtle dark emboss;
  Apple's later guidance removed it. This is an era-dependent detail, not a constant.
- **Gloss.** The HIG documents no gloss stops. **UNVERIFIED** as a specification. The
  measured traffic lights (§4.4) and the visual record show a bright upper region and a
  saturated lower body; the exact ramp is not published.
- **Pressed.** **UNVERIFIED** in Apple documentation. **Interpretation:** in the visual
  record the button darkens and the glyph appears to sit lower; the capsule shape is
  retained. There is no documented inversion of the gradient.
- **"Label avoids the highlight."** This is an implementation strategy, not an Aqua rule.
  Aqua centres the label on the button and lets the gloss pass behind it; legibility comes
  from the white-on-saturated-blue contrast and the emboss. A gloss clipped to 45% so the
  label sits on the dark half is a legitimate accessibility adaptation, but it is **not**
  what the system did (**Interpretation**).

---

## 6. Typography

**Verified** — the system fonts, by size class:

| Role | Font | Source |
|---|---|---|
| System font | **Lucida Grande Regular 13 pt** | [Tiger HIG, Text](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf); [HIG 2002, p. 121](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf) |
| Small system font | Lucida Grande Regular 11 pt | [Tiger HIG](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf) |
| Mini system font | Lucida Grande Regular 9 pt | [Tiger HIG](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf) |
| Emphasized | Lucida Grande Bold (same sizes) | same |

- **Controls and chrome** use 13 pt; small controls 11 pt; mini 9 pt. The canonical
  20 px control is consistent with 13 pt text plus padding; Apple's own explanation of the
  22 px text field is that it accommodates a system font "16 pixels high without line
  spacing" ([HIG 2004, p. 188](https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf)).
  **Interpretation:** the same arithmetic explains the 20 px button.
- **Window titles.** The HIG does not give a title-bar font size. Measured glyph height is
  consistent with 13 pt bold (**Interpretation**).
- **Content text.** The HIG sets no body size for document content; applications chose it.
  A 16 px web body size is therefore neither Aqua nor anti-Aqua — it is a web decision.
- **Measure and leading.** **UNVERIFIED.** No line-length or line-height rule appears in
  the 2002, 2004, 2005 or 2009 HIG chapters examined. A 640 px measure and a 26 px leading
  are ours, not Apple's.
- **End of the era.** OS X Yosemite (10.10, 2014) replaced Lucida Grande with Helvetica
  Neue ([Macworld, Oct 2014](https://www.macworld.com/article/223585/hands-on-with-os-x-yosemite-design-changes.html)).

---

## 7. Depth and light

**Verified:** "All Aqua interface elements have a common light source **from directly
above**, not from the upper-left corner as in Mac OS 9 and earlier."
([Tiger HIG, Icons](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf))

That single sentence governs the whole material system: highlights on the top edge, shade
on the bottom edge, gloss bands horizontal, no diagonal gradients.

- **Shadows.** Windows cast soft shadows; the front window's shadow falls on the window
  behind ([Quartz & Aqua](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html)).
  Drawers slide out "displaying shadowing that makes it look like a desk drawer"
  ([Tiger HIG, Windows](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf)).
  Numeric shadow parameters: **UNVERIFIED**.
- **Inner highlights.** Every raised control carries a 1 px light top edge and a darker
  bottom edge; this is visible in the measured title bar (249/239 at the top, 140 border at
  the bottom) and in the bevels of textured windows
  ([HIG 2002, p. 73](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf)).
- **Translucency.** Used to convey depth and relationship, not as decoration: translucent
  menus and dialogs in 10.0, and the Dock's uniform transparency from 10.2. The HIG's
  framing is "Transparency used to convey meaning"
  ([Tiger HIG, Icons](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf)).
- **Z-order.** **Verified:** "each document exists in its own layer… A window's depth in
  the layers is determined by when the window was last accessed"; bringing a document
  forward brings "that document, and all open utility windows" forward
  ([HIG 2002, p. 70](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf)).
  Utility windows float above documents; menus and sheets are drawn above the window they
  belong to. There is **no published numeric z-index scale**; the convention is relational,
  not a token ladder.

---

## 8. Motion vocabulary

| Effect | Trigger | What it does | Source |
|---|---|---|---|
| **Genie** | Minimize / double-click title bar | Window appears to be sucked into its Dock tile; shift-click plays it in slow motion | [10.0 review](https://arstechnica.com/gadgets/2001/04/macos-x/); [HIG 2002, p. 87](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf) |
| **Dock bounce** | Launch, or Notification Manager | Icon bounces while the app opens; bounces for attention, and should be switchable off | [HIG 2002, p. 42](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf) |
| **Poof** | Dragging a proxy object out of the Dock/toolbar | Object disappears in a puff of smoke; cursor becomes the poof cursor | [Tiger HIG, Cursors](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf) (cursor documented; smoke animation details **UNVERIFIED**) |
| **Sheet slide** | Opening a document-modal dialog | "displayed as an animation that appears to emerge from the window's title bar"; window moves aside if the sheet would overflow the screen | [HIG 2002, p. 97](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf) |
| **Menu fade** | Deselecting a menu | Menus "fade away" rather than vanishing instantly | [Quartz & Aqua](https://archive.arstechnica.com/reviews/1q00/macos-x-gui/macos-x-gui-5.html) |
| **Pulsing default button** | Continuous | The default button breathes to mark the Return action | [HIG 2002, p. 121](https://daringfireball.net/misc/2026/07/2002%20Aqua%20Human%20Interface%20Guidelines.pdf) |
| **Drawer slide** | Opening a drawer | Slides out from beneath the window with shadow | [Tiger HIG, Windows](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf) |

**Guidance on purpose.** **Verified:** "When used sparingly, animation is one of the best
ways to show a user that a requested action is being carried out… You should consider using
such subtle animation to enhance feedback in your user interface."
([Tiger HIG](http://www.multimedialab.be/doc/tech/doc_osx_hi_guidelines.pdf))

**Durations and easing: UNVERIFIED.** The HIGs give purpose, not milliseconds. No Apple
document in this corpus specifies a genie duration, a bounce period, or a sheet-slide
timing. Any millisecond value in our stylesheet is ours.

---

## 9. What Apple abandoned, and why

| Element | Removed | Replaced by | Reason | Source |
|---|---|---|---|---|
| Dock pinstripes | **10.2 Jaguar** (2002) | Uniform transparency | Not stated; part of Jaguar's flattening | [Jaguar review](https://arstechnica.com/gadgets/2002/09/macosx-10-2/) |
| Pinstriped title bars | **10.3 Panther** (2003) | Plain vertical gradient | Readability of the title; fatigue | [Panther review](https://arstechnica.com/gadgets/2003/11/macosx-10-3/), [Simmons](https://inessential.com/2005/05/26/os_x_user_interface_trend_goodbye_strip.html) |
| Pinstripes generally | **10.4 Tiger** (2005), completed | Flat / white surfaces; unified toolbar | Same; new unified style displaced the striped toolbar | [Simmons](https://inessential.com/2005/05/26/os_x_user_interface_trend_goodbye_strip.html), [Tiger review](https://arstechnica.com/gadgets/2005/04/macosx-10-4/) |
| Brushed metal | **10.5 Leopard** (2007) | Unified grey gradient frame | Apple ruling: "there are no brushed metal windows"; no rationale published | [HIG 2009](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGWindows/XHIGWindows.html) |
| Heavy gloss / gel | Gradual: Tiger → Leopard → **Yosemite 10.10** (2014) | Flat fills, vibrancy, Helvetica Neue | Retina legibility and the post-iOS-7 redesign | [Macworld, Yosemite](https://www.macworld.com/article/223585/hands-on-with-os-x-yosemite-design-changes.html) |
| Aqua scrollbars | **10.7 Lion** (2011) | Overlay scrollers, hidden by default | Trackpad/iOS-style scrolling; the old bars were "fat and candy blue" | [Lion review](https://arstechnica.com/gadgets/2011/07/mac-os-x-10-7/) |

Two useful quotes:

- Lion, on how long the scrollbar survived: "While the rest of the Aqua interface was
  refined—edges sharpened, pinstripes removed, shines flattened—scrollbars stubbornly
  retained their original Aqua look for over a decade."
  ([Ars Technica](https://arstechnica.com/gadgets/2011/07/mac-os-x-10-7/))
  The Aqua scrollbar measured **15 px** wide in the Tiger screenshot
  ([Firefox on Tiger](https://upload.wikimedia.org/wikipedia/commons/e/ee/Firefox_3.0.3_running_on_Mac_Tiger.png),
  x = 1008–1022 at y = 300).
- Brushed metal was never given a rationale, only a ruling. The 2009 HIG simply states the
  look is gone and that windows "should adopt the Leopard look"
  ([HIG](https://leopard-adc.pepas.com/documentation/UserExperience/Conceptual/AppleHIGuidelines/XHIGWindows/XHIGWindows.html)).

**Interpretation:** the through-line is not "less decoration for its own sake". It is that
each material was tied to a *state* (stripes to the window frame, metal to a class of app,
blue to the default action, gloss to a raised control). When the state model simplified —
unified windows in 10.4–10.5, overlay scrollers in 10.7 — the material went with it.

---

## 10. Where our current implementation contradicts the record

Files: `docs/design/10-visual-language.md` (the spec) and `src/styles/aqua.css` (the build).
"Record" means §1–§9 above. Items marked **deliberate** are defensible as accessibility or
web adaptations, but are currently *described as Aqua*, which is the actual error.

### 10.1 Outright contradictions

| # | File / rule | What we claim | What the record says | Correction |
|---|---|---|---|---|
| 1 | `10-visual-language.md` §2.2 "Glass title bar (navy gradient)" | Navy `#4d6a88 → #223d59`, white title text | Title bar is light neutral grey, measured `#f9f9f9 → #cacaca`, 1 px `#8c8c8c` border, dark text (`#282828` sampled) | Delete the navy title bar. Navy is a web-module colour, not window chrome. |
| 2 | `--aq-titlebar-h: 28px` (spec §1.7; `aqua.css` line 121) | 28 px | **22 px** including the 1 px border (two 360×22 crops; measured) | Set 22 px. |
| 3 | `--aq-t-title: 20px`, spec §2.2 `font: 700 20px/24px` | 20 px title | Aqua controls/chrome use the **13 pt** system font; measured title matches ~13 px | Use 13 px; the 20 px title is a web headline, not chrome. |
| 4 | `aqua.css` `.aq-titlebar` gradient | `#dbe2e9 → #adb9c5` (47%) → `#9daab8` (53%) → `#c2cbd4` | Monotonic neutral `#f9f9f9 → #cacaca`; no mid-bar dark waist, no bottom re-lightening | Replace with the measured ramp. |
| 5 | `aqua.css` `.aq-lights span` | 11 × 11 px, `gap: 5px`; spec §0.1 "11px traffic lights" | **14 px** boxes, **7 px** gaps, **21 px** pitch, **8 px** inset | Resize and respace. |
| 6 | `aqua.css` `.aq-lights` | No glyph state | x / − / + appear on hover, "even if the window is in the background" | Add glyph states, or drop the claim of fidelity. |
| 7 | Window state model | Dark bar + grey (inactive) lights | Inactive = *lighter* bar **and** uncoloured controls; dark bar never occurs | Pick one state and build it consistently. |
| 8 | `--aq-ctl-h-sm/-h/-h-lg` = 22 / 26 / 32 (spec §1.7) | Three sizes, 32 px "large" | **15 / 17 / 20** (mini / small / regular); **no large size existed** | Re-map the scale to 15/17/20. |
| 9 | `.aq-btn` height 26 px, `font-size: 11px`, `border-radius: 13px` | Regular gel button | **20 px** tall, **13 pt (13 px)** label, 10 px radius, 14 px end caps | Rebuild at 20 px / 13 px. |
| 10 | `.aq-btn` default background | Every primary CTA is blue | "All push buttons are clear except the default button" — blue means Return-default and it **pulses** | If blue, it must be the page's single default action; otherwise use the clear style. |
| 11 | `--aq-pin-line: rgba(255,255,255,.62)`, empty gap | 1 px white line on flat base, 1.14:1 | 4 px cycle with **two** 1 px lines: `#ffffff` + `#e9e9e9`, 1.21:1, on a gradient | Add the dark companion line; neutralise the base; raise the line to near-opaque. |
| 12 | Pinstripe placement rule (spec §2.1) | "Only surface-0 and surface-2… forbidden on prose containers" | Aqua striped title bars, menu bars, menus **behind item text**, dialogs, Dock | Reframe as our legibility rule, not Aqua's. |
| 13 | `--aq-radius: 4px` on windows | 4 px corner | Measured **≈ 6 px** at 1× | 5–6 px. |

### 10.2 Deliberate departures that are mislabelled as Aqua

| # | Rule | Issue |
|---|---|---|
| 14 | `.aq-btn::before` gloss clipped to 45% "so the label sits on the dark half" | Aqua runs the gloss behind the centred label and relies on label contrast/emboss. Ours is a contrast fix — fine, but it is not the material. |
| 15 | `.aq-btn` `text-shadow: 0 -1px 0 rgba(0,0,0,.42)` | Leopard HIG: push-button labels should have **no** shadow or effects. Era-dependent (10.0–10.4 did emboss), so state the era. |
| 16 | `.aq-panelhead` navy `#4a7fbb → #1d4a80` "reference: Staff Picks / Aqua Store" | This is an Apple **web** module idiom, not an Aqua OS surface — and `62-web-translation.md` found no navy gradient header in four 2003–2008 snapshots, rating it `GENRE`/`UNVERIFIED` for 2007–08. Provenance of the exact stops is **UNVERIFIED**. |
| 17 | `--aq-ctl-h-lg: 32px` used as a "large" button (`.aq-btn--lg`, 28 px) | No Aqua control size maps to either 28 or 32 px. |
| 18 | Pinstriped **page background** (L0) | The OS desktop was not pinstriped; pinstripes lived on window/menu surfaces. Using them as page ground is an Apple-web/period composition, not an Aqua fact. |
| 19 | Spec line 172: "On the navy title bar `#2b7fd4`" | Internal contradiction: the spec's own title bar is `#223d59`, not `#2b7fd4`. Both are non-Aqua. |

**Count: 19 items.** Of these, 13 are factual contradictions (§10.1) and 6 are deliberate
adaptations whose description overstates fidelity (§10.2).

---

## 11. What could not be verified

| Item | Status | What was found instead |
|---|---|---|
| Official reason for removing pinstripes | **UNVERIFIED** | No Apple statement. Contemporaries cite readability and fatigue. |
| Official reason for removing brushed metal | **UNVERIFIED** | HIG states the ruling only ("there are no brushed metal windows"). |
| Exact window drop-shadow offset / blur / opacity | **UNVERIFIED** | Only qualitative descriptions ("soft shadow", "transparent shadow"). |
| Published traffic-light diameter / inset / pitch | **UNVERIFIED** | HIG fixes the control set and order, not pixels. Values here are measured. |
| Animation durations and easing (genie, sheet, bounce) | **UNVERIFIED** | HIG advises "sparingly"; no milliseconds anywhere. |
| Pressed-state gradient for push buttons | **UNVERIFIED** | No spec; visual record only. |
| Window title font size | **UNVERIFIED** | HIG gives the 13 pt system font, not a title-specific size; measured glyphs are consistent with 13 pt bold. |
| Body line length / leading guidance | **UNVERIFIED** | No measure or line-height rule in the HIG editions examined. |
| Was "Aqua 2.0" ever an Apple term? | **UNVERIFIED / unlikely** | Not used in HIG 2002, 2004, 2005 or 2009. |
| Navy panel-header stops as an Apple web material | **UNVERIFIED** | Plausible period idiom; no archived style sheet examined. |
| `kThemeMetricTitleBarHeight` value | **UNVERIFIED** | The Appearance Manager header exposes theme metrics; the value was not retrievable from the sources examined. |
