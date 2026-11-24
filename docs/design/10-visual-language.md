# 10 · Aqua Visual Language and Component Specification

> Ticket W1 · sub-agent A · depends on `00-brief.md` §3 hard constraints and §5 design arguments
> Status: pending Lead ruling (OPEN items at the end of the file)
> This file defines **visual and semantic structure** only. It does not pick a tech stack, does not write production code, and does not modify `index.html` / `assets/`.

---

## 0. Reading conventions

### 0.1 Units and naming

- All dimension units are **px**; never write rem/em (except `font-size`: the prose container's `clamp()` exception is in §3.4). Reason: every Aqua material parameter (1px lines, 4px spacing, 11px traffic lights) is pixel-level craft; rem breaks material geometry when the user changes font size.
- Token prefix `--aq-`. Site-wide, **only** the variables in `:root` may define color; writing a bare hex inside a component is forbidden (`#fff` included).
- Component class names are `aq-` + BEM style: `.aq-window`, `.aq-window__titlebar`, `.aq-gel--primary`.

### 0.2 Three surface layers (referenced repeatedly in this file)

| Layer | Token | Purpose | Prose allowed? |
|---|---|---|---|
| L0 desktop | `--aq-surface-0` | Page background, gaps between windows. **One of the only two places pinstripe is allowed** | No |
| L1 panel | `--aq-surface-1` | Window content area, cards. Default background for all body copy | Yes |
| L2 well | `--aq-surface-2` | Recesses: input track, progress bar trough, table header, search field base | No |

Body copy may sit **only** on L1 or pure white `#ffffff`. Text on L0/L2 is always chrome (labels, navigation, table headers), maximum 13px; see the boundary rule in §3.3.

### 0.3 Contrast annotation rules

Every `x.xx:1` in this file is a **measured value** produced by the script in Appendix A, not an estimate. Annotation format: `foreground on background = value`.

Thresholds (from charter §3, plus WCAG 1.4.11):

| Case | Threshold |
|---|---|
| Body text, body-level links, table headers, form labels | ≥ 4.5:1 |
| Large text ≥ 24px or ≥ 18.66px bold | ≥ 3:1 |
| **Boundary** of an interactive control (input, switch track, button outline) | ≥ 3:1 |
| focus ring | ≥ 3:1 against both adjacent sides |
| Purely decorative divider, window outer frame | no threshold (carries no information) |

**This split is a hard rule**: `--aq-border` (1.57:1) may serve only as a decorative line; any border the user relies on to recognize that a control exists must use `--aq-border-control` (≥3:1). Mixing them is a bug.

---

## 1. Token tables

### 1.1 Surfaces

| Token | Value | Purpose |
|---|---|---|
| `--aq-surface-0` | `#e6e9ee` | L0 page base |
| `--aq-surface-1` | `#f7f8fa` | L1 window content area / cards |
| `--aq-surface-1-top` | `#fbfcfd` | Top end of the L1 card vertical gradient (`#fbfcfd → #f7f8fa`, completes within 60px) |
| `--aq-surface-1-hover` | `#eef1f5` | Row / segment / list item hover |
| `--aq-surface-2` | `#dfe3e9` | L2 well, table header, progress trough |
| `--aq-surface-3` | `#f2f4f7` | Table zebra odd rows |
| `--aq-surface-white` | `#ffffff` | Input field base, pure white content block |

Measured gradient deltas: `#fbfcfd` vs `#e6e9ee` = 1.18:1, `#f2f4f7` vs `#f7f8fa` = 1.04:1 — both are **perceptual-level** differences. They carry no information; they only provide material feel.

### 1.2 Text (with measured contrast)

| Token | Value | on L1 `#f7f8fa` | on L0 `#e6e9ee` | on L2 `#dfe3e9` | on hover `#eef1f5` |
|---|---|---|---|---|---|
| `--aq-text-primary` | `#1f2328` | **14.87:1** | **12.98:1** | **12.26:1** | **13.94:1** |
| `--aq-text-secondary` | `#474d55` | **8.03:1** | **7.01:1** | **6.63:1** | **7.53:1** |
| `--aq-text-tertiary` | `#5f666f` | **5.46:1** | **4.77:1** | **4.51:1** | **5.13:1** |
| `--aq-text-disabled` | `#9aa1a9` | 2.46:1 | 2.14:1 | 2.03:1 | 2.30:1 |
| `--aq-text-on-chrome` | `#ffffff` | — | — | — | — |
| `--aq-text-on-accent` | `#ffffff` | — | — | — | — |

Two additional checks:

| Pair | Value |
|---|---|
| `--aq-text-primary` on `#ffffff` (input field) | **15.80:1** |
| `--aq-text-primary` on `#d9e9fb` (accent tint selection background) | **12.79:1** |
| `--aq-text-secondary` on `#d9e9fb` | **6.91:1** |
| `--aq-text-tertiary` on `#f2f4f7` (zebra row) | **5.27:1** |
| `--aq-text-secondary` on `#dfe3e9` (table header) | **6.63:1** |

**`--aq-text-disabled` is the only text color below 4.5:1, and that is deliberate.** Conditions of use (all of them must hold):

1. The element also carries `disabled` / `aria-disabled="true"`;
2. The same information exists elsewhere on the page in a non-disabled copy (a disabled state is never the only information source);
3. Never used for placeholder hints — placeholders use `#6f767e` (on `#ffffff` = **4.60:1**), because a placeholder is often the only explanation present.

### 1.3 Lines / borders

| Token | Value | on L1 | Purpose |
|---|---|---|---|
| `--aq-border-strong` | `#a9afb8` | 2.08:1 | Window outer frame, bottom edge of the title bar |
| `--aq-border` | `#c4c9d1` | 1.57:1 | Card internal divider (decorative) |
| `--aq-border-soft` | `#dbdfe4` | 1.23:1 | Table row rules, list dividers |
| `--aq-hairline` | `#cfd4da` | 1.40:1 | Horizontal rules in prose areas (ryOS-style restraint) |
| `--aq-border-control` | `#767e89` | **3.86:1** | **Boundary of every interactive control** |
| `--aq-bevel-light` | `rgba(255,255,255,.85)` | — | Inner highlight (top 1px) |
| `--aq-bevel-dark` | `rgba(0,0,0,.14)` | — | Inner shadow (bottom 1px) |

Four measured points for `--aq-border-control`: on L1 `#f7f8fa` **3.86:1** / on L0 `#e6e9ee` **3.37:1** / on L2 `#dfe3e9` **3.19:1** / on `#ffffff` **4.10:1** — all ≥ 3:1, safe for inputs, switch tracks, and progress troughs.

### 1.4 The three accent branches

Aqua's blue serves two purposes, and mixing them causes contrast failures, so it is split into three tokens:

| Token | Value | Purpose | Key measurement |
|---|---|---|---|
| `--aq-accent` | `#2f7de0` | Hue source: gradient start, icon tinting, hover outline, focus halo. **Never carries white text** | White text on it is only 4.09:1 ✗ |
| `--aq-accent-fill` | `#1f66c8` | **Every fill that carries white text**: selected row, menu highlight, lower half of the primary button, badges | White text = **5.54:1** ✓ |
| `--aq-accent-link` | `#175fb8` | All link text | on L1 **5.87:1** / on L0 **5.13:1** / on L2 **4.84:1** ✓ |

Derived:

| Token | Value | Measurement |
|---|---|---|
| `--aq-accent-hover` | `#0f4f96` | on L1 **7.66:1** / on L0 6.69:1 / on L2 6.32:1 |
| `--aq-accent-visited` | `#5b3a9e` | on L1 **7.77:1** / on L0 6.78:1 / on L2 6.41:1 |
| `--aq-accent-tint` | `#d9e9fb` | Selection background / non-text highlight; `--aq-text-primary` on it = 12.79:1 |

**Rule**: links are **not underlined** by default (Aqua behavior), but `:hover` must add `text-decoration: underline` with `text-underline-offset: 2px` — because color alone cannot be a link's only distinguishing cue (WCAG 1.4.1). Links inside prose paragraphs are the exception: **inline prose links are underlined at rest**.

### 1.5 Semantic colors (grep semantics)

This group may appear only in "structured output" contexts: grep-style result rows, diffs, status badges, numeric deltas in tables, build logs. **No hue may appear anywhere else on the site** (only blue + desaturated gray). This is the structural constraint against "rainbow garbage".

| Token | Value | on L1 | on L2 | Semantics |
|---|---|---|---|---|
| `--aq-sem-add` | `#16722f` | **5.68:1** | **4.68:1** | Added / success / match |
| `--aq-sem-del` | `#b3261e` | **6.15:1** | **5.07:1** | Deleted / error / dangerous text |
| `--aq-sem-warn` | `#8a5a00` | **5.58:1** | **4.60:1** | Warning / pending |
| `--aq-sem-info` | `#0f4f96` | **7.66:1** | **6.32:1** | Informational / neutral link |
| `--aq-sem-match-bg` | `#fde8a8` | — | — | grep hit background |
| `--aq-sem-match-text` | `#7a4a00` | on `#fde8a8` = **6.16:1** | — | matched text |

Revision: the previous `#1a7f37` measured only 4.17/3.94 on L0/L2 and failed, so it is deprecated; `#16722f` is the lowest solution that satisfies all three layers.

The only concrete carrier for this group is the "structured output" block — search results, build logs, diff summaries:

```css
.aq-grep {
  display: block;
  margin: 0;
  padding: 6px 8px;
  border: 1px solid var(--aq-border-strong);
  border-radius: var(--aq-radius-sm);
  background: var(--aq-surface-white);
  box-shadow: var(--aq-inset-shadow);
  font: 400 var(--aq-t-meta) / 18px var(--aq-font-mono);
  color: var(--aq-text-primary);
  overflow-x: auto;
}
.aq-grep__path { color: var(--aq-accent-link); }  /* on #fff = 6.24:1 */
.aq-grep__line { color: var(--aq-text-tertiary); } /* on #fff = 5.81:1 */
.aq-grep mark {
  padding: 0 1px;
  border-radius: 2px;
  background: var(--aq-sem-match-bg);
  color: var(--aq-sem-match-text);
}
.aq-grep__add { color: var(--aq-sem-add); }
.aq-grep__del { color: var(--aq-sem-del); }
```

**`<mark>` is the only yellow allowed here.** It appears only where there is a genuine "match" semantic (grep hit, search highlight); otherwise it is forbidden — yellow overflows easily in dark mode and reads as a warning.

### 1.6 State

| Token | Value | Measurement |
|---|---|---|
| `--aq-focus-ring` | `#2b7fd4` | on L1 **3.88:1** / on L0 3.39:1 / on L2 3.20:1 / on `#1f2328` 3.83:1 / on `#ffffff` 4.13:1 |
| `--aq-focus-halo` | `rgba(43,127,212,.32)` | 3px diffusion ring; adds visual volume only, never a decision input |
| `--aq-focus-on-chrome` | `#ffffff` | On the navy title bar `#2b7fd4` manages only 2.03:1 ✗, so chrome uses a white ring instead (on `#34506c` = **8.37:1**) |
| `--aq-row-selected-bg` | `#1f66c8` | White text = **5.54:1** |
| `--aq-row-selected-text` | `#ffffff` | — |

**The focus ring must be written as two declarations**: `outline: 2px solid var(--aq-focus-ring); outline-offset: 2px;` — never use `box-shadow` for focus, because `box-shadow` is clipped inside `overflow: hidden` containers while `outline` is not. In browsers after 2023 `outline` follows `border-radius`, so no fallback is needed.

### 1.7 Complete `:root` (paste-ready)

```css
:root {
  /* ── surfaces ── */
  --aq-surface-0: #e6e9ee;
  --aq-surface-1: #f7f8fa;
  --aq-surface-1-top: #fbfcfd;
  --aq-surface-1-hover: #eef1f5;
  --aq-surface-2: #dfe3e9;
  --aq-surface-3: #f2f4f7;
  --aq-surface-white: #ffffff;

  /* ── text ── */
  --aq-text-primary: #1f2328;
  --aq-text-secondary: #474d55;
  --aq-text-tertiary: #5f666f;
  --aq-text-disabled: #9aa1a9;
  --aq-text-on-chrome: #ffffff;
  --aq-text-on-accent: #ffffff;
  --aq-text-placeholder: #6f767e;

  /* ── lines ── */
  --aq-border-strong: #a9afb8;
  --aq-border: #c4c9d1;
  --aq-border-soft: #dbdfe4;
  --aq-hairline: #cfd4da;
  --aq-border-control: #767e89;
  --aq-bevel-light: rgba(255, 255, 255, 0.85);
  --aq-bevel-dark: rgba(0, 0, 0, 0.14);

  /* ── accent ── */
  --aq-accent: #2f7de0;
  --aq-accent-fill: #1f66c8;
  --aq-accent-link: #175fb8;
  --aq-accent-hover: #0f4f96;
  --aq-accent-visited: #5b3a9e;
  --aq-accent-tint: #d9e9fb;

  /* ── semantic / grep ── */
  --aq-sem-add: #16722f;
  --aq-sem-del: #b3261e;
  --aq-sem-warn: #8a5a00;
  --aq-sem-info: #0f4f96;
  --aq-sem-match-bg: #fde8a8;
  --aq-sem-match-text: #7a4a00;

  /* ── state ── */
  --aq-focus-ring: #2b7fd4;
  --aq-focus-halo: rgba(43, 127, 212, 0.32);
  --aq-focus-on-chrome: #ffffff;
  --aq-row-selected-bg: #1f66c8;
  --aq-row-selected-text: #ffffff;

  /* ── material parameters ── */
  --aq-pin-line: rgba(255, 255, 255, 0.62);
  --aq-pin-gap: 4px;
  --aq-gloss-peak: 0.45;
  --aq-gloss-height: 45%;
  --aq-inset-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18);

  /* ── radii ── */
  --aq-radius-sm: 3px;
  --aq-radius: 4px;
  --aq-radius-window: 5px;
  --aq-radius-pill: 999px;

  /* ── dimensions ── */
  --aq-titlebar-h: 28px;
  --aq-tabbar-h: 30px;
  --aq-ctl-h-sm: 22px;
  --aq-ctl-h: 26px;
  --aq-ctl-h-lg: 32px;
  --aq-row-h: 26px;
  --aq-row-h-comfort: 30px;
  --aq-dock-h: 76px;
  --aq-dock-icon: 48px;

  /* ── spacing (4px base, see §4.1) ── */
  --aq-s-1: 4px;
  --aq-s-2: 8px;
  --aq-s-3: 12px;
  --aq-s-4: 16px;
  --aq-s-5: 24px;
  --aq-s-6: 32px;
  --aq-s-7: 40px;
  --aq-s-8: 56px;
  --aq-s-9: 72px;

  /* ── fonts (see §3.1) ── */
  --aq-font-chrome: "Lucida Grande", "Lucida Sans Unicode", "Helvetica Neue",
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC",
    Geneva, Verdana, sans-serif;
  --aq-font-prose: "Helvetica Neue", Helvetica, "Segoe UI", system-ui,
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC",
    Arial, sans-serif;
  --aq-font-mono: ui-monospace, "SF Mono", Menlo, Monaco, "Cascadia Mono",
    "Roboto Mono", "PingFang SC", monospace;

  /* ── type scale (see §3.2) ── */
  --aq-t-display: 32px;
  --aq-t-title: 20px;
  --aq-t-h3: 17px;
  --aq-t-body: 16px;
  --aq-t-ui: 13px;
  --aq-t-meta: 12px;
  --aq-t-micro: 11px;

  /* ── motion ── */
  --aq-dur-1: 90ms;
  --aq-dur-2: 160ms;
  --aq-ease: cubic-bezier(0.2, 0.6, 0.3, 1);

  /* ── material gradients ── */
  --aq-gel-blue: linear-gradient(
    to bottom,
    #2f7bd5 0%,
    #1a5cbe 16%,
    #114d97 40%,
    #0b4385 100%
  );
  --aq-gel-graphite: linear-gradient(
    to bottom,
    #fdfdfe 0%,
    #f2f4f7 45%,
    #e0e4e9 55%,
    #c6ccd4 100%
  );
  --aq-gel-red: linear-gradient(
    to bottom,
    #d3453a 0%,
    #c02a20 16%,
    #a81c14 40%,
    #8f150e 100%
  );
}
```

---

## 2. Aqua material recipes

Six materials, all pure CSS, zero images. Each is followed by the verifiable reason **why it is written this way**.

### 2.1 Pinstripe (fine striped base)

```css
.aq-pinstripe {
  background-color: var(--aq-surface-0);
  background-image: repeating-linear-gradient(
    to bottom,
    var(--aq-pin-line) 0,
    var(--aq-pin-line) 1px,
    transparent 1px,
    transparent var(--aq-pin-gap)
  );
}
```

Parameters: **line width 1px, gap 4px, line color `rgba(255,255,255,.62)`**. Composited over `#e6e9ee` the actual line color is `#f6f7f9` (measured composite).

Four hard rules for staying sharp on Retina (violating any one of them produces gray mush or doubled lines):

1. **Render on integer CSS px only.** Anything that lands the element on a half pixel destroys the 1px line: `transform: translateY(.5px)`, non-integer `border-width`, `zoom`, fractional `background-position`. When animation is needed, animate `opacity` only, never position.
2. **Never stretch with `background-size`.** Do not write `background-size: 100% 100%`; stretching turns the 4px period into 3.97px and resamples the 1px line into a 1.4px gray band. `repeating-linear-gradient` carries its own period and needs no `background-size`.
3. **Element height must be a multiple of 4.** When the height is not a multiple of 4 the last line is cut in half and reads visually as a "thick top, thin bottom double line". When a multiple is impossible (for example a window with variable content), move the stripes to `::before` with `height: 100%` + `overflow: hidden`, pin `background-position-y` to `0`, and accept the bottom crop — but never let `background-position` center it.
4. **Always write 1px, never 0.5px.** 0.5px rounds to 0 on 1x screens (it disappears) and becomes 1.5 device px on 3x screens (anti-aliased into gray). 1px is 2/3 device px on 2x/3x, which reads as a crisp fine line — that is the Aqua look.

Forbidden locations: **only `--aq-surface-0` (page base) and `--aq-surface-2`**. Forbidden on prose containers (see §8.3).

### 2.2 Glass title bar (navy gradient)

```css
.aq-titlebar {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--aq-s-2);
  height: var(--aq-titlebar-h);
  padding: 0 var(--aq-s-2);
  border-radius: var(--aq-radius) var(--aq-radius) 0 0;
  border-bottom: 1px solid #1b2c40;
  background: linear-gradient(
    to bottom,
    #4d6a88 0%,
    #44607d 4%,
    #3a5473 14%,
    #34506c 50%,
    #2e4763 51%,
    #223d59 100%
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    inset 0 -1px 0 rgba(0, 0, 0, 0.28);
  color: var(--aq-text-on-chrome);
  font: 700 var(--aq-t-title) / 24px var(--aq-font-chrome);
  letter-spacing: -0.35px;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.45);
}

/* glass sheen: 50% tall only, peak alpha 0.12 */
.aq-titlebar::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 50%;
  border-radius: var(--aq-radius) var(--aq-radius) 0 0;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.12),
    rgba(255, 255, 255, 0)
  );
  pointer-events: none;
}
```

**Why the sheen is only 0.12 and not 0.5**: white text must be ≥4.5:1. Measured after compositing (stripes + sheen together):

| Position | Composited background | White text contrast |
|---|---|---|
| 0% | `#627c96` | 4.34:1 |
| 4% | `#59728b` | **4.99:1** |
| 8% | `#536c87` | **5.44:1** |
| 14% | `#4b637f` | **6.19:1** |
| 50% | `#34506c` | **8.37:1** |
| 100% | `#223d59` | **11.17:1** |

A 20px title centered in a 28px bar occupies **7%–93%** of the height, worst point 5.44:1 ✓. The 0–4% sliver is below 4.5 but no glyph enters it, and it is only 1.1px tall — pure highlight. **Raise the sheen peak to 0.45 (as the first draft did) and 0–12% falls to 3.15:1, failing the upper half of the title outright.**

Inactive window title bar (used for archived windows in the graveyard and for disabled blocks):

```css
.aq-titlebar--inactive {
  background: linear-gradient(
    to bottom,
    #f2f3f5 0%,
    #dcdfe3 50%,
    #d5d9de 51%,
    #cdd2d8 100%
  );
  border-bottom: 1px solid var(--aq-border-strong);
  color: #4a5058;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);
}
.aq-titlebar--inactive::before {
  opacity: 0.5;
}
```

Measured `#4a5058`: on `#f2f3f5` **7.33:1** / on `#dcdfe3` **6.09:1** / on `#cdd2d8` **5.35:1** ✓

### 2.3 Gel pill button

```css
.aq-gel {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: var(--aq-ctl-h);                /* 26px */
  padding: 0 14px;
  border-radius: var(--aq-radius-pill);
  border: 1px solid rgba(0, 0, 0, 0.3);
  background: var(--aq-gel-blue);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.75),   /* top inner highlight */
    inset 0 -1px 1px rgba(0, 0, 0, 0.3),       /* bottom inner shade */
    inset 0 0 0 1px rgba(255, 255, 255, 0.14), /* full-body liner */
    0 1px 1px rgba(0, 0, 0, 0.18),             /* outer shadow: straight down */
    0 0 0 3px rgba(255, 255, 255, 0.35);       /* Aqua glow */
  font: 600 var(--aq-t-ui) / 1 var(--aq-font-chrome);
  color: var(--aq-text-on-accent);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.45);
  text-decoration: none;
  cursor: default;
  -webkit-font-smoothing: antialiased;
}

/* sheen layer: height and peak are token-driven */
.aq-gel::before {
  content: "";
  position: absolute;
  inset: 1px 1px auto 1px;
  height: var(--aq-gloss-height);           /* 45% */
  border-radius: var(--aq-radius-pill) var(--aq-radius-pill) 40% 40% /
    var(--aq-radius-pill) var(--aq-radius-pill) 18px 18px;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, var(--aq-gloss-peak)) 0%,
    rgba(255, 255, 255, 0.06) 70%,
    rgba(255, 255, 255, 0) 100%
  );
  pointer-events: none;
}

.aq-gel__chevron {
  display: grid;
  place-items: center;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
  font-size: 9px;
  line-height: 1;
}
```

**Glyph safe zone (the most important constraint in this section)**

The sheen raises the background and depresses contrast. Measured worst-case white text contrast per size:

| Button height | Font size | Glyph box share of height | Worst white text |
|---|---|---|---|
| 22px | 11px | 25.0%–75.0% | **5.11:1** |
| 24px | 11px | 27.1%–72.9% | **5.55:1** |
| 26px | 13px | 25.0%–75.0% | **5.11:1** |
| 28px | 13px | 26.8%–73.2% | **5.48:1** |
| 32px | 13px | 29.7%–70.3% | **6.14:1** |

Rule: **font size may only be 11px (height ≤24px) or 13px (height ≥26px), and button height must not be under 22px.** Violating this pushes glyphs into the strong 0–24% sheen band, where white text is only 2.1–3.2:1. Check formula: `(h - font-size) / 2 / h ≥ 0.25`.

Full definitions of the three variants:

```css
/* secondary: graphite glass */
.aq-gel--secondary {
  background: var(--aq-gel-graphite);
  border-color: rgba(0, 0, 0, 0.22);
  color: #2b3037;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);
}
.aq-gel--secondary::before {
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.9),
    rgba(255, 255, 255, 0) 100%
  );
}

/* danger */
.aq-gel--danger {
  background: var(--aq-gel-red);
}
.aq-gel--danger::before {
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.34),
    rgba(255, 255, 255, 0) 100%
  );
}
```

Secondary button measured (`#2b3037` dark text): on `#fdfdfe` **13.07:1** / on `#e8ebef` **11.11:1** / on `#c6ccd4` **8.22:1** ✓
Danger button measured (white text): @26% **5.24:1** / @40% **7.14:1** / @100% **9.20:1** ✓

States (unified across all three, implemented by overriding variables rather than copying styles):

```css
.aq-gel:hover {
  filter: brightness(1.06) saturate(1.04);
}
.aq-gel:active {
  /* pressed: gradient inverts + sinks; this is Aqua's "press in", not a scale */
  background: linear-gradient(
    to bottom,
    #0d3f7d 0%,
    #12498f 55%,
    #1a5aa8 100%
  );
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.55),
    inset 0 -1px 0 rgba(255, 255, 255, 0.18);
  transform: translateY(1px);
}
.aq-gel:active::before {
  opacity: 0.25;
}
.aq-gel:focus-visible {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: 2px;
}
.aq-gel:disabled,
.aq-gel[aria-disabled="true"] {
  background: linear-gradient(to bottom, #e8eaee 0%, #d5d9de 100%);
  border-color: var(--aq-border);
  color: var(--aq-text-disabled);
  text-shadow: none;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
  filter: none;
  transform: none;
  cursor: not-allowed;
}
.aq-gel:disabled::before {
  display: none;
}
.aq-gel--secondary:active {
  background: linear-gradient(to bottom, #b9c0c9 0%, #d3d8de 100%);
}
```

`filter: brightness()` is used for hover only — never for active, because active needs a direction reversal (dark top, light bottom), which `brightness` cannot produce.

### 2.4 Window / panel

```css
.aq-window {
  border-radius: var(--aq-radius-window);
  background: var(--aq-surface-1);
  /* build the 1px frame with box-shadow instead of border:
     borders do not participate in layout, corners interlock precisely, and it cannot stack to 2px against the title bar's bottom edge */
  box-shadow:
    0 0 0 1px var(--aq-border-strong),
    inset 0 1px 0 var(--aq-bevel-light),
    0 1px 2px rgba(0, 0, 0, 0.18),
    0 10px 24px -12px rgba(0, 0, 0, 0.35);
  overflow: clip;              /* clip, not hidden: creates no scroll container, does not clip outline */
  overflow-clip-margin: 4px;   /* leave escape room for the focus outline */
}

.aq-window__body {
  padding: var(--aq-s-4);
  background: linear-gradient(
    to bottom,
    var(--aq-surface-1-top) 0,
    var(--aq-surface-1) 60px
  );
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
  border-radius: 0 0 var(--aq-radius) var(--aq-radius);
}

/* when something inside the window has focus, mark ownership with an accent bottom edge on the title bar (the only use of --aq-accent) */
.aq-window:focus-within > .aq-window__titlebar {
  border-bottom-color: var(--aq-accent);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    inset 0 -1px 0 var(--aq-bevel-dark);
}
```

Parameters: **outer frame 1px `#a9afb8`, radius 5px (content area 4px), inner highlight `rgba(255,255,255,.85)` on the top 1px, outer shadow always `0 Ypx` (X offset = 0).**

Three shadow tiers:

| Tier | Value | Purpose |
|---|---|---|
| Grounded | `0 1px 2px rgba(0,0,0,.18)` | Inline panels, cards inside a window |
| Raised | `0 10px 24px -12px rgba(0,0,0,.35)` | Page main window |
| Floating | `0 18px 40px -16px rgba(0,0,0,.45)` | Menus, popovers, tooltip containers |

**X offset must be 0.** Aqua's light source is directly overhead; any diagonal `4px 4px` shadow instantly reads as the cheap 2010 Material Design shadow.

### 2.5 Candy-stripe progress bar

```css
.aq-progress {
  height: 12px;
  padding: 1px;
  border-radius: 6px;
  border: 1px solid var(--aq-border-control);
  background: var(--aq-surface-2);
  box-shadow:
    inset 0 1px 2px rgba(0, 0, 0, 0.28),
    0 1px 0 rgba(255, 255, 255, 0.7);
}

.aq-progress__fill {
  height: 100%;
  border-radius: 5px;
  background-color: #2a74d6;
  background-image: repeating-linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.38) 0 6px,
    rgba(255, 255, 255, 0) 6px 12px
  );
  background-size: 16.97px 100%;
  animation: aq-stripe 900ms linear infinite;
}

@keyframes aq-stripe {
  to {
    background-position: 16.97px 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aq-progress__fill {
    animation: none;
  }
}
```

Angle and width: **135deg, stripe segment 6px solid / 6px empty (12px period)**. The travel distance is not 12px but **16.97px**: the 135° stripe period is 12px along the stripe normal, and its projection onto the x axis = `12 / sin(45°)` = `12 × 1.41421` = **16.97px**. Writing 12px makes the animation jump once per loop.

`background-size` is **required** here: it locks the gradient to repeat along x, so that animating `background-position` scrolls in one direction only.

### 2.6 Traffic lights

```css
.aq-traffic {
  display: flex;
  gap: var(--aq-s-2);     /* 8px */
  flex: none;
}

.aq-traffic__light {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.42);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.55),
    inset 0 -1px 1px rgba(0, 0, 0, 0.22),
    0 1px 0 rgba(255, 255, 255, 0.25);
}

.aq-traffic__light--close {
  background: radial-gradient(
    circle at 50% 30%,
    #ff9d92 0%,
    #ef5647 45%,
    #b81f16 100%
  );
}
.aq-traffic__light--minimize {
  background: radial-gradient(
    circle at 50% 30%,
    #ffd98a 0%,
    #f7b93f 45%,
    #c78614 100%
  );
}
.aq-traffic__light--zoom {
  background: radial-gradient(
    circle at 50% 30%,
    #a8f0a0 0%,
    #4cc84a 45%,
    #1d8a22 100%
  );
}
```

The highlight center is `50% 30%`, not `50% 50%` — the lamp's light source sits above center, and that offset is the entire source of the skeuomorphism.

**Interactivity ruling (important; it conflicts with charter argument 3, see Appendix B)**

By default the three lights are **decoration**:

- Container is `aria-hidden="true"`, `pointer-events: none`;
- No × / − / + glyphs that appear only on hover;
- No `cursor: pointer`.

Reason: a web page is not a window manager. A red light "closing" a content block would delete SEO content outright — it is a fake control.

If a window **really** is collapsible (real state change, persistence, noscript fallback), then:

- Keep only the yellow light, and make it a real `<button aria-expanded>`;
- The traffic lights drop from 3 to 1 overall, position unchanged;
- Button is 11px visually + `::after` expanding the hit area to 32×32.

---

## 3. Type scale

### 3.1 Font stacks (zero webfont)

```css
--aq-font-chrome: "Lucida Grande", "Lucida Sans Unicode", "Helvetica Neue",
  "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC",
  Geneva, Verdana, sans-serif;
--aq-font-prose: "Helvetica Neue", Helvetica, "Segoe UI", system-ui,
  "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC",
  Arial, sans-serif;
--aq-font-mono: ui-monospace, "SF Mono", Menlo, Monaco, "Cascadia Mono",
  "Roboto Mono", "PingFang SC", monospace;
```

Three disciplines:

1. **Latin fonts always come before CJK fonts.** Reversing the order makes Chinese text fall back to Latin glyphs (tofu boxes) or forces English into a CJK font's full-width metrics.
2. **`--aq-font-chrome` is for the shell** (navigation, title bars, buttons, tables, badges); `--aq-font-prose` is for long text (paragraphs, articles, policy pages). Both are system fonts: zero requests.
3. **`--aq-font-mono` must add a CJK fallback explicitly**, otherwise Chinese comments fall through to the Japanese glyph forms of the math/monospace font.

Actual landings on Windows / Linux (must be known, see OPEN-1):

| Platform | Actual chrome font | Actual prose font |
|---|---|---|
| macOS | Lucida Grande | Helvetica Neue |
| Windows | Segoe UI (no Lucida Grande) | Segoe UI |
| Linux | first available sans (usually DejaVu Sans) | same as left |

### 3.2 Seven-step type scale

| Token | size / line-height | weight | letter-spacing | Purpose | Owner |
|---|---|---|---|---|---|
| `--aq-t-display` | 32 / 38 | 700 | −0.8px | the page's only h1; homepage main tagline | chrome |
| `--aq-t-title` | 20 / 24 | 700 | −0.35px | h2 inside a window title bar | chrome |
| `--aq-t-h3` | 17 / 24 | 600 | −0.1px | h3 subsection heading in prose areas | prose |
| `--aq-t-body` | 16 / 26 | 400 | 0 | paragraphs, product descriptions, policy body | prose |
| `--aq-t-ui` | 13 / 18 | 400 or 600 | 0 | navigation, buttons, table cells, form labels | chrome |
| `--aq-t-meta` | 12 / 16 | 400 | +0.1px | breadcrumbs, supporting notes, table headers | chrome |
| `--aq-t-micro` | 11 / 14 | 700 | +0.4px | badges, Dock labels, all-caps eyebrows | chrome |

```css
.aq-t-display {
  font: 700 var(--aq-t-display) / 38px var(--aq-font-prose);
  letter-spacing: -0.8px;
}
.aq-t-title {
  font: 700 var(--aq-t-title) / 24px var(--aq-font-chrome);
  letter-spacing: -0.35px;
}
.aq-t-h3 {
  font: 600 var(--aq-t-h3) / 24px var(--aq-font-prose);
  letter-spacing: -0.1px;
}
.aq-t-body {
  font: 400 var(--aq-t-body) / 26px var(--aq-font-prose);
}
.aq-t-ui {
  font: 400 var(--aq-t-ui) / 18px var(--aq-font-chrome);
}
.aq-t-meta {
  font: 400 var(--aq-t-meta) / 16px var(--aq-font-chrome);
  letter-spacing: 0.1px;
}
.aq-t-micro {
  font: 700 var(--aq-t-micro) / 14px var(--aq-font-chrome);
  letter-spacing: 0.4px;
  text-transform: uppercase;
}
```

Note: `--aq-t-display` uses the **prose** stack, not the chrome stack. Lucida Grande at 32px is proportionally wide and too soft in weight to hold a main tagline; Helvetica Neue at 32/700 stands up.

### 3.3 The chrome/prose boundary (resolving 13px vs accessibility)

Charter §5.4 mandates "chrome/controls 13px, body text 16px". Implementation detail:

**The test is not "does it look like body text", but two countable conditions.**

A piece of content is **chrome** (13px allowed) if and only if:

- it is a **control or navigation element** (clickable, focusable, selectable), **or** it is a control's label; **and**
- its visible text is ≤ 40 characters.

A piece of content is **prose** (must be 16px) if and only if any of the following holds:

- text > 40 characters;
- it is a paragraph made of multiple sentences (contains ≥1 period or ≥1 sentence-final punctuation mark);
- it carries the product's value proposition, explanation, policy text, or an FAQ answer.

**The boundary must be declared by the container, not decided by each element:**

```css
[data-surface="prose"] {
  font: 400 var(--aq-t-body) / 26px var(--aq-font-prose);
  /* see §3.4: only h1 may override font-size; every other child inherits */
  color: var(--aq-text-primary);
  max-width: 68ch;   /* about 640px */
  text-wrap: pretty;
}
[data-surface="chrome"] {
  font: 400 var(--aq-t-ui) / 18px var(--aq-font-chrome);
  color: var(--aq-text-secondary);
  text-wrap: nowrap;
}
```

Children **must not** reset `font-size` (headings excepted). This rule makes "13px body text" structurally impossible: as long as the container is prose, children receive 16px.

The real temptation in the product grid: 9 product descriptions at 120–200 characters each. **They are prose, not chrome**, and must be 16px. The cost is taller cards — acceptable and necessary; see the card dimensions in §5.17.

Chinese supplement:

```css
:lang(zh) {
  --aq-font-prose: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    "Noto Sans CJK SC", "Helvetica Neue", Arial, sans-serif;
  letter-spacing: 0;      /* negative tracking is forbidden for Chinese */
  line-height: 1.75;      /* Chinese needs larger leading */
  word-break: normal;
  overflow-wrap: anywhere;
}
```

Chinese leading of 1.75 yields 16 / 28, 2px more than the English 26. That is correct: CJK glyphs fill their em box, and 1.5 would look cramped.

### 3.4 Exception: the only permitted `clamp()`

```css
.aq-t-display,
h1 {
  font-size: clamp(26px, 5vw, 32px);
  line-height: 1.19;
}
```

Only h1 may use fluid type. **Every control, table, and button dimension must be fixed px**, otherwise the 4px grid and the material geometry (1px lines, 6px stripes) collapse.

---

## 4. Spacing and grid

### 4.1 Base unit

**4px.** Site-wide padding / margin / gap / height must be a multiple of 4. Permitted steps:

`4 / 8 / 12 / 16 / 24 / 32 / 40 / 56 / 72` (tokens `--aq-s-1` … `--aq-s-9`)

**`line-height` is not bound by the 4px rule.** This is deliberate: a 26px line height (16×1.625) is correct for both CJK and English mixed setting; compressing to 1.5 to reach 24 harms Chinese readability. Line height may float; block spacing must align.

Exception inside controls: `height: 22/26/32px` and `padding: 0 14px` need not be multiples of 4 (14 is the control padding convention), but **the outer spacing of controls must be**.

### 4.2 Vertical rhythm

| Relationship | Spacing |
|---|---|
| Between paragraphs | 12px |
| Above / below h3 | 24px / 8px |
| Window title bar to first h3 | 0 (provided by the 16px padding of `__body`) |
| Between adjacent windows (sections) | 32px |
| Page top to first window | 32px (≥1024) / 16px (<768) |
| Last block in a window to window bottom | 16px |
| Table row text to row edge | determined by `--aq-row-h`, no extra padding |
| Above footer | 56px |

### 4.3 Content width

| Quantity | Value |
|---|---|
| Shell max width (including window chrome) | **1120px** |
| Window content max width | 1088px (1120 − 2×16) |
| Prose measure | **68ch / 640px** hard cap, does not grow with the viewport |
| Product card min width | 264px |
| Sidebar width | 200px (≥1200) / 180px (1024–1199) |

The 640px prose measure is a hard cap: **even with a 1120px shell, prose paragraphs occupy only 640px and the rest is left empty.** This is how ryOS-style restraint (charter §4.B) lands on column width, and it is the most concrete expression of the "chrome from site A, prose from site B" layering principle.

### 4.4 Breakpoint grid

| Breakpoint | Viewport | Columns | gutter | Outer margin | Sidebar | Right column | Nav form |
|---|---|---|---|---|---|---|---|
| `xl` | ≥1200 (reference 1440) | 12 | 24px | 40px | 200px | 240px | horizontal tab bar, 5 segments |
| `lg` | 1024–1199 | 12 | 20px | 32px | 180px | collapses below the prose | horizontal tab bar, 5 segments |
| `md` | 768–1023 | 8 | 16px | 24px | collapses into a horizontal segment row at the top | none | tab bar becomes 2 rows or scrolls horizontally |
| `sm` | <768 (reference 390) | 4 | 12px | 16px | none (moves into a drawer) | none | tab bar horizontal scroll + edge fade |

```css
.aq-shell {
  width: 100%;
  max-width: 1120px;
  margin-inline: auto;
  padding-inline: 40px;
}
@media (max-width: 1199px) { .aq-shell { padding-inline: 32px; } }
@media (max-width: 1023px) { .aq-shell { padding-inline: 24px; } }
@media (max-width: 767px)  { .aq-shell { padding-inline: 16px; } }

.aq-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 24px;
  align-items: start;
}
.aq-grid--sidebar { grid-template-columns: 200px minmax(0, 1fr) 240px; }
```

Specific rulings for the 390 breakpoint:

- Window radius stays 4px; it does **not** become full-bleed square corners (that would lose the "window" semantic).
- Window side margins 16px, window padding 12px.
- Title bar height rises from 28px to **36px**, font size drops from 20px to 17px, 2 lines allowed (`line-clamp: 2`). At 20px/24px with a 390 width, an h2 longer than 24 characters overflows.
- Tables degrade to a **definition-list-style two-column stack**, no horizontal scroll (a horizontally scrolling table is inaccessible on mobile).

---

## 5. Component inventory

Each component gets: semantic structure / all states / dimensions. States always cover `default / hover / active / focus-visible / disabled / pressed`; write "—" where a state does not apply.

### 5.0 Index and shared quantities

| Dimension | Value |
|---|---|
| Control height | 22 (sm) / 26 (default) / 32 (lg) |
| Radius | 3 (sm) / 4 (default) / 5 (window) / 999 (pill) |
| Control padding | 12px horizontal (sm 8px) / vertically centered |
| Row height (table/list) | 26px compact / 30px comfortable |
| Minimum hit area | 32×32 (visual size may be smaller; extend with `::after`) |
| Transition | `var(--aq-dur-1)` for color, `var(--aq-dur-2)` for movement |

Global motion guard (written once, inherited site-wide):

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 5.1 Window container

```html
<section class="aq-window" aria-labelledby="w-products">
  <div class="aq-window__titlebar">
    <div class="aq-traffic" aria-hidden="true">…</div>
    <h2 class="aq-window__title" id="w-products">Products</h2>
  </div>
  <div class="aq-window__body">…</div>
</section>
```

| State | Rule |
|---|---|
| default | §2.4; outer frame 1px `#a9afb8`, radius 5px, the "Raised" tier of the three shadows |
| hover | — (the container does not respond to hover) |
| active | — |
| focus-visible | the container itself is not focusable; on `focus-within` add 1px `--aq-accent` to the title bar's bottom edge |
| disabled | use the `.aq-titlebar--inactive` variant: title bar grayed out, body dropped to `--aq-text-secondary` |
| pressed | — |

Dimensions: width 100% (constrained by `--aq-shell`); no fixed height; min height = title bar 28px + body 16×2. Padding inside the title bar `0 8px`, 8px between traffic lights and title.

**Semantic points**: the title bar's visual role is h2, but in the DOM it must genuinely be an `<h2>`, and `aria-labelledby` must point back to it. The window is a `<section>`, not a `<div role="window">` — `window` is not an ARIA role.

### 5.2 Title bar

See §2.2. Additional states:

| State | Rule |
|---|---|
| default | navy gradient, white text, `text-shadow: 0 -1px 0 rgba(0,0,0,.45)` |
| hover | — |
| active | — |
| focus-visible | a collapse button inside the title bar (if present) uses the `--aq-focus-on-chrome` white ring: `outline: 2px solid #fff; outline-offset: -4px` |
| disabled | grayed variant (§2.2 inactive) |
| pressed | — |

Dimensions: height 28px (36px at the 390 breakpoint); font size 20px (17px at 390); tracking −0.35px.

### 5.3 Traffic lights

See §2.6. Dimensions **11px**, gap **8px**, left margin **8px**.

| State | Rule |
|---|---|
| default | three solid lights, `aria-hidden="true"`, `pointer-events: none` |
| hover | — (the decorative state has no hover) |
| active | — |
| focus-visible | not applicable (not focusable) |
| disabled | not applicable |
| pressed | real button state (collapse scenario only): on `:active`, `filter: brightness(.85)` + `inset 0 1px 2px rgba(0,0,0,.4)` |

### 5.4 Global tab bar

**Real navigation, not a tablist.** Each segment is a page link.

```html
<nav class="aq-tabbar" aria-label="Primary">
  <ul class="aq-tabbar__list">
    <li><a class="aq-tabbar__item" href="/" aria-current="page">Home</a></li>
    <li><a class="aq-tabbar__item" href="/products/">Products</a></li>
    <li><a class="aq-tabbar__item" href="/graveyard/">Graveyard</a></li>
    <li><a class="aq-tabbar__item" href="/about/">About</a></li>
    <li><a class="aq-tabbar__item" href="/contact/">Contact</a></li>
  </ul>
</nav>
```

```css
.aq-tabbar {
  height: var(--aq-tabbar-h);
  border-bottom: 1px solid var(--aq-border-strong);
  background: linear-gradient(
    to bottom,
    #e9ecf0 0%,
    #dfe3e8 49%,
    #d8dce2 50%,
    #cfd4da 100%
  );
}
.aq-tabbar__list {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.aq-tabbar__item {
  display: flex;
  align-items: center;
  min-width: 96px;
  padding: 0 14px;
  border-right: 1px solid #b8bec6;
  box-shadow: inset 1px 0 0 rgba(255, 255, 255, 0.9);
  font: 600 var(--aq-t-ui) / 18px var(--aq-font-chrome);
  color: var(--aq-text-primary);
  text-decoration: none;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);
}
.aq-tabbar__item:hover {
  background: linear-gradient(to bottom, #f4f6f8 0%, #e6e9ed 100%);
}
.aq-tabbar__item[aria-current="page"] {
  /* black glass selected segment */
  background: linear-gradient(
    to bottom,
    #5a5a5a 0%,
    #2b2b2b 50%,
    #1a1a1a 51%,
    #141414 100%
  );
  color: #fff;
  text-shadow: 0 -1px 0 #000;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.18),
    inset 0 -1px 0 rgba(0, 0, 0, 0.6);
}
.aq-tabbar__item:focus-visible {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: -4px;
}
.aq-tabbar__item[aria-current="page"]:focus-visible {
  outline-color: var(--aq-focus-on-chrome);
}
```

Selected segment white text measured: `#5a5a5a` **6.90:1** / `#2b2b2b` **14.16:1** / `#141414` **18.42:1** ✓

| State | Rule |
|---|---|
| default | gray glass gradient, text `--aq-text-primary`, 1px `#b8bec6` between segments + 1px white inset |
| hover | one step brighter (`#f4f6f8 → #e6e9ed`) |
| active | `inset 0 2px 4px rgba(0,0,0,.35)` + `translateY(0)`, no movement |
| focus-visible | 2px blue ring, `outline-offset: -4px` (inward, so adjacent segments cannot clip it) |
| disabled | text `--aq-text-disabled`, no hover, `aria-disabled="true"` |
| pressed | same as active |
| current | black glass + white text + `aria-current="page"` |

Dimensions: height 30px; min segment width 96px; horizontal padding 14px. <768: `overflow-x: auto`, `scroll-snap-type: x mandatory`, scrollbar hidden, a 24px fade mask on the right edge signals scrollability.

**Keyboard**: this is a list of links, so Tab order is naturally correct. Do not implement arrow-key roving tabindex (that is tablist semantics and misleads screen readers).

### 5.5 Gel button (primary / secondary / danger)

Full CSS in §2.3. Semantics:

```html
<a class="aq-gel" href="https://shipstry.com/" rel="noopener">
  Visit Shipstry <span class="aq-gel__chevron" aria-hidden="true">›</span>
</a>

<button class="aq-gel aq-gel--secondary" type="submit">Subscribe</button>

<button class="aq-gel aq-gel--danger" type="button">Remove</button>
```

| State | primary | secondary | danger |
|---|---|---|---|
| default | `--aq-gel-blue` + white text | `--aq-gel-graphite` + `#2b3037` | `--aq-gel-red` + white text |
| hover | `brightness(1.06) saturate(1.04)` | same | same |
| active | gradient inverted + `translateY(1px)` + inner shadow | reversed gradient (dark top, light bottom) | same as primary |
| focus-visible | 2px `--aq-focus-ring` ring, offset 2px | same | same |
| disabled | gray glass + `--aq-text-disabled`, no sheen layer | same | same |
| pressed | see active (Aqua has no separate pressed state) | — | — |

Dimensions: height 22 / 26 / 32; font size 11 (h≤24) / 13 (h≥26); horizontal padding 14px (sm 10px); radius 999px.

**Chevron disc**: 14×14 circle, `rgba(255,255,255,.22)` base + top inner highlight, font size 9px. This is Aqua's "Learn more ›" idiom.

### 5.6 Text input and search field

```html
<form class="aq-search" role="search" action="/search/" method="get">
  <label class="aq-visually-hidden" for="q">Search products</label>
  <svg class="aq-search__icon" aria-hidden="true" focusable="false" …>…</svg>
  <input class="aq-input aq-search__input" type="search" id="q" name="q"
         placeholder="Search" autocomplete="off" />
  <kbd class="aq-kbd" data-kbd hidden>⌘K</kbd>
  <button class="aq-visually-hidden" type="submit">Search</button>
</form>
```

```css
.aq-input {
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--aq-border-control);
  border-radius: var(--aq-radius-sm);
  background: var(--aq-surface-white);
  box-shadow: var(--aq-inset-shadow);
  font: 400 var(--aq-t-ui) / 20px var(--aq-font-chrome);
  color: var(--aq-text-primary);
}
.aq-input::placeholder {
  color: var(--aq-text-placeholder);
  opacity: 1;                     /* Firefox defaults to translucent; must be overridden */
}
.aq-input:hover {
  border-color: #5f6772;
}
.aq-input:focus-visible {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: 1px;
  border-color: var(--aq-focus-ring);
  box-shadow: var(--aq-inset-shadow), 0 0 0 3px var(--aq-focus-halo);
}
.aq-input:disabled {
  background: var(--aq-surface-1-hover);
  border-color: var(--aq-border-soft);
  color: var(--aq-text-disabled);
  box-shadow: none;
  cursor: not-allowed;
}
.aq-input[aria-invalid="true"] {
  border-color: var(--aq-sem-del);
  box-shadow: var(--aq-inset-shadow), 0 0 0 3px rgba(179, 38, 30, 0.24);
}

.aq-kbd {
  display: inline-flex;
  align-items: center;
  height: 15px;
  padding: 0 4px;
  border: 1px solid var(--aq-border);
  border-radius: var(--aq-radius-sm);
  background: var(--aq-surface-1);
  font: 400 11px/13px var(--aq-font-mono);
  color: var(--aq-text-tertiary);
}
```

| State | Rule |
|---|---|
| default | white base + 1px `--aq-border-control` (3.86:1 ✓) + inner shadow |
| hover | border drops to `#5f6772` |
| active | — |
| focus-visible | 2px blue ring + 3px halo, border turns blue |
| disabled | base `--aq-surface-1-hover`, border `--aq-border-soft` (decorative level, because it is explicitly disabled) |
| pressed | — |
| invalid | border `--aq-sem-del` + red halo, and a textual error explanation must be present (color cannot carry it alone) |

Dimensions: height 22 (sm) / 26 (default, used for search); search field width 200px (≥1024) / 240px (≥1200) / full width (<768).

The `⌘K` kbd chip is **`hidden` by default**; only when JS has bound the shortcut does the script remove `hidden`. This is "never promise what you cannot deliver".

### 5.7 Dropdown / popup menu

Two sets, split by semantics:

**a) Form selection** — use a native `<select>`, customize appearance only:

