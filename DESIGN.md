---
name: Forgecast Cashier
description: A familiar, modern point of sale for a hardware counter, finished with care.
colors:
  blue-accent: "#2563eb"
  blue-accent-hover: "#1d4ed8"
  blue-accent-text-dark: "#86adff"
  blue-accent-text-light: "#1d4ed8"
  blue-accent-soft-dark: "#1b2a45"
  blue-accent-soft-light: "#eaf1fe"
  on-accent: "#ffffff"
  canvas-dark: "#0f1115"
  canvas-light: "#f3f4f6"
  surface-dark: "#171a20"
  surface-light: "#ffffff"
  surface-soft-dark: "#1e222a"
  surface-soft-light: "#f7f8fa"
  surface-hover-dark: "#252a33"
  surface-hover-light: "#eef0f4"
  border-dark: "#2a2f38"
  border-light: "#e3e6eb"
  border-strong-dark: "#3a414c"
  border-strong-light: "#cdd2da"
  ink-dark: "#f3f4f6"
  ink-light: "#111827"
  muted-dark: "#9aa3b2"
  muted-light: "#5d6878"
  muted-strong-dark: "#d1d5db"
  muted-strong-light: "#374151"
  success-dark: "#4ade80"
  success-light: "#137a3a"
  success-soft-dark: "#16301f"
  success-soft-light: "#e7f6ec"
  warning-dark: "#fbbf24"
  warning-light: "#b54708"
  warning-soft-dark: "#3a2c14"
  warning-soft-light: "#fef3e6"
  danger-dark: "#f87171"
  danger-light: "#b42318"
  danger-strong-dark: "#dc2626"
  danger-soft-dark: "#3a1d1d"
  danger-soft-light: "#fdecea"
  segment-on-dark: "#2a303a"
  segment-on-light: "#ffffff"
  receipt-paper: "#ffffff"
  receipt-ink: "#111827"
  receipt-rule: "#9ca3af"
typography:
  display:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tabular-nums"
  headline:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.02em"
  money:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.1
    fontFeature: "tabular-nums"
  kbd:
    fontFamily: "Barlow, Segoe UI, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1
rounded:
  xs: "6px"
  sm: "8px"
  control: "9px"
  md: "10px"
  control-lg: "11px"
  lg: "12px"
  panel: "14px"
  dialog: "16px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  panel-inline: "18px"
  page: "20px"
  page-inline: "24px"
components:
  button-primary:
    backgroundColor: "{colors.blue-accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.control-lg}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.blue-accent-hover}"
    textColor: "{colors.on-accent}"
  button-primary-disabled:
    backgroundColor: "{colors.surface-soft-dark}"
    textColor: "{colors.muted-dark}"
  button-secondary:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.control-lg}"
    padding: "0 16px"
    height: "44px"
  button-complete-sale:
    backgroundColor: "{colors.blue-accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "56px"
    width: "100%"
  input-scan:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.lg}"
    padding: "0 52px 0 44px"
    height: "48px"
  input-tender:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.lg}"
    padding: "0 14px 0 34px"
    height: "50px"
  card-product:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.lg}"
    padding: "14px"
    height: "128px"
  panel-order:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.panel}"
    width: "400px"
  chip-payment-method:
    backgroundColor: "{colors.blue-accent-soft-dark}"
    textColor: "{colors.blue-accent-text-dark}"
    rounded: "{rounded.pill}"
    padding: "0 12px 0 10px"
    height: "30px"
  badge-stock:
    backgroundColor: "{colors.success-soft-dark}"
    textColor: "{colors.success-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  kbd-hint:
    backgroundColor: "{colors.surface-soft-dark}"
    textColor: "{colors.muted-dark}"
    typography: "{typography.kbd}"
    rounded: "{rounded.xs}"
    padding: "0 6px"
    height: "22px"
---

# Design System: Forgecast Cashier

## Overview

**Creative North Star: "The Counter That Never Waits"**

This is the category standard, played straight. A cashier at a hardware counter has a scanner in one hand and a customer waiting; the interface's job is to be boring, bright and unmistakable. Everything here serves reading speed: a light restrained palette on a cool gray canvas, one blue accent that means "this is the action", and money set in tabular figures so digits line up column to column down the whole order panel. Nothing is decorative. There are no novelty skins, no register or calculator metaphor (an earlier mockup in that direction was rejected as toy-like), and no imagery beyond the Forgecast mark in the sidebar.

