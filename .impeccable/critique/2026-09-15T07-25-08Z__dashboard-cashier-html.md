---
target: dashboard_cashier.html
total_score: 22
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 4
target_identity: "file:C:\\xampp\\htdocs\\Forgecast\\dashboard_cashier.html"
target_fingerprint: "sha256:1c8ffd274dcfe162618dcb31efbc0735857d04c731dcc790d4d12c06260b928f"
target_path: "C:\\xampp\\htdocs\\Forgecast\\dashboard_cashier.html"
timestamp: 2026-09-15T07-25-08Z
slug: dashboard-cashier-html
---
Method: dual-agent (A: design-review sub-agent · B: detector sub-agent)

Target: dashboard_cashier.html (cashier POS), inspected through the running-app fixture (real HTML/CSS/JS, mocked API): 34 screenshots at 1440/1920 and 520, dark and light. Key findings verified in code.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Cart, totals, Change update live; disabled Complete Sale in dark still looks active, the reason is a hover tooltip only, and Retail/Wholesale mode is not shown on the cart |
| 2 | Match System / Real World | 2 | Wholesale card prices per Box but shows stock in Roll with no conversion; Products table prices have no units; receipt has no scannable code |
| 3 | User Control and Freedom | 2 | No undo for removing a line or clearing the cart; no void for a mistaken sale; switching sale type clears the cart |
| 4 | Consistency and Standards | 2 | POS search has no icon (Returns/Transactions do); destructive "Clear Cart" uses a check icon; "Transaction Details" appears twice in its modal |
| 5 | Error Prevention | 2 | Sale mode carries over to the next customer; restock pre-checked including Damaged Item; destructive confirms focus the confirm button |
| 6 | Recognition Rather Than Recall | 3 | Cards show price, unit, stock; Return Qty has no max hint (Sold minus Returned is mental math) |
| 7 | Flexibility and Efficiency | 2 | Scan + Enter works; no shortcuts, Enter in Amount Tendered does nothing, every product card is a tab stop |
| 8 | Aesthetic and Minimalist Design | 3 | Calm, but a 36px decorative icon on every card while the unit is 9px and the price 11px |
| 9 | Error Recovery | 2 | Scan errors appear at the bottom of the cart, far from the search; empty search has no Clear |
| 10 | Help and Documentation | 1 | No shortcut legend or scan guidance; "Restock?" explained only in a title tooltip |
| **Total** | | **22/40** | **Acceptable** |

## Design Specificity Verdict