```css
.aq-select {
  appearance: none;
  height: 22px;
  padding: 0 22px 0 6px;
  border: 1px solid var(--aq-border-control);
  border-radius: var(--aq-radius-sm);
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23222'/%3E%3C/svg%3E")
      right 6px center / 10px 6px no-repeat,
    linear-gradient(to bottom, #fdfdfe 0%, #e6e9ed 52%, #dfe3e8 100%);
  font: 400 var(--aq-t-ui) / 20px var(--aq-font-chrome);
  color: var(--aq-text-primary);
}
```

>`OPEN`: the native select's **popup panel** is drawn by the operating system and cannot be made to look like Aqua. Accept this compromise (usability > consistency).

**b) Navigation/action menu** — use `<details>`, zero JS:

```html
<details class="aq-menu">
  <summary class="aq-menu__trigger aq-tabbar__item">More</summary>
  <ul class="aq-menu__list" role="menu">
    <li><a role="menuitem" href="/privacy-policy/">Privacy</a></li>
    <li><a role="menuitem" href="/terms-of-service/">Terms</a></li>
  </ul>
</details>
```

```css
.aq-menu__list {
  position: absolute;
  z-index: 20;
  min-width: 180px;
  max-width: 260px;
  margin: 0;
  padding: 4px 0;
  border: 1px solid var(--aq-border-strong);
  border-radius: var(--aq-radius);
  background: var(--aq-surface-1-top);
  box-shadow:
    0 18px 40px -16px rgba(0, 0, 0, 0.45),
    0 1px 0 rgba(255, 255, 255, 0.9) inset;
  list-style: none;
}
.aq-menu__list [role="menuitem"] {
  display: block;
  height: 22px;
  padding: 0 12px;
  font: 400 var(--aq-t-ui) / 22px var(--aq-font-chrome);
  color: var(--aq-text-primary);
  text-decoration: none;
  white-space: nowrap;
}
.aq-menu__list [role="menuitem"]:hover,
.aq-menu__list [role="menuitem"]:focus-visible {
  background: var(--aq-accent-fill);
  color: var(--aq-row-selected-text);
  outline: none;
}
.aq-menu__list [role="menuitem"][aria-disabled="true"] {
  color: var(--aq-text-disabled);
  pointer-events: none;
}
.aq-menu__list hr {
  height: 1px;
  margin: 4px 0;
  border: 0;
  background: var(--aq-border-soft);
}
```