Density is deliberate: the sale fits one screen on a 1440x900 laptop, with the catalog grid and the order lines each scrolling inside their own frame so the payment block never leaves view. Touch is not an afterthought — under a coarse pointer every control in the order panel grows to 44px and the keyboard hints disappear, because a finger has no F4 key.

Both themes are the same system. The dark theme is the shipped default (`body`); light is opt-in per user (`body.cashier-light-theme`) and mirrors every role name rather than re-deciding the design. The tokens carry the manager `--cashier-*` names on purpose so cashier dialogs that share manager markup resolve from a single place; manager declares its own values from the same names and is untouched by this file.

**Key Characteristics:**
- One blue accent; green, red and amber appear only as state
- Barlow throughout, self-hosted, tabular figures on every number
- 12–14px radii and 1px hairline borders; one soft two-layer shadow, on the order panel
- Disabled means a different fill plus a sentence saying why — never a fade
- Keyboard first (F2, F4, Enter) with visible key caps, touch second at 44px

## Colors

A restrained working palette: neutral surfaces carry the screen, one blue carries every action, and the three state colors are reserved for money and stock truths.

### Primary
- **Counter Blue** (`{colors.blue-accent}`): the single accent. It fills Complete sale, Apply discount, Find receipt and Process return; it tints the active nav item and active filter tab; it is the focus-ring hue and the caret color in every field. On dark it is too saturated to read as text, so text and icons use the lighter **Blue Ink** (`{colors.blue-accent-text-dark}`); on light, text uses the deeper hover blue.
- **Blue Wash** (`{colors.blue-accent-soft-dark}` / `{colors.blue-accent-soft-light}`): the quiet accent surface, behind the active sidebar item, the active transaction tab, the Cash method chip, the confirm-dialog icon tile, and the one-shot highlight a new order line fades out of.

### Secondary
- **Ledger Green** (`{colors.success-dark}` / `{colors.success-light}`): change owed to the customer, an applied discount, in-stock badges, the success toast. Green appears only when money or stock is in a good state.
- **Caution Amber** (`{colors.warning-dark}` / `{colors.warning-light}`): Wholesale. Wholesale re-prices every line, so its segmented-control button is amber-on-amber-wash rather than a plain selected tab — the mode is a state, not a tab. Also low-stock badges and the "kept out of stock" return note.
- **Stop Red** (`{colors.danger-dark}` / `{colors.danger-light}`): balance due, out of stock, an unavailable product's reason line, remove/clear hovers, error feedback. `{colors.danger-strong-dark}` is the heavier fill used for destructive buttons and the notification count badge.

### Neutral
- **Counter Gray / Night** (`{colors.canvas-light}` / `{colors.canvas-dark}`): the page canvas behind every surface.
- **Panel** (`{colors.surface-light}` / `{colors.surface-dark}`): sidebar, header, product cards, order panel, tables, dialogs, toast.
- **Panel Soft** (`{colors.surface-soft-light}` / `{colors.surface-soft-dark}`): recessed areas — table headers, the change readout, the discount editor, stepper buttons, hover rows, and the fill a disabled control changes to.
- **Hairline** (`{colors.border-light}` / `{colors.border-dark}`) and **Hairline Strong** (`{colors.border-strong-light}` / `{colors.border-strong-dark}`): all structure is a 1px line. The strong step is reserved for interactive edges — input borders, secondary buttons, the dashed total rule, the key-cap outline.
- **Ink** (`{colors.ink-light}` / `{colors.ink-dark}`), **Muted Strong** and **Muted**: three text weights only. Ink for names, values and totals; muted-strong for table cells and body copy inside dialogs; muted for labels, units, codes, timestamps and placeholders.

### Named Rules
**The One Blue Rule.** Exactly one accent hue is in play. If a surface needs a second "important" color, it is not important — make it a neutral with a heavier text weight instead.

**The State-Only Rule.** Green, amber and red never decorate. Each one is licensed to a specific truth: green for change and stock on hand, amber for wholesale pricing and low stock, red for balance due, out of stock and errors. A color with no state behind it is a bug.

**The Two-Theme Parity Rule.** Every color is consumed through a role token, never as a literal hex in a component rule. A new component must be readable in both themes on the day it ships, because both themes are the same system.