LLM assessment: category-interchangeable. Remove the data strings and it is an manager SaaS template (slate-navy surfaces, sky-500 accent #0ea5e9, Inter, uppercase eyebrow labels, KPI tiles with icon badges, pill tabs, blurred-backdrop dialogs). The POS is an online-shop browse grid of equal cards with the same decorative icon, not a counter lane for hardware sales (quantity-first entry for bulk and fractions, quick cash tendering, scannable receipts for returns). The unit is the most important fact on a hardware price and the smallest text (9px). Domain knowledge lives in the logic, not the design.

Deterministic scan: CLI 38 findings on dashboard_cashier.html (29 + 9 advisory; static engine, no selectors): 11 cramped-padding, 9 gpt-thin-border-wide-shadow (advisory), 5 low-contrast, 5 undersized-ui-text, 1 each layout-transition, icon-tile-stack, clipped-overflow-container, overused-font (Inter), nested-cards, side-tab, marquee, dark-glow. In-page detector on 5 scenarios: 244 findings, 161 on hidden elements. Agrees with the review: white on #0ea5e9 at 2.8:1 (Apply discount, active sale-type segment, avatar), notification badge 3.8:1; 9px unit and 10px labels; icon tile in the Returns empty state; Inter at ~98% of text. Caught beyond the review: return success text #18864b on #e3f0e9 at 3.9:1; light-theme table headers #66768c on #f6f9fc at 4.4:1. False positives: cramped-padding x11 (body-class overrides missed; 9-16px inset measured), clipped-overflow x5 (nothing cut), dark-glow on Complete Sale (surface-coloured fade), side-tab (unread marker in a closed dropdown), marquee (loading shimmer with reduced-motion), 30 of 40 ai-color-palette on hidden or svg nodes; nested-cards unverifiable.

Visual overlays: none user-visible; the detector ran in headless Chrome.

## Overall Impression

Counter core logic is solid (scanner Enter, cash math, stock caps). The design is a generic dashboard, and the facts that matter at a hardware counter (unit, mode, change) are the smallest or hidden. Biggest opportunity: harden the counter flow (sale mode, scanner/keyboard, returns), where errors cost money or stock.

## What's Working

1. Scanner-native search (JS/cashier.js:2374-2398, 1439): Enter adds the exact barcode/code match and re-selects the text; Esc clears. Back-to-back scans need no mouse.
2. Honest cash math (JS/cashier.js:786-821): live Balance Due/Change, one-tap Exact amount, Complete Sale locked until cash covers the total with the total in its label.
3. Stock-aware guards with specific copy: quantity capped at stock, unavailable cards explain why, return confirm summarises; dialogs trap and restore focus.

## Priority Issues

1. [P1] Sale mode carries over to the next customer. completeSale resets cart, cash and discount but not saleMode (JS/cashier.js:2344-2346); cart and button look identical in both modes. Fix: reset to Retail after every sale; mode chip in the cart header and "Complete Wholesale Sale" label; reprice instead of clearing on a mid-sale switch. Command: /impeccable harden
2. [P1] Scanner/keyboard flow breaks after the first cart edit. Stepper/trash rebuild the cart via innerHTML (JS/cashier.js:1209) and focus is lost, so the next scan vanishes; scan errors show in the cart footer; Enter in Amount Tendered does nothing; destructive confirms focus Clear Cart. Fix: return focus to search after cart changes; aria-live error under search; Enter completes when valid; F2/F4/F9 with a legend; default focus to Cancel. Command: /impeccable harden
3. [P1] Returns restock damaged goods by default. Every line's restock checkbox is checked regardless of reason (JS/cashier.js:1037); the record shows "Returned to stock" in green. Fix: unchecked by default, auto-uncheck for Damaged Item/Defective, warning style for damaged + restock. Command: /impeccable harden
4. [P1] On phones the layout hides the task. At 520px the cart is below a 520px product scroll area with no badge; steppers and trash are 30x30px; return controls sit off-screen right; Transaction Details shows no amounts for Subtotal/Total/Cash Received/Change (verified in screenshot). Fix: sticky bottom bar opening a cart sheet; 44px targets; stacked return lines; fix the totals column. Command: /impeccable adapt
5. [P2] Payment states hard to read in the default dark theme (JS/cashier.js:294). White on #0ea5e9 is 2.8:1 on Complete Sale, active Retail/Wholesale, Apply discount; disabled Complete Sale is opacity only with no on-screen reason. Fix: dark text on the fill (~6.6:1) or deeper fill; neutral disabled state with the reason in #saleFeedback; post-sale modal leading with "Change due" and a New sale button. Command: /impeccable clarify, /impeccable polish

## Persona Red Flags

Alex (power user): Tab from search to cart passes category, Retail, Wholesale, Show unavailable and every product card; scans after +/-/trash are lost; Enter in #cashReceivedInput does nothing; no shortcuts; Clear Cart confirms even for one item with focus on the destructive button; returns need a typed 24-character receipt number.

Sam (screen reader, keyboard): adding to cart is silent (#cartItemCount/#cartTotal not live); disabled Complete Sale points aria-describedby at an empty paragraph; return row qty/reason have no accessible names and the checkbox reads "Yes"; primary buttons 2.8:1 in dark.

Casey (phone, one hand): no visible response to tapping a product; inner product scroll traps thumb scrolling; 30px steppers; receipt close is a top-right X; name pill straddles the header border; reload empties the cart.

## Minor Observations

- "Transaction Details" and "Return Details" titles repeat inside their modals.
- Confirm button always uses a check icon, including Clear Cart and Switch and Clear.
- Unit plurals inconsistent ("120 Bag", "340 Kilo" vs "6 Gallons").
- A product load failure is stated three times (status line, grid, cart feedback).
- Hollow Block shows "Retail price not set" on POS but "₱ 0.00 · In Stock" in Products.
- Returns empty state is ~700px and repeats the header instruction.
- Stock badges and date labels at 10px.
- Profile email field labelled "Gmail".

## Questions to Consider

- Tickets here are "40 bags cement, 2.5 kilos nails, 1 cubic sand": why is the main input a browse grid rather than a quantity-first lane with unit presets?
- Is Retail vs Wholesale a property of the customer, the line, or the till?
- If the cashier says "₱715 change" at the end of every sale, why is the store name the biggest text on that screen?
- Should dark stay the default under store lighting when its primary buttons fail contrast?