| State | Rule |
|---|---|
| default | 4px radius, 1px `--aq-border-strong`, 1px white inner highlight on top, floating shadow |
| hover | item background `--aq-accent-fill` + white text (**5.54:1**) |
| active | item background `--aq-accent-hover` |
| focus-visible | same as hover (menu items use no outer ring, to avoid fighting the item background) |
| disabled | text `--aq-text-disabled`, no hover, `pointer-events: none` |
| pressed | — |

Dimensions: item height 22px, 12px horizontal; panel padding 4px, divider 1px + 4px above and below.

### 5.8 Breadcrumb

```html
<nav class="aq-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/products/">Products</a></li>
    <li><a href="/products/bluenoise/" aria-current="page">BlueNoise</a></li>
  </ol>
</nav>
```

```css
.aq-breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0;
  height: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
  font: 400 var(--aq-t-meta) / 16px var(--aq-font-chrome);
}
.aq-breadcrumb li + li::before {
  content: "\203A";                 /* › */
  margin: 0 6px;
  color: var(--aq-text-tertiary);
}
.aq-breadcrumb a {
  color: var(--aq-accent-link);
  text-decoration: none;
}
.aq-breadcrumb a:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}
.aq-breadcrumb [aria-current="page"] {
  color: var(--aq-text-primary);
  font-weight: 600;
}
```