## Typography

**Display Font:** Barlow (self-hosted 400/500/600/700, `assets/fonts/barlow-latin-*.woff2`, OFL)
**Body Font:** Barlow — the same family carries the whole interface
**Numeric treatment:** Barlow with `font-variant-numeric: tabular-nums`

**Character:** Barlow is a low-contrast grotesque with slightly condensed proportions: long product names fit on two lines, and its 600/700 weights stay legible at 11px on a cheap counter monitor. The family has no peso glyph, so every stack falls back to Segoe UI for the ₱ sign alone — by design, and the reason the fallback is part of the token, not an accident.

### Hierarchy
- **Display** (700, 28px, line-height 1, tabular): the sale Total, and the phone bottom bar's total at 22px. Drops to 24px under 760px of viewport height.
- **Headline** (700, 24px/1.2): the page title in the header. 20px on phones.
- **Title** (700, 19–20px/1.2): "Current sale", dialog headings, transaction-detail headings, the 20px sidebar wordmark.
- **Money** (700, 20px/1.1, tabular): the price on a product card; sibling sizes are the 22px change readout, the 24px return total, the 18px tendered field and the 15px line subtotal.
- **Body** (400–500, 14–15px/1.45): everything else. 15px for inputs, product names and nav items; 14px for table cells, dialog copy and toasts.
- **Label** (600, 12–13px, 0.02em on table headers, sentence case): field labels, units, stock lines, the blocked-reason sentence, table column heads.
- **Key cap** (600, 11px/1): F2, F4 and Enter hints inside `.pos-kbd`.

### Named Rules
**The Tabular Money Rule.** Any figure a cashier compares or reads aloud — price, quantity, subtotal, total, change, receipt number, date — is set with `font-variant-numeric: tabular-nums`. Digits must not shuffle when a total updates.

**The Sentence Case Rule.** Interface text is sentence case. There is no uppercase tracking-out label style in this world, and no kicker or eyebrow above a heading: a heading stands alone.

## Layout

The shell is a two-column grid: a 232px sticky sidebar (brand plus four nav items) and the content column, led by a 64px sticky header. The Point of Sale page splits the content column again — a fluid catalog beside a fixed 400px order panel (360px below 1280px), 20px gutter.

The catalog is `repeat(auto-fill, minmax(168px, 1fr))` with a 12px gap, above it a 48px scan field and a category select on one row. Page-level surfaces (Products, Returns, Transactions) are 20px 24px padded stacks with a 14px gap: filters, toolbar, then one bordered card holding a status head and a table.

Spacing runs on a 2px-grained scale that in practice lands on 4 / 8 / 10 / 12 / 14 / 16 / 18 / 20 / 24. Panel interiors are 18px inline; page padding is 20px 24px; dialog bodies are 18px 20px.

Responsive behavior, in the order it happens:
- **≥901px:** the sale is locked to the viewport — the shell is 100vh, the catalog and the order lines scroll inside their frames, and the payment block stays anchored. Under 760px of height the whole order panel steps down one size (44px fields, 50px Complete sale, 24px Total).
- **≤1280px:** order panel 360px, page padding 16px 20px.
- **≤1100px:** the sidebar becomes a horizontal top bar so the catalog keeps its width; the page scrolls normally again.
- **≤900px:** one column. The order panel stacks under the catalog and a sticky bottom bar appears with item count, total and Review sale, which scrolls the order panel into view. `env(safe-area-inset-bottom)` is respected.
- **≤640px:** nav becomes a four-up icon grid, header 56px, catalog two columns, panel padding 14px.
- **`(pointer: coarse)`:** steppers, remove buttons, the clear button, sale-type buttons and the discount trigger all reach 44px; key-cap hints are hidden.

**The One Screen Rule.** On a laptop the sale never scrolls the page. Scrolling belongs to the catalog and the order lines; the total, tendered amount, change and Complete sale are always on screen.

## Elevation & Depth

Depth is tonal, not lifted. Structure comes from 1px hairlines and one tonal step between canvas, panel and panel-soft; almost every surface sits flat on the canvas. Exactly three things rise, and each rise means "this floats above the page": the order panel, overlay chrome (dropdowns, dialogs, toast), and the phone bottom bar.

