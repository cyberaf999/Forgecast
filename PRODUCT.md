# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Cashiers at hardware and construction-supply stores in the Philippines.** They ring up walk-in customers and bulk purchases (contractors buying cement by the bag, nails by the kilo, sand by the cubic). Most work at a counter laptop or desktop with a USB barcode scanner, keyboard and mouse. Some staff use a phone or tablet, by touch, at the counter or on the floor.
- **Store managers (owners, managers).** They run products, stock receiving, purchase orders, expenses, reports, accounts and settings in the manager dashboard.

## Product Purpose

Forgecast is inventory and point-of-sale software meant to be deployed to many hardware stores, each running its own installation. It records sales, returns and stock movements, so a store knows what it sold, what it holds and what it must reorder.

At the counter, success means:
- a sale, often many lines with bulk or fractional quantities, is rung up quickly and correctly: right price mode, right quantity, right change;
- stock stays accurate after sales and returns.

## Positioning

Forgecast is built around how hardware stores actually sell:
- selling units and purchase units with conversion (sold per kilo, bought per box);
- a retail and a wholesale price on every product;
- decimal quantities for cut or weighed goods, and selling capped at available stock;
- returns with a restock decision on each line;
- procurement from purchase order to partial or full stock receiving.

It runs locally on the store's own computer, so selling does not depend on the internet.

## Operating Context

- **Local server.** Runs on XAMPP (PHP 8.2, MariaDB/MySQL) on the store's machine. Internet may be slow or absent; the POS must not rely on remote services to complete a sale.
- **Counter input.** USB barcode scanners type the product code followed by Enter into the product search. Cashiers also search by name or code. Long bulk tickets are common.
- **Per-store settings.** Each store sets its own store name, address, logo and receipt text (`store_settings`, logos under `uploads/store`). Cashier receipts read those settings and print from the browser.
- **Two roles.** Manager works in `dashboard_manager.html`. Cashier works in `dashboard_cashier.html`: POS, Products (view), Returns, Transactions, plus profile, password and notifications.
- **Themes.** Both dashboards offer dark and light themes, chosen per user in the browser.

## Capabilities and Constraints

### Built today (cashier)

- Product search and scan, category filter, retail/wholesale sale mode.
- Cart with quantity steps, capped at available stock.
- Discount: percentage or fixed amount, with an optional reason.
- Cash tendering with an exact-amount shortcut and live change or balance due.
- Receipt view and print.
- Returns by receipt number, with reason, return quantity and a per-line restock choice.
- Transaction history with receipt and return details.

### Payment

- Cash is the only method today.
- E-wallet payments (GCash, Maya) are needed but not built.
- **Open decision:** how an e-wallet payment is recorded, such as a reference number or a split with cash.

### Technical constraints

- **Stack.** Vanilla HTML, CSS and JavaScript with no build step.
- **Asset versions.** Assets carry `?v=` content hashes. Run `scripts/bump-asset-versions.ps1`, then verify with `scripts/check.ps1`.
- **Scripts.** The app's pages send a Content-Security-Policy of `script-src 'self'`, so scripts must come from the app itself.
- **Stylesheets.** Manager and cashier use separate stylesheets (`css/manager.css`; `css/cashier.css` with `css/design-system.css`). They share the same state terms and interaction patterns.
- **Accounts.** New accounts get temporary passwords, managers can enable MFA, and sessions time out.

### Not confirmed

- Several cashiers selling at the same time in one store.
- Thermal receipt printers.

Treat both as undecided rather than required.

## Brand Commitments

- **Forgecast is the software's name.** Its mark is `assets/images/forgecast-mark-transparent.png`, with app icons in `assets/icons/`. The name and mark stay fixed in any redesign; a visual direction changes the look, never the product's name.
- **Each store brings its own name and logo, and those appear on its receipts.** The default store name is "FORGECAST Hardware".
- **Interface copy is in English.**
- **Cashier look: a modern, familiar POS, finished to a high standard.** Use general POS conventions: a bright product grid, one clear order panel, large total and change. Name no reference products and copy nothing from any. Novelty skins are out; a calculator/register mockup was rejected as toy-like (2026-09-15).

## Evidence on Hand

- The repository holds no real store data, customer names, testimonials or sales figures.
- Design and QA use synthetic data: a running-app fixture with a mocked API outside the repo, with products such as "Portland Cement 40kg", plus test products in the local database.
- Do not fabricate stores, customers, sales numbers or claims.

## Product Principles

1. **The counter never waits.** Scan, quantity, tender and receipt must be fastest by scanner and keyboard, and must still work by touch on a phone or tablet.
2. **Money and stock are unmistakable.** Price mode, units, totals, change and restock decisions are stated plainly before they are committed.
3. **Works where the store is.** Local-first, with no dependence on the internet or third-party services to sell, on modest machines and small screens alike.
4. **The store owns the receipt.** Each store's name and logo lead on what the customer takes home; Forgecast stays in the background.
5. **Manager and cashier are one product.** The same terms, states and patterns carry across both dashboards.

## Accessibility & Inclusion

- The whole sale and return path must work by keyboard and scanner alone, and by touch on phones and tablets.
- No formal WCAG conformance level has been set (open).