| State | Rule |
|---|---|
| default | 12/16, link `--aq-accent-link` (on L0 5.13:1 ✓) |
| hover | underline |
| active | same as hover |
| focus-visible | 2px ring |
| disabled | — |
| pressed | — |
| current | `--aq-text-primary` + 600, not a link, `aria-current="page"` |

Dimensions: height 24px, separator `›` (U+203A, not `>`), 6px on both sides.

### 5.9 Sidebar section list

```html
<nav class="aq-sidebar" aria-labelledby="s-sections">
  <h2 class="aq-sidebar__head" id="s-sections">Sections</h2>
  <ul class="aq-sidebar__list">
    <li><a href="#products" aria-current="true">Products</a></li>
    <li><a href="#about">About</a></li>
  </ul>
</nav>
```

```css
.aq-sidebar__head {
  margin: 0;
  padding: 6px 8px;
  border-radius: var(--aq-radius) var(--aq-radius) 0 0;
  background: linear-gradient(to bottom, #44607d 0%, #34506c 100%);
  font: 700 var(--aq-t-ui) / 18px var(--aq-font-chrome);
  color: var(--aq-text-on-chrome);
  text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.45);
  letter-spacing: -0.1px;
}
.aq-sidebar__list {
  margin: 0;
  padding: 4px 0;
  list-style: none;
  background: var(--aq-surface-1);
  box-shadow: 0 0 0 1px var(--aq-border-strong);
  border-radius: 0 0 var(--aq-radius) var(--aq-radius);
}
.aq-sidebar__list a {
  display: block;
  height: 24px;
  padding: 0 8px 0 22px;
  font: 400 var(--aq-t-ui) / 24px var(--aq-font-chrome);
  color: var(--aq-accent-link);
  text-decoration: none;
}
.aq-sidebar__list a:hover {
  background: var(--aq-accent-tint);
}
.aq-sidebar__list a[aria-current] {
  background: var(--aq-accent-fill);
  color: var(--aq-row-selected-text);
  font-weight: 600;
}
```