### Shadow Vocabulary
- **Panel lift** (`--pos-panel-shadow`: `0 1px 2px rgba(16,24,40,0.05), 0 8px 24px rgba(16,24,40,0.07)` light / `0 1px 2px rgba(0,0,0,0.3), 0 10px 28px rgba(0,0,0,0.35)` dark): the two-layer soft shadow on the order panel only — a contact edge plus a wide ambient pool.
- **Raised** (`--cashier-shadow-raised`: `0 18px 48px rgba(16,24,40,0.16)` light / `0 18px 48px rgba(0,0,0,0.45)` dark): dialogs, dropdowns, the return suggestion list, the toast.
- **Card hover** (`0 2px 8px rgba(16,24,40,0.1)`): the only hover shadow, on a sellable product card, paired with a border-color step.
- **Bottom bar** (`0 -8px 24px rgba(16,24,40,0.1)`): upward shadow under the phone sticky bar.
- **Focus ring** (`--pos-focus`: `0 0 0 3px rgba(37,99,235,0.22)` light / `rgba(96,145,255,0.35)` dark): a ring, not a shadow, always paired with an accent border.

**The Flat-Until-It-Floats Rule.** A surface gets a shadow only if it genuinely overlaps content: the order panel, an overlay, or the phone bar. Cards, tables, toolbars and filter tabs are flat and separated by hairlines.

## Shapes

Soft rectangles at a consistent scale, never pills except where a shape reads as a token of status. Radii climb with the size of the thing: 6px key caps, 8–9px small buttons and stepper corners, 10–11px 44px controls and dropdown rows, 12px product cards, inputs and Complete sale, 14px the order panel, page cards and toast, 16px dialogs. `999px` is reserved for status: stock badges, the Cash method chip, notification counts, toggle tracks.

Borders are always 1px. A dashed 1px border is the world's "nothing here yet / nothing to add up" signal: the empty catalog state, the returns empty state, an unavailable product card, and the dashed rule above the Total. Icons are inline SVG from one sprite in the page, drawn as 1.8px round-capped strokes in `currentColor` at 16–20px.

## Components

### Buttons
- **Shape:** softly rounded (11px at page level, 12px in the order panel, 9px for compact 34–36px buttons).
- **Primary:** Counter Blue fill, white text, 1px border in the same blue, 600 14px, minimum 44px, 0–18px inline padding. Complete sale is the oversized variant: full width, 56px, 700 17px, carrying both the running total and an Enter key cap.
- **Secondary:** panel fill, strong hairline border, ink text; hover fills with panel-soft.
- **Hover / Focus:** 0.15s background and border-color ease; primary deepens to the hover blue; focus is the 3px accent ring with an accent border. Complete sale nudges 1px down on `:active`; a product card scales to 0.985.
- **Disabled:** fill changes to panel-soft with muted text and a strong hairline border, `cursor: not-allowed`, full opacity — and where the block is meaningful, a sentence appears beside it.

### Chips & Badges
- **Payment method chip:** pill, blue wash fill, accent-text, 1px accent border, 30px, with a banknote icon. It states the method rather than offering a choice while Cash is the only one built.
- **Stock badge:** pill with a 6px `currentColor` dot, success wash by default, amber wash when low, red wash when out.
- **Filter tab count:** a pill counter inside the tab; it takes the tab's tone (amber for Low stock, red for Out of stock) and flips to a solid accent fill when the tab is active.

### Cards / Containers
- **Product card:** 12px radius, panel fill, hairline border, 14px padding, minimum 128px, name clamped to two lines, then code, then a fixed two-line block of price (700 20px, with its unit in muted) over stock — the same two lines on every card so prices align across a row. Unavailable cards go dashed-bordered on panel-soft and print the reason in red ("Out of stock", "Wholesale price not set"); they are not faded.
- **Page card:** 14px radius, hairline border, a muted 13px status head, and a table with no inner rules beyond row hairlines.
- **Order panel:** 14px radius, panel fill, panel-lift shadow, a four-row grid (header / sale type / scrolling lines / checkout) that keeps the checkout anchored.

