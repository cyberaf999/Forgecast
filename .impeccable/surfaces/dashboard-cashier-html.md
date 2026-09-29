---
version: 1
slug: "dashboard-cashier-html"
primary_target: "dashboard_cashier.html"
related_targets: ["css/cashier.css","JS/cashier.js"]
---

# Surface brief: cashier dashboard

## Scope and mode

The cashier dashboard (`dashboard_cashier.html`, `css/cashier.css`, `JS/cashier.js`) gets a replacement look. The Point of Sale page is the first surface; Products, Returns, Transactions, the user menu, dialogs and receipts follow the same system. Manager is out of scope and keeps its current look. The Forgecast name and mark stay.

Visitor mode: Operate.

## Audience, task, constraints

- **Audience:** cashiers at a hardware counter on a laptop with a USB scanner, sometimes on a phone or tablet by touch.
- **Task:** build a long ticket quickly, see the price mode, take payment, hand over the change.
- **Priorities:** scan and keyboard speed, genuine touch use, room for e-wallet payment methods.
- **Constraints:**
  - Cash is the only payment method built today.
  - The Content-Security-Policy allows scripts, styles and fonts from `'self'` only, so fonts are self-hosted.
  - Assets must be bumped with `scripts/bump-asset-versions.ps1`.

## History

Round 1 rolled Karatula signage; the user re-rolled. Round 2 chose the Big-Key Register pick. Its rendered mockup was rejected as calculator-like and toy-like. The user then chose a modern, familiar POS and asked that no reference apps be named.

## Unresolved

- How e-wallet payments record a reference number.

## Direction contract

**THESIS.** A familiar, modern POS finished with care: a bright product grid, one clear order panel, and money states nobody can misread. This refuses novelty skins and the current dark, decoration-heavy dashboard.

**OWN-WORLD.**
- **Palette:** restrained. White surfaces on a cool light gray, near-black ink, one blue accent (a #2563eb fill with a darker blue for text). Green, red and amber appear only for state.
- **Type:** Barlow, self-hosted, carries all interface text, with tabular figures for money.
- **Shape:** 12–14px radii and 1px hairline borders; a soft two-layer shadow only on the order panel.
- **Disabled controls:** they change fill and say why in words; nothing is faded out by opacity.
- **Dark theme:** mirrors the system on near-black.

**STORY.** The cashier scans or taps a product, and the line appears in the order panel with its quantity stepper. Retail or Wholesale sits above the lines. They enter the amount tendered, read Change in large type, and press Complete sale (Enter). A blocked action says why in text beside it.

**FIRST VIEWPORT.** At 1440×900:
- **Left:** a 232px light sidebar with the Forgecast logo and four navigation items, then a 64px header.
- **Catalog column:** a 48px scan-and-search field with an F2 hint, a category select, then a four-column product grid showing name, code, price with unit, and stock.
- **Right:** a 400px order panel. From top to bottom:
  1. title and item count, with Clear
  2. Retail/Wholesale segmented control
  3. two-row sale lines
  4. totals with a 28px Total
  5. payment method (Cash)
  6. tendered input with Exact
  7. Change
  8. a 56px full-width Complete sale button carrying the total
- **Phone:** a sticky bottom bar showing items, total and Review sale.

**FORM.** The category standard, played straight, chosen by the user after rejecting the Big-Key Register mockup. No reference products are named. Seed key f5eea2de.

**FINISH.** Unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