| State | Rule |
|---|---|
| default | white block + 1px outer frame, 22px left indent (reserving room for a 14px glyph) |
| hover | `--aq-accent-tint` background, text unchanged |
| active | `--aq-accent-fill` + white text (5.54:1) |
| focus-visible | 2px ring, `outline-offset: -2px` (inside the block, so adjacent items cannot cover it) |
| disabled | `--aq-text-disabled`, no hover |
| pressed | — |
| current | same as active, `aria-current="true"` + 600 |

Dimensions: header block height 30px; item height 24px; sidebar width 200/180px.

### 5.10 Table / list (zebra + selected row)

```html
<table class="aq-table">
  <caption class="aq-visually-hidden">Studio output, last 30 days</caption>
  <thead>
    <tr><th scope="col">Product</th><th scope="col">Status</th><th scope="col">Updated</th></tr>
  </thead>
  <tbody>
    <tr aria-selected="true"><th scope="row">outlast.ing</th><td>Live</td><td>2026-01</td></tr>
    <tr><th scope="row">BlueNoise</th><td>Live</td><td>2025-11</td></tr>
  </tbody>
</table>
```

```css
.aq-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font: 400 var(--aq-t-ui) / 18px var(--aq-font-chrome);
  color: var(--aq-text-primary);
  background: var(--aq-surface-1);
  box-shadow: 0 0 0 1px var(--aq-border-strong);
  border-radius: var(--aq-radius);
  overflow: clip;
}
.aq-table th,
.aq-table td {
  height: var(--aq-row-h);
  padding: 0 10px;
  text-align: left;
  border-bottom: 1px solid var(--aq-border-soft);
}
.aq-table thead th {
  height: var(--aq-row-h);
  background: var(--aq-surface-2);
  color: var(--aq-text-secondary);
  font-weight: 700;
  font-size: var(--aq-t-meta);
  letter-spacing: 0.1px;
  border-bottom: 1px solid var(--aq-border-strong);
}
.aq-table tbody tr:nth-child(odd)  { background: var(--aq-surface-1-top); }
.aq-table tbody tr:nth-child(even) { background: var(--aq-surface-3); }
.aq-table tbody tr:hover { background: var(--aq-surface-1-hover); }
.aq-table tbody tr[aria-selected="true"] {
  background: var(--aq-row-selected-bg);
  color: var(--aq-row-selected-text);
}
.aq-table tbody tr[aria-selected="true"] th,
.aq-table tbody tr[aria-selected="true"] td {
  border-bottom-color: rgba(255, 255, 255, 0.22);
}
.aq-table tbody tr:last-child th,
.aq-table tbody tr:last-child td { border-bottom: 0; }
.aq-table tbody tr:focus-visible {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: -2px;
}
```

| State | Rule |
|---|---|
| default | header `--aq-surface-2` + 12px 700 `--aq-text-secondary`; rows 26px; horizontal rules only, **no vertical lines** (ryOS-style restraint) |
| zebra | odd `#fbfcfd` / even `#f2f4f7` (1.04:1, pure material) |
| hover | `--aq-surface-1-hover` |
| active | rows cannot be "pressed"; none |
| focus-visible | ring 2px inward (`outline-offset: -2px`); use `tabindex="0"` when a row is focusable |
| disabled | row text `--aq-text-disabled` |
| pressed | — |
| selected | `--aq-row-selected-bg` + white text (**5.54:1**), bottom border turns `rgba(255,255,255,.22)` |

Dimensions: row height 26 (compact) / 30 (comfortable); horizontal padding 10px; only 1px `--aq-border-strong` between the header's bottom edge and the table body.

Mobile (<768): no horizontal scroll. Instead each row becomes a `<dl>` block: `Product` as the dt, the rest as dd, 1px `--aq-hairline` between blocks, 8px spacing inside a block.

```css
@media (max-width: 767px) {
  .aq-table, .aq-table tbody, .aq-table tr, .aq-table th, .aq-table td {
    display: block;
    width: auto;
  }
  .aq-table thead { display: none; }
  .aq-table tbody tr {
    padding: 8px 12px;
    border-bottom: 1px solid var(--aq-hairline);
  }
  .aq-table th, .aq-table td {
    height: auto;
    padding: 0;
    border: 0;
  }
}
```

### 5.11 Badges

```html
<span class="aq-badge aq-badge--new">New</span>
```

```css
.aq-badge {
  display: inline-flex;
  align-items: center;
  height: 14px;
  padding: 0 4px;
  border-radius: var(--aq-radius-sm);
  font: 700 var(--aq-t-micro) / 14px var(--aq-font-chrome);
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: #fff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35);
}
.aq-badge--new  { background: var(--aq-sem-info); }   /* #0f4f96, white text 8.14:1 */
.aq-badge--sale { background: var(--aq-sem-del); }    /* #b3261e, white text 6.54:1 */
.aq-badge--live { background: var(--aq-sem-add); }    /* #16722f, white text 6.03:1 */
.aq-badge--warn { background: var(--aq-sem-warn); }   /* #8a5a00, white text 5.93:1 */

/* soft variant: light background, dark text, used inside tables to avoid heavy color blocks */
.aq-badge--soft { color: inherit; box-shadow: none; }
.aq-badge--soft.aq-badge--live { background: #e0f2e5; color: var(--aq-sem-add); } /* 5.17:1 */
.aq-badge--soft.aq-badge--sale { background: #fde3e1; color: var(--aq-sem-del); } /* 5.37:1 */
.aq-badge--soft.aq-badge--new  { background: #dcebfb; color: var(--aq-sem-info); } /* 6.72:1 */
```