### Inputs / Fields
- **Style:** panel/field fill, 1px strong hairline, 12px radius at 48–50px (scan, tendered), 11px at 44px (page search, dialog fields), 9px at 36–40px (discount, return quantity).
- **Focus:** accent border plus the 3px accent ring; no outline.
- **Prefix/affix:** the scan field carries a 20px scan icon at 14px from the left and an F2 key cap at the right; the tendered field carries a ₱ prefix (Segoe UI, 16px) and an F4 cap on its label row.
- **Invalid:** `aria-invalid="true"` turns the border red; the change block below flips to the danger wash and relabels itself "Balance due".
- **Disabled / readonly:** panel-soft fill, muted text, plain hairline border, `cursor: not-allowed`, full opacity.
- **Selects:** native chevrons are suppressed; a drawn chevron is painted as a data-URI background, restated per theme in the muted color.

### Navigation
- Sidebar items are 44px rows, 10px radius, 600 15px muted-strong with a 20px stroke icon. Hover fills panel-soft; the active item is blue wash with accent text and `aria-current="page"`. Below 1100px the same items become a scrolling top bar, and below 640px a four-up icon-over-label grid at 52px.
- Header: 64px, hairline underside, page title on the left; date, a 40px notification icon button and the user pill on the right.

### Signature Component: the order panel
Top to bottom: title with a live item count and a Clear button; the Retail/Wholesale segmented control sitting above the lines it prices; the scrolling lines, each two rows (name and subtotal, then stepper, unit price and remove); the totals block closed by a dashed rule and a 28px Total; the Cash chip; the 50px tendered field with an Exact button; the change readout (green when change is owed, muted when idle, red wash when short); then the 56px Complete sale button and, under it, the blocked reason.

**The Say Why Rule.** When Complete sale is disabled, the sentence under it is the button's own reason, in words: "Add a product to begin the sale.", "Enter an amount tendered that covers the total.", "Apply or cancel the discount before completing the sale." The reason element is hidden when nothing is blocked. Any new blocking control adopts this pattern instead of a tooltip.

### Keyboard hints
`.pos-kbd` is a 22px key cap: 6px radius, panel-soft fill, a strong hairline with a 2px bottom border to read as a key, 600 11px muted. Inside Complete sale it inverts to translucent white on blue. Caps mark F2 (scan field), F4 (amount tendered) and Enter (completes the sale from the tendered field), and they vanish under a coarse pointer.

### Receipt paper
The receipt preview is its own material and deliberately not themed: white paper, near-black ink, 12px, fixed to the store's configured 58mm or 80mm width via `data-paper-size`, with dashed gray rules between brand, meta, items and totals. Printing hides the whole app and emits only the receipt at that paper width.

## Do's and Don'ts

### Do:
- **Do** consume color through the `--cashier-*` role tokens declared on `body` and `body.cashier-light-theme`, so a component ships in both themes at once.
- **Do** set `font-variant-numeric: tabular-nums` on every figure a cashier reads or compares.
- **Do** state a blocked action in words beside the control (The Say Why Rule), and change the control's fill to panel-soft rather than reducing its opacity.
- **Do** keep the sale on one screen above 900px: scroll the catalog and the order lines, never the payment block.
- **Do** give every order-panel control a 44px target under `(pointer: coarse)` and hide the key caps there.
- **Do** self-host type and inline every icon from the page's SVG sprite — the page's Content-Security-Policy is `'self'` only for scripts, styles and fonts, so there is no inline `style` or `script` attribute anywhere in `dashboard_cashier.html` and no remote font or icon service.
- **Do** bump asset URLs with `scripts/bump-asset-versions.ps1` and verify with `scripts/check.ps1` (which asserts every id the JS looks up exists in the markup) after touching CSS, JS or markup.
- **Do** let the peso sign fall back to Segoe UI inside the Barlow stack; Barlow has no ₱ glyph.

### Don't:
- **Don't** fade a control with `opacity` to say it is unavailable — change the fill and say why.
- **Don't** introduce a second accent hue, or spend green, amber or red on anything that is not a money or stock state.
- **Don't** put a shadow on a surface that does not overlap content; cards, toolbars and tables are flat with hairlines.
- **Don't** add an uppercase kicker or eyebrow above a heading; headings stand alone in sentence case.
- **Don't** reach past the role tokens for a literal hex in a component rule (the receipt paper is the one exception, because it is paper, not screen).
- **Don't** restyle the manager page. `css/manager.css` declares its own values for the same `--cashier-*` names; changing a value here must never be justified by an manager screen.
- **Don't** hide a reason in a `title` tooltip when a cashier needs it mid-sale; the tooltip is a fallback, the visible sentence is the design.