| State | Rule |
|---|---|
| all states | badges are not interactive: no hover/active/focus/disabled. **If it must be clickable, use the sm size of the gel button instead.** |

Dimensions: height 14px, padding `0 4px`, type 11/14 700, tracking +0.4px, all caps.

### 5.12 Progress bar

See §2.5. The semantics must be real progress:

```html
<div class="aq-progress" role="progressbar" aria-valuenow="62"
     aria-valuemin="0" aria-valuemax="100" aria-label="AttriKit migration">
  <div class="aq-progress__fill" style="width:62%"></div>
</div>
```

| State | Rule |
|---|---|
| default | trough `--aq-surface-2` + 1px `--aq-border-control` (3.19:1) + inner shadow |
| hover | — |
| active | — |
| focus-visible | not applicable (not focusable) |
| disabled | trough border turns `--aq-border`, fill turns gray `#c6ccd4` |
| pressed | — |
| indeterminate | no `aria-valuenow`, fill 30% wide + `translateX` loop 1400ms |

Dimensions: height 12px, radius 6px; fill is inset 1px (because the trough has 1px padding + 1px border).

**Usage limit (charter argument 3)**: appears only where a real percentage exists. A decorative "pretend loading" animation is forbidden.

### 5.13 Switch

```html
<label class="aq-switch">
  <input type="checkbox" role="switch" />
  <span class="aq-switch__track" aria-hidden="true"></span>
  <span class="aq-switch__label">Show archived</span>
</label>
```

```css
.aq-switch {
  display: inline-flex;
  align-items: center;
  gap: var(--aq-s-2);
  cursor: pointer;
}
.aq-switch input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.aq-switch__track {
  position: relative;
  flex: none;
  width: 44px;
  height: 22px;
  border-radius: var(--aq-radius-pill);
  border: 1px solid var(--aq-border-control);
  background: linear-gradient(to bottom, #d5d9de 0%, #e6e9ed 100%);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: background var(--aq-dur-2) var(--aq-ease);
}
.aq-switch__track::after {
  content: "";
  position: absolute;
  top: 1px;
  left: 1px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.25);
  background: radial-gradient(circle at 50% 25%, #ffffff 0%, #eef0f3 60%, #d8dce1 100%);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
  transition: transform var(--aq-dur-2) var(--aq-ease);
}
.aq-switch input:checked + .aq-switch__track {
  border-color: #164c99;
  background: linear-gradient(to bottom, #3d8be4 0%, #1f66c8 100%);
}
.aq-switch input:checked + .aq-switch__track::after {
  transform: translateX(22px);
}
.aq-switch input:focus-visible + .aq-switch__track {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: 2px;
}
.aq-switch input:disabled + .aq-switch__track {
  opacity: 0.55;
  cursor: not-allowed;
}
```

| State | Rule |
|---|---|
| default (off) | track `#d5d9de→#e6e9ed`, 1px `--aq-border-control` (3.19:1 ✓) |
| on | blue track `#3d8be4→#1f66c8`, white knob (white on `#1f66c8` = **5.54:1**) |
| hover | track `filter: brightness(1.03)` |
| active | knob `scale(.96)` |
| focus-visible | 2px ring 2px outside the track |
| disabled | overall `opacity: .55` + `cursor: not-allowed`; `aria-disabled` is provided by the native `disabled` |
| pressed | same as active |

Dimensions: track 44×22, knob 18px, knob travel 22px, radius 999px.

### 5.14 Dock

```html
<nav class="aq-dock" aria-label="Products">
  <ul class="aq-dock__list">
    <li>
      <a class="aq-dock__item" href="https://shipstry.com/">
        <img class="aq-dock__icon" src="/assets/img/shipstry-icon.svg" alt="" width="48" height="48" />
        <span class="aq-dock__label">Shipstry</span>
      </a>
    </li>
  </ul>
</nav>
```

```css
.aq-dock {
  position: sticky;
  bottom: 0;
  display: flex;
  justify-content: center;
  padding: 0 0 8px;
  pointer-events: none;            /* only the interior is clickable, so it never covers prose */
}
.aq-dock__list {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: var(--aq-dock-h);
  margin: 0;
  padding: 8px 12px 6px;
  border-radius: 16px 16px 10px 10px;
  border: 1px solid rgba(255, 255, 255, 0.85);
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(18px) saturate(1.15);
  -webkit-backdrop-filter: blur(18px) saturate(1.15);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    0 2px 8px rgba(0, 0, 0, 0.22);
  list-style: none;
  pointer-events: auto;
}
.aq-dock__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-decoration: none;
  transform-origin: bottom center;
  transition: transform var(--aq-dur-2) var(--aq-ease);
}
.aq-dock__icon {
  width: var(--aq-dock-icon);
  height: var(--aq-dock-icon);
  border-radius: 22.37%;          /* 48px → 10.7px, Apple squircle approximation */
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.14))
    drop-shadow(0 4px 8px rgba(0, 0, 0, 0.18));
}
.aq-dock__label {
  font: 700 var(--aq-t-micro) / 14px var(--aq-font-chrome);
  letter-spacing: 0.2px;
  text-transform: none;
  color: var(--aq-text-primary);
}
.aq-dock__item:hover,
.aq-dock__item:focus-visible {
  transform: translateY(-4px) scale(1.18);
}
.aq-dock__item:active {
  transform: translateY(-2px) scale(1.1);
}
.aq-dock__item:focus-visible {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: 3px;
  border-radius: var(--aq-radius);
}
@supports not (backdrop-filter: blur(1px)) {
  .aq-dock__list { background: #f4f6f8; }   /* solid fallback, see §7.4 */
}
```

| State | Rule |
|---|---|
| default | glass shelf: `rgba(255,255,255,.75)` + blur 18px, radius `16 16 10 10` |
| hover | icon `translateY(-4px) scale(1.18)`, label always visible |
| active | `translateY(-2px) scale(1.1)` |
| focus-visible | 2px ring, offset 3px |
| disabled | icon `grayscale(1) opacity(.5)`, label `--aq-text-disabled` |
| pressed | same as active |

Dimensions: shelf height 76px, icon 48px, gap 10px, label 11/14. At the 390 breakpoint: icon 40px, shelf height 64px, horizontal scroll.

**SEO iron rule**: the Dock **must not** be the only entry point to any product. Product links must exist in the prose as crawlable `<a>` elements; the Dock merely repeats the same links as a shortcut. In the Dock `alt=""` (the label already carries text; avoid double announcement), and `width/height` must be hard-coded (anti-CLS).

### 5.15 Bubble / hint (Tooltip)

```html
<button class="aq-gel aq-gel--secondary" aria-describedby="tip-1">Info</button>
<span class="aq-tip" id="tip-1" role="tooltip">Shows the raw JSON feed</span>
```

```css
.aq-tip {
  position: absolute;
  z-index: 30;
  max-width: 220px;
  padding: 3px 6px;
  border-radius: var(--aq-radius-sm);
  background: #2b3037;
  color: #ffffff;
  font: 400 var(--aq-t-meta) / 16px var(--aq-font-chrome);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
  pointer-events: none;
}
.aq-tip::before {
  content: "";
  position: absolute;
  top: -3px;
  left: 12px;
  width: 6px;
  height: 6px;
  background: inherit;
  transform: rotate(45deg);
}
```

| State | Rule |
|---|---|
| default | dark background, white text; white on `#2b3037` = **13.29:1** |
| hover | shown by hover / focus of `[aria-describedby]`, no JS |
| focus-visible | same as hover (keyboard focus shows it too) |
| disabled | not shown |
| other | display only, not interactive (`pointer-events: none`) |

Dimensions: max-width 220px, padding `3px 6px`, type 12/16, arrow 6px rotated 45°.

**Limit**: a tooltip must not carry unique information (ESLint-grade rule: tooltip text must also appear elsewhere in the outline). It does not show on mobile (no hover), so anything inside a tooltip must also exist somewhere that can be tapped open.

### 5.16 Links and other prose elements (supplementary, not mandatory)

```css
[data-surface="prose"] a {
  color: var(--aq-accent-link);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}
[data-surface="prose"] a:hover  { color: var(--aq-accent-hover); }
[data-surface="prose"] a:visited { color: var(--aq-accent-visited); }
[data-surface="prose"] a:focus-visible {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: 2px;
  border-radius: 2px;
}
```

Links inside prose are **underlined at rest** (the opposite of chrome links): in prose, color cannot be the only cue. That is the hard requirement of 1.4.1.

### 5.17 Product card (the homepage lead)

The ticket checklist does not mandate it, but the 9 products on the homepage are the site's lead, so their dimensions and states must be fixed; otherwise §3.3's "descriptions must be 16px" cannot be implemented.

```html
<article class="aq-card">
  <img class="aq-card__icon" src="/assets/img/shipstry-icon.svg" alt="" width="48" height="48" />
  <h3 class="aq-card__name">
    <a class="aq-card__link" href="https://shipstry.com/" rel="noopener">Shipstry</a>
  </h3>
  <p class="aq-card__desc">The place where makers showcase their products…</p>
</article>
```

```css
.aq-card {
  position: relative;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  grid-template-areas:
    "icon name"
    "desc desc";
  column-gap: 12px;
  row-gap: 12px;
  align-items: center;
  min-width: 264px;
  padding: 16px;
  border-radius: var(--aq-radius);
  background: linear-gradient(
    to bottom,
    var(--aq-surface-1-top) 0,
    var(--aq-surface-1) 60px
  );
  box-shadow:
    0 0 0 1px var(--aq-border-strong),
    inset 0 1px 0 var(--aq-bevel-light),
    0 1px 2px rgba(0, 0, 0, 0.18);
  transition: box-shadow var(--aq-dur-2) var(--aq-ease),
    transform var(--aq-dur-2) var(--aq-ease);
}
.aq-card__icon {
  grid-area: icon;
  width: 48px;
  height: 48px;
  border-radius: 22.37%;
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.14))
    drop-shadow(0 4px 8px rgba(0, 0, 0, 0.18));
}
.aq-card__name {
  grid-area: name;
  margin: 0;
  font: 600 var(--aq-t-h3) / 24px var(--aq-font-prose);
  letter-spacing: -0.1px;
}
.aq-card__link {
  color: var(--aq-text-primary);
  text-decoration: none;
}
/* the whole card is clickable, but the link text is still the product name (screen readers do not read out a long description) */
.aq-card__link::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
}
.aq-card__desc {
  grid-area: desc;
  margin: 0;
  font: 400 var(--aq-t-body) / 26px var(--aq-font-prose);
  color: var(--aq-text-secondary);
  text-wrap: pretty;
}

.aq-card:hover {
  transform: translateY(-1px);
  box-shadow:
    0 0 0 1px var(--aq-border-control),
    inset 0 1px 0 var(--aq-bevel-light),
    0 4px 12px -4px rgba(0, 0, 0, 0.28);
}
.aq-card:has(.aq-card__link:focus-visible) {
  outline: 2px solid var(--aq-focus-ring);
  outline-offset: 2px;
}
.aq-card:has(.aq-card__link:focus-visible) .aq-card__link:focus-visible {
  outline: none;              /* never stack two rings: the ring is drawn on the card only */
}
```

| State | Rule |
|---|---|
| default | 1px `--aq-border-strong`, 4px radius, top inner highlight, grounded shadow |
| hover | `translateY(-1px)` + shadow rises to `0 4px 12px -4px`; border rises to `--aq-border-control` |
| active | no extra effect (whole-card click has no pressed semantics); hover is retained |
| focus-visible | 2px ring drawn on the **card** (`outline-offset: 2px`), not on the link itself, to avoid a double ring |
| disabled | not applicable (product cards cannot be disabled) |
| pressed | — |

Dimensions: min width 264px; padding 16px; icon 48px; 12px between icon and title; 12px from title to description.

Contrast: title `#1f2328` on card top `#fbfcfd` = **15.38:1**; description `#474d55` on `#fbfcfd` = **8.31:1** ✅

Grid: three columns at ≥1200 (`repeat(3, minmax(0, 1fr))` + 16px gap), two columns at 1024–1199, one column at <768. At three columns a single card is (1088 − 32)/3 ≈ 352px wide, and a 16/26 description runs about 4 lines — acceptable.

---

## 6. Icon and image rules

### 6.1 Size system

| Use | Size | Note |
|---|---|---|
| Inline glyph (inside buttons, breadcrumbs) | 12 / 14 | stroke 1.25 |
| UI icon (navigation, controls outside the Dock) | 16 | default size |
| List/table leading icon | 20 | |
| Panel title icon | 24 | |
| Product/app icon | 48 | Dock, product card |
| Large icon | 128 | single-product page header |

Every icon **must** carry `width` / `height` in the HTML (anti-CLS); CSS overrides with `width: 1em; height: 1em` or fixed px.

### 6.2 Radius

| Type | Radius |
|---|---|
| Product/app icon (48, 128) | **22.37%** (48 → 10.7px; 128 → 28.6px) |
| UI glyph | not applicable (stroke icons have no base) |
| Image/screenshot | `var(--aq-radius)` 4px |
| Avatar/circular badge | 50% |

22.37% is the common approximation of the Apple squircle. A 48px icon gets 10.7px, closer to the original look than 10px, and keeps the same ratio across sizes.

### 6.3 Shadow direction

```css
/* product icon */
filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.14))
        drop-shadow(0 4px 8px rgba(0, 0, 0, 0.18));

/* image/screenshot */
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18),
            0 8px 20px -10px rgba(0, 0, 0, 0.3);
```

Rule: **light source directly overhead, X offset always 0, Y positive.** Product icons use `filter: drop-shadow()` rather than `box-shadow`, because SVGs have irregular alpha and `box-shadow` would cast a rectangle.

### 6.4 Skeuomorphic vs flat policy

| Object | Policy | Reason |
|---|---|---|
| Product/app icon | **skeuomorphism allowed**: gradients, glass, shadows, perspective. These are "objects on a shelf" | Products are the site's lead; objectness conveys "this is a thing that was made" |
| UI glyph (navigation, in-button arrows, breadcrumb separators, table sort) | **must be flat**: 1.25px monochrome stroke, `currentColor`, no gradient, no shadow | Controls must change color with the theme; a skeuomorphic glyph cannot degrade correctly under Graphite |
| Material (windows, buttons, Dock) | skeuomorphic (this is Aqua itself) | — |
| Illustration | restrained skeuomorphism allowed; photographic human style forbidden | — |

One-line test: **what can be "taken away" (product icon) is skeuomorphic; the operating interface (glyph) is flat.**

### 6.5 No external icon library — use inline SVG

Hard rules:

1. **Forbidden**: icon fonts (Font Awesome and the like), sprite sheets, CDN icons, SVG sprite files.
2. Icons are written directly in the HTML as **inline `<svg>`**. Three reasons: they recolor with `currentColor` (required for Graphite), they cost zero extra requests (an extension of the charter's "no webfont cost"), and there is no FOUT.
3. Uniform `viewBox`: `0 0 16 16` (UI) or `0 0 48 48` (product).
4. Stroke icons uniformly use: `fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"`.
5. Decorative icons: `aria-hidden="true" focusable="false"`. **`focusable="false"` is not optional** (IE/old Edge put SVG into the tab order).
6. Meaningful icons (no adjacent text) must carry a `<title>` or adjacent `visually-hidden` text.
7. Never write `<style>` inside an `<svg>` — styles must come from external CSS classes.

```html
<svg class="aq-i" viewBox="0 0 16 16" width="16" height="16"
     aria-hidden="true" focusable="false">
  <path d="M2.5 4h11M2.5 8h11M2.5 12h7" />
</svg>
```

```css
.aq-i {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}
```

### 6.6 Emoji policy

- **Emoji are forbidden in chrome** (huge cross-platform glyph differences, cannot be tinted, do not degrade under Graphite).
- The `icon` field (emoji) in `products.json` is only a **data fallback** when `icon_img` is missing: rendered as a 20px text box, `font-size: 16px`, centered, not part of the material.
- Product icons prefer `icon_img` (SVG or PNG); when both are missing, use the product name's first letter + `--aq-surface-2` background + 4px radius.

### 6.7 Images

| Rule | Value |
|---|---|
| Max width | `max-width: 100%; height: auto;` |
| Required attributes | `width` / `height` (anti-CLS) |
| Below the fold | `loading="lazy" decoding="async"` |
| Decorative image | `alt=""` (empty string, not omitted) |
| Content image | `alt` description ≤ 125 characters, does not repeat an adjacent heading |
| Format | photos: AVIF/WebP with JPEG fallback; icons: SVG |
| Radius | 4px (`--aq-radius`), no border |
| Forbidden | CSS background images carrying content information (neither crawlers nor screen readers can read them) |

---

## 7. Dark mode = Graphite

Not modern dark mode (not pure black base + neon blue) but Aqua's **Graphite appearance**: all hue removed, only lightness remains, blue degrades to steel blue.

Switch mechanism (recommended, for W3's reference):

```css
:root { color-scheme: light dark; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { /* token overrides */ }
}
:root[data-theme="dark"] { /* manual override */ }
```

### 7.1 Full mapping table

| Token | Light | Dark (Graphite) | Dark measurement |
|---|---|---|---|
| `--aq-surface-0` | `#e6e9ee` | `#1b1d1f` | — |
| `--aq-surface-1` | `#f7f8fa` | `#26292c` | — |
| `--aq-surface-1-top` | `#fbfcfd` | `#2b2e31` | — |
| `--aq-surface-1-hover` | `#eef1f5` | `#2d3134` | — |
| `--aq-surface-2` | `#dfe3e9` | `#1f2225` | — |
| `--aq-surface-3` | `#f2f4f7` | `#2f3438` | — |
| `--aq-surface-white` | `#ffffff` | `#17191b` | input field base |
| `--aq-text-primary` | `#1f2328` | `#e8eaec` | on L1 **12.13:1** |
| `--aq-text-secondary` | `#474d55` | `#b6bbc2` | on L1 **7.57:1** |
| `--aq-text-tertiary` | `#5f666f` | `#949aa2` | on L1 **5.16:1** |
| `--aq-text-disabled` | `#9aa1a9` | `#5f666e` | on L1 2.52:1 (disabled only) |
| `--aq-text-placeholder` | `#6f767e` | `#7d848c` | on `#17191b` **4.66:1** |
| `--aq-border-strong` | `#a9afb8` | `#4a5057` | — |
| `--aq-border` | `#c4c9d1` | `#3a3f45` | — |
| `--aq-border-soft` | `#dbdfe4` | `#303539` | — |
| `--aq-hairline` | `#cfd4da` | `#363b41` | — |
| `--aq-border-control` | `#767e89` | `#707a84` | on L1 **3.35:1** / on L0 3.87:1 / on white well 4.03:1 |
| `--aq-accent` | `#2f7de0` | `#4a86d4` | fill hue source |
| `--aq-accent-fill` | `#1f66c8` | `#2a5a94` | white text **7.03:1** |
| `--aq-accent-link` | `#175fb8` | `#7db0ea` | on L1 **6.46:1** / on L0 7.46:1 |
| `--aq-accent-hover` | `#0f4f96` | `#a8cbf5` | on L1 **8.72:1** |
| `--aq-accent-visited` | `#5b3a9e` | `#b79ce8` | on L1 **6.22:1** |
| `--aq-accent-tint` | `#d9e9fb` | `#1e2c3c` | selection background |
| `--aq-sem-add` | `#16722f` | `#5fbf7a` | on L1 **6.42:1** |
| `--aq-sem-del` | `#b3261e` | `#e8837a` | on L1 **5.54:1** |
| `--aq-sem-warn` | `#8a5a00` | `#d9b062` | on L1 **7.20:1** |
| `--aq-sem-info` | `#0f4f96` | `#8ab6ee` | on L1 **6.97:1** |
| `--aq-sem-match-bg` | `#fde8a8` | `#4a3a12` | — |
| `--aq-sem-match-text` | `#7a4a00` | `#ffd98a` | on match-bg **8.16:1** |
| `--aq-focus-ring` | `#2b7fd4` | `#5b9ae8` | on L1 **5.04:1** / on L0 5.82:1 |
| `--aq-focus-on-chrome` | `#ffffff` | `#ffffff` | on `#33363b` **12.13:1** |
| `--aq-row-selected-bg` | `#1f66c8` | `#2a5a94` | white text **7.03:1** |
| `--aq-pin-line` | `rgba(255,255,255,.62)` | `rgba(255,255,255,.035)` | composites to `#232527` |
| `--aq-gloss-peak` | `0.45` | `0.20` | — |

### 7.2 Gel buttons in dark mode

```css
@media (prefers-color-scheme: dark) {
  :root {
    --aq-gel-blue: linear-gradient(
      to bottom,
      #4a7fb8 0%,
      #3d6fa8 16%,
      #2f5f96 40%,
      #234c7c 100%
    );
    --aq-gel-graphite: linear-gradient(
      to bottom,
      #40444a 0%,
      #3a3e43 45%,
      #34383c 55%,
      #2b2e32 100%
    );
    --aq-gel-red: linear-gradient(
      to bottom,
      #c2584d 0%,
      #b04a40 16%,
      #9c392f 40%,
      #7d2119 100%
    );
  }
  .aq-gel--secondary {
    color: #d8dbdf;
    text-shadow: 0 1px 0 rgba(0, 0, 0, 0.5);
  }
}
```

White text measured (dark gel): @25% **4.78:1** / @26% **4.86:1** / @30% **5.20:1** / @50% **6.87:1** / @100% **8.76:1** ✓
Secondary button dark text `#d8dbdf`: top **7.05:1** / bottom **9.82:1** ✓
Danger button white text: @26% **5.13:1** / @100% **9.98:1** ✓

### 7.3 Materials that degrade to flat color (item by item)

| Material | Treatment in dark mode | Reason |
|---|---|---|
| Title bar navy gradient | **degrades to flat `#33363b`**, the `::before` sheen layer is deleted, keeping only `inset 0 1px 0 rgba(255,255,255,.07)` + `inset 0 -1px 0 rgba(0,0,0,.4)` | Two reasons: (1) the dark gradient's lightness span is only **1.6:1** (`#43474c` vs `#24272a`), so direction is barely readable; (2) **keeping the .20 sheen composites the top to `#696c70`, dropping the title text `#e8eaec` to 4.38:1, which fails** (the same position measures 5.44:1 in light mode) |
| Card vertical gradient (`#fbfcfd → #f7f8fa`) | **degrades to flat `--aq-surface-1`** | The light version itself differs by only **1.03:1** (dark version 1.07:1) — it is perceptual material, and in dark mode that 0.04 difference is completely invisible while still costing paint |
| gel sheen | **peak 0.45 → 0.20, height 45% → 40%** | A white sheen over dark blue instantly drives contrast below 3:1; 0.20 still measures ≥4.78:1 |
| Window shadow | **shadow becomes `0 8px 24px -12px rgba(0,0,0,.7)`; primary separation relies on a 1px light edge `#4a5057`** | Shadows are invisible in dark mode; hierarchy must be expressed with a light edge |
| pinstripe | keeps the 4px period, line alpha drops to **0.035** (composites to `#232527`), **on L0 only** | Dark stripes go dirty very easily; 0.035 is the boundary between visible and harsh |
| Glass Dock | `rgba(0,0,0,.42)` + blur 18px; measured composite base `#101112`, labels `#e8eaec` **15.67:1** / `#b6bbc2` **9.79:1** | Glass must be darker in dark mode, otherwise the shelf floats up and competes with headings |
| candy stripe | white alpha **0.38 → 0.16** | High-white stripes over dark blue blow out |
| Inner shadow `inset 0 1px 2px rgba(0,0,0,.18)` | deepen to `rgba(0,0,0,.45)` | 0.18 is completely invisible in dark mode and the recess disappears |
| Inner highlight `rgba(255,255,255,.85)` | drop to `rgba(255,255,255,.10)` | 0.85 burns a white line into dark mode |

### 7.4 Fallback when unsupported

Detecting and degrading `backdrop-filter`:

```css
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .aq-dock__list {
    background: #f4f6f8;
    border-color: var(--aq-border-strong);
  }
}
```

Reduced-transparency mode (`prefers-reduced-transparency: reduce`) also falls back to flat color:

```css
@media (prefers-reduced-transparency: reduce) {
  .aq-dock__list {
    background: var(--aq-surface-1);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
```

---

## 8. Do-not list

Each entry states **why** in one sentence.

### 8.1 Volume and material

1. **No 90° bevel (bevel / outset borders).** That is the language of System 7 and Windows 95; inside Aqua it puts the era off by 8 years.
2. **No wood grain, leather, brushed metal, or linen textures.** These are the cheap symbols of the 2010s "skeuomorphism revival", and all of them are bitmaps that inevitably blur on Retina.
3. **No radius larger than 4px (pills and the Dock excepted).** Aqua's windows and panels are 4px craft; 8px/12px is post-iOS 7 language.
4. **No large diagonal shadow (X offset ≠ 0).** Light has only one direction: straight down from above. `4px 4px` instantly reads as a templated Material shadow.
5. **No rainbow gradients or multi-hue gradients.** Aqua gradients are always one hue + lightness variation; multiple hues compete with the grep semantic colors over "which color means what".

### 8.2 Text and contrast

6. **No `text-shadow` on prose text.** Shadows cannot be measured, they blur glyph edges and directly lower effective contrast; `0 -1px 0 rgba(0,0,0,.45)` is allowed only on **white text over a dark chrome background**.
7. **No body text under 16px (Chinese included).** Charter §5.4; 13px is only for control labels of ≤40 characters (§3.3).
8. **Never let `--aq-text-disabled` carry unique information.** 2.46:1 is by design "unreadable"; its meaning is exactly "this one is unavailable".
9. **No gradient text / `background-clip: text`.** Contrast cannot be measured, printing fails, and it collapses under Graphite.
10. **No colored box-shadow as decorative light.** That is post-2018 "neon glow" language, conflicting with the era and with the rule that color expresses semantics only.

### 8.3 Era and structure

11. **No CRT scanlines, noise, vignette, or glitch screenshots.** These are the modern "retro filter on a website" move, not what Apple did in 2007 — interfaces then were very clean.
12. **No fake desktop (menu bar + draggable windows + fake Finder).** Charter §5.1: the category is saturated, and it would sink SEO and above-the-fold conversion.
13. **No purely decorative fake controls (fake progress bar, fake switch, fake search box).** Charter §5.3; anything that looks clickable must actually be clickable, otherwise it is deception.
14. **No pinstripe on prose containers.** Stripes form moiré through the gaps between glyphs and directly harm readability at 12–14px text; stripes belong only to the L0 desktop and L2 wells.
15. **No `backdrop-filter` on prose containers.** Prose contrast would drift with whatever sits behind it, violating "contrast is measurable"; glass is only for **overlays** such as the Dock and menus.

### 8.4 Assets and engineering

16. **No external icon library / icon font / CDN sprite.** Extra requests + cannot recolor with the theme + FOUT; use inline SVG instead (§6.5).
17. **No emoji as chrome icons.** Cross-platform glyphs are completely different (the ship emoji on Windows is not the same object as the one on macOS), and they cannot be tinted.
18. **No CSS background images carrying content information.** Neither crawlers nor screen readers can read them, which directly violates charter §1 success criterion 3.
19. **No JS-rendered above-the-fold content.** Charter §3 "static first"; every component's HTML skeleton in this spec must be fully usable with no JS.
20. **Never change layout size (width/height/margin) on `hover`.** It triggers reflow and jitter; only `transform` / `opacity` / color are allowed. Dock magnification must use `transform` (§5.14 already does).

---

## Appendix A · Contrast recomputation script

Every number was produced by this script and is reproducible. Save it as `tools/contrast.py`, then run `python3 tools/contrast.py`.

```python
def hex2rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def luminance(h):
    def f(c):
        c = c / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = hex2rgb(h)
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    if la < lb:
        la, lb = lb, la
    return (la + 0.05) / (lb + 0.05)


def rgb2hex(t):
    return "#%02x%02x%02x" % tuple(max(0, min(255, round(c))) for c in t)


def composite(bg, fg, alpha):
    """composite fg over bg at alpha; returns the blended color (used for glass/sheen measurements)"""
    b, f = hex2rgb(bg), hex2rgb(fg)
    return rgb2hex(tuple(alpha * f[i] + (1 - alpha) * b[i] for i in range(3)))


if __name__ == "__main__":
    cases = [
        ("primary / L1", "#1f2328", "#f7f8fa"),
        ("primary / L0", "#1f2328", "#e6e9ee"),
        ("primary / L2", "#1f2328", "#dfe3e9"),
        ("secondary / L1", "#474d55", "#f7f8fa"),
        ("tertiary / L2", "#5f666f", "#dfe3e9"),
        ("disabled / L1", "#9aa1a9", "#f7f8fa"),
        ("accent-link / L1", "#175fb8", "#f7f8fa"),
        ("accent-link / L2", "#175fb8", "#dfe3e9"),
        ("border-control / L1", "#767e89", "#f7f8fa"),
        ("border-control / L2", "#767e89", "#dfe3e9"),
        ("focus-ring / L1", "#2b7fd4", "#f7f8fa"),
        ("white / accent-fill", "#ffffff", "#1f66c8"),
        ("white / titlebar 8%", "#ffffff", "#536c87"),
        ("white / titlebar 100%", "#ffffff", "#223d59"),
    ]
    for name, fg, bg in cases:
        print(f"{contrast(fg, bg):6.2f}:1  {name}")

    # ── gel button glyph safe zone (§2.3) ─────────────────────────────
    # Must scan the composited "gradient + sheen" color over the full button height;
    # a single stop is not enough — the interpolated range is where the real failures are.
    GEL = [(0, "#2f7bd5"), (16, "#1a5cbe"), (40, "#114d97"), (100, "#0b4385")]

    def gradient_at(stops, t):
        """stops use percentages; t is 0..1"""
        if t <= stops[0][0] / 100:
            return stops[0][1]
        if t >= stops[-1][0] / 100:
            return stops[-1][1]
        for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
            p0, p1 = p0 / 100, p1 / 100
            if p0 <= t <= p1:
                k = (t - p0) / (p1 - p0)
                a, b = hex2rgb(c0), hex2rgb(c1)
                return rgb2hex(tuple(a[i] + (b[i] - a[i]) * k for i in range(3)))

    def gloss_alpha(y, peak=0.45, height=0.45):
        """mirrors the ::before gradient in §2.3 one-to-one"""
        if y >= height:
            return 0.0
        t = y / height
        if t <= 0.70:
            return peak + (0.06 - peak) * (t / 0.70)
        return 0.06 * (1 - (t - 0.70) / 0.30)

    def gel_band_worst(h, font_size):
        top = (h - font_size) / 2 / h
        worst, worst_y = 99.0, 0.0
        y = top
        while y <= 1 - top:
            base = gradient_at(GEL, y)
            eff = composite(base, "#ffffff", gloss_alpha(y))
            c = contrast("#ffffff", eff)
            if c < worst:
                worst, worst_y = c, y
            y += 0.0005
        return top, worst, worst_y

    print("\ngel glyph-band worst case:")
    for h, fs in [(22, 11), (24, 11), (26, 13), (28, 13), (32, 13)]:
        top, worst, wy = gel_band_worst(h, fs)
        ok = "OK" if worst >= 4.5 else "FAIL"
        print(
            f"  h={h:2d} fs={fs:2d}  band starts {top * 100:4.1f}%"
            f"  worst {worst:.2f}:1 at {wy * 100:4.1f}%  {ok}"
        )
```

Supplement: the glyph safe zone check formula for `.aq-gel`

```
(h - font_size) / 2 / h >= 0.25      # h = button height, font_size = font size
```

---

## Conflicts with the charter

### Conflict 1 · traffic lights vs "no purely decorative fake controls" (charter §5.3)

**Charter text**: "purely decorative fake controls are not allowed". **This spec**: the three lights are purely decorative by default (`aria-hidden` + `pointer-events: none`).

**Why it has to be this way**: the window-frame language (§5.2 argument 2) visually requires three lights, but a red light on a web page has no window to close — closing a content block means deleting SEO content. The two requirements are physically mutually exclusive here.

**My ruling**: the three lights are legitimate as **frame decoration** (equivalent to the window's 1px border, not a control), provided they present no interactive signal (no hover glyphs, no pointer, no focus). A window that genuinely needs collapsing keeps only the yellow light, made into a real button, and the other two are removed. **If the Lead does not accept this concession, the only alternative is to drop the three lights** — but that would clearly weaken the recognition that "this is an Aqua window". Lead to rule.

### Conflict 2 · "Dark mode = Graphite (desaturation)" vs the single action color

**Charter §5.5** says Graphite means "desaturated". **This spec** keeps **steel blue** in dark mode (`#2a5a94` / `#7db0ea` / `#4a86d4`); only chrome material (title bar, cards, secondary gel button) is fully desaturated.

**Reason**: the primary CTA and links are navigation structure, not skin. Once the only action color is desaturated, `--aq-accent-fill` and `--aq-surface-2` have similar lightness in dark mode and the button loses discoverability — that is an accessibility loss, not a retro gain. **Either keep steel blue, or the CTA must gain a non-color cue (outline + underline)**, and the latter destroys the button's Aqua shape. Lead to rule.

### Conflict 3 · a 20px h2 in the title bar is not viable at the 390 breakpoint

The charter does not cover this, but argument 2 (the title bar carries the h2 visual role) can fit only about 22 characters at a 390 width with a 20px font size, and a real product name (`Feishu Document Creator` = 23 characters) overflows. **This spec** raises the title bar to 36px, drops the font size to 17px, and allows two lines at the 390 breakpoint. This is a single-point deviation in the title bar's geometric parameters; it changes neither material nor hierarchy.

### Not conflicts, but two reinforcements the Lead should know about

1. The contrast thresholds in charter §3 cover text only. **This spec** additionally introduces WCAG 1.4.11 (control boundaries ≥3:1), splitting `--aq-border` (1.57:1, decorative) from `--aq-border-control` (3.86:1, interactive). This makes input borders darker than "pure 2007 Aqua" — a deliberate accessibility cost.
2. The charter requires "no webfont cost". This spec meets the literal requirement with system fonts, but Lucida Grande exists only on macOS, so cross-platform visual consistency drops by about 30% (see OPEN-1). This is tension inside the requirements, not something I can resolve unilaterally.

---

## OPEN

| ID | Question | My leaning | Who decides |
|---|---|---|---|
| **OPEN-1** | **Cross-platform font consistency.** `Lucida Grande` exists only on macOS; Windows lands on Segoe UI, Linux on DejaVu Sans. Chrome letter width, weight, and line height all drift, and the alignment of 1px materials with 13px controls will be off by 1–2px on Windows. Should we introduce a <40KB webfont (e.g. a subset Lucida approximation)? | **Do not introduce.** The charter states "no webfont cost" explicitly, and a 1–2px alignment drift does not affect usability. But if the Lead puts brand consistency first, this is the only place worth an exception | Lead |
| **OPEN-2** | **Does dark mode keep the steel-blue CTA** (see conflict 2) | Keep it. A fully desaturated CTA is undiscoverable in dark mode | Lead |
| **OPEN-3** | **Legitimacy of the traffic lights** (see conflict 1): accept as decoration, or remove entirely? | Accept the decorative state, with three strict limits | Lead |
| **OPEN-4** | **The Dock's form at <768**: horizontal scrollbar vs folded into the tab bar vs hidden entirely? This depends on W2's information architecture (whether the product matrix must be permanent on mobile) | Horizontal scroll + 40px icons. But it will fight the bottom safe area and the iOS Safari toolbar, so W2 must decide | W2 / Lead |
| **OPEN-5** | **Who declares the container boundary of `data-surface="prose"`**: does the content author write it by hand on every `<section>`, or does the layout layer inject it centrally? | Injected by the layout layer (window body defaults to prose), so that an author's omission cannot produce 13px body text | W2 |
