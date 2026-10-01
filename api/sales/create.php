<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../stock_history/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../settings/helpers.php';

require_method('POST');
$user = require_auth('cashier');

$data = request_data();
$items = $data['items'] ?? [];
$cashReceived = $data['cash_received'] ?? null;
$discountType = strtolower(trim((string) ($data['discount_type'] ?? 'none')));
$discountValue = $data['discount_value'] ?? 0;
$discountReason = trim((string) ($data['discount_reason'] ?? ''));
$customerId = (int) ($data['customer_id'] ?? 0);
$paymentMethod = strtolower(trim((string) ($data['payment_method'] ?? 'cash')));
$paymentReference = trim((string) ($data['payment_reference'] ?? ''));

if (!is_array($items) || count($items) === 0) {
    json_response([
        'success' => false,
        'message' => 'Cart is empty.',
    ], 422);
}

// Only cash is tendered and gives change. The other methods are paid to the
// peso, so the amount is the total itself and nothing is handed back.
if (!in_array($paymentMethod, payment_methods_enabled(), true)) {
    json_response(['success' => false, 'message' => 'That payment method is not accepted here.'], 422);
}
if (mb_strlen($paymentReference) > 60) {
    json_response(['success' => false, 'message' => 'Payment reference must not exceed 60 characters.'], 422);
}
if ($paymentMethod === 'cash' && (!is_numeric((string) $cashReceived) || (float) $cashReceived < 0)) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid cash amount.',
    ], 422);
}

$cashReceived = $paymentMethod === 'cash' ? (float) $cashReceived : 0.0;

if (!in_array($discountType, ['none', 'percentage', 'fixed'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid discount type.'], 422);
}

if (!is_numeric((string) $discountValue) || (float) $discountValue < 0) {
    json_response(['success' => false, 'message' => 'Please enter a valid discount value.'], 422);
}

$discountValue = round((float) $discountValue, 2);
if ($discountType === 'none' || $discountValue === 0.0) {
    $discountType = 'none';
    $discountValue = 0.0;
    $discountReason = '';
}

if (mb_strlen($discountReason) > 255) {
    json_response(['success' => false, 'message' => 'Discount reason must not exceed 255 characters.'], 422);
}

// A sale may name an existing, active customer; no customer means walk-in.
$customer = null;
if ($customerId > 0) {
    $customerStatement = db()->prepare('SELECT id, name FROM customers WHERE id = :id AND is_archived = 0 LIMIT 1');
    $customerStatement->execute(['id' => $customerId]);
    $customer = $customerStatement->fetch() ?: null;

    if ($customer === null) {
        json_response([
            'success' => false,
            'message' => 'That customer is no longer available. Choose another customer or sell as walk-in.',
        ], 422);
    }
}

$cart = [];

foreach ($items as $item) {
    $itemId = (int) ($item['product_id'] ?? 0);
    $quantity = $item['quantity'] ?? null;
    $saleMode = strtolower(trim((string) ($item['sale_mode'] ?? 'retail')));

    if ($itemId <= 0 || !is_numeric((string) $quantity) || (float) $quantity <= 0 || !in_array($saleMode, ['retail', 'wholesale'], true)) {
        json_response([
            'success' => false,
            'message' => 'Please check the cart quantities.',
        ], 422);
    }

    if (!isset($cart[$itemId])) {
        $cart[$itemId] = ['quantity' => 0.0, 'sale_mode' => $saleMode];
    } elseif ($cart[$itemId]['sale_mode'] !== $saleMode) {
        json_response(['success' => false, 'message' => 'Use only one sale unit per product.'], 422);
    }

    $cart[$itemId]['quantity'] += (float) $quantity;
}

// A named customer belongs to the wholesale ledger. A sale with no wholesale line
// is a walk-in, and crediting it to a customer would report it as their purchase.
if ($customer !== null) {
    $hasWholesaleLine = false;
    foreach ($cart as $cartLine) {
        if ($cartLine['sale_mode'] === 'wholesale') {
            $hasWholesaleLine = true;
            break;
        }
    }

    if (!$hasWholesaleLine) {
        json_response([
            'success' => false,
            'message' => sprintf(
                'A retail sale is a walk-in and takes no customer. Switch to Wholesale to sell to %s.',
                $customer['name']
            ),
        ], 422);
    }
}

try {
    db()->beginTransaction();

    $soldAt = new DateTimeImmutable('now', new DateTimeZone('Asia/Manila'));
    $soldAtSql = $soldAt->format('Y-m-d H:i:s');
    $saleItems = [];
    $totalAmount = 0.0;

    $itemStatement = db()->prepare(
        'SELECT id, product_code, name, purchase_unit, selling_unit, units_per_purchase, price, wholesale_price, stock, target_stock, cost_per_selling_unit
         FROM products
         WHERE id = :id
           AND is_active = 1
           AND is_archived = 0
           AND is_deleted = 0
         LIMIT 1
         FOR UPDATE'
    );

    foreach ($cart as $itemId => $cartItem) {
        $itemStatement->execute(['id' => $itemId]);
        $product = $itemStatement->fetch();

        if (!$product) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'One of the products was not found.',
            ], 404);
        }

        $quantity = (float) $cartItem['quantity'];
        $saleMode = $cartItem['sale_mode'];
        $conversionFactor = $saleMode === 'wholesale' ? (float) $product['units_per_purchase'] : 1.0;
        $displayUnit = $saleMode === 'wholesale' ? ($product['purchase_unit'] ?: 'unit') : ($product['selling_unit'] ?: 'unit');

        if ($saleMode === 'wholesale' && ((float) $product['wholesale_price'] <= 0 || $conversionFactor <= 0)) {
            db()->rollBack();
            json_response(['success' => false, 'message' => $product['name'] . ' is not configured for wholesale sales.'], 422);
        }

        if ($saleMode === 'wholesale' && floor($quantity) !== $quantity) {
            db()->rollBack();
            json_response(['success' => false, 'message' => 'Wholesale quantity must be a whole number.'], 422);
        }

        $stock = (float) $product['stock'];
        $stockQuantity = round($quantity * $conversionFactor, 2);

        if ($stockQuantity > $stock) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => "{$product['name']} has only " . number_format($stock, 2, '.', '') . " " . ($product['selling_unit'] ?: 'unit') . " available.",
            ], 422);
        }

        $sellingPrice = $saleMode === 'wholesale' ? (float) $product['wholesale_price'] : (float) $product['price'];
        $subtotal = $quantity * $sellingPrice;
        $totalAmount += $subtotal;

        $saleItems[] = [
            'product' => $product,
            'quantity' => $quantity,
            'sale_mode' => $saleMode,
            'conversion_factor' => $conversionFactor,
            'stock_quantity' => $stockQuantity,
            'display_unit' => $displayUnit,
            'selling_price' => $sellingPrice,
            'cost_per_unit' => (float) $product['cost_per_selling_unit'] * $conversionFactor,
            'subtotal' => $subtotal,
        ];
    }

    $subtotalAmount = round($totalAmount, 2);
    $settings = store_settings_row();
    $maxDiscountPercent = max(0.0, min(100.0, (float) ($settings['max_discount_percent'] ?? 20)));
    $discountAmount = 0.0;

    if ($discountType === 'percentage') {
        if ($discountValue > $maxDiscountPercent) {
            db()->rollBack();
            json_response(['success' => false, 'message' => 'Discount cannot exceed ' . number_format($maxDiscountPercent, 2, '.', '') . '%.'], 422);
        }
        $discountAmount = round($subtotalAmount * ($discountValue / 100), 2);
    } elseif ($discountType === 'fixed') {
        $maximumFixedDiscount = round($subtotalAmount * ($maxDiscountPercent / 100), 2);
        if ($discountValue > $maximumFixedDiscount) {
            db()->rollBack();
            json_response(['success' => false, 'message' => 'Fixed discount cannot exceed ' . number_format($maximumFixedDiscount, 2, '.', '') . '.'], 422);
        }
        $discountAmount = round($discountValue, 2);
    }

    $discountAmount = min($subtotalAmount, max(0.0, $discountAmount));
    $totalAmount = round($subtotalAmount - $discountAmount, 2);
    $allocatedDiscount = 0.0;
    $lastSaleItemIndex = count($saleItems) - 1;

    foreach ($saleItems as $index => &$saleItem) {
        $remainingDiscount = max(0.0, round($discountAmount - $allocatedDiscount, 2));
        $lineDiscount = $index === $lastSaleItemIndex
            ? $remainingDiscount
            : min($remainingDiscount, round($discountAmount * ((float) $saleItem['subtotal'] / $subtotalAmount), 2));
        $lineDiscount = min((float) $saleItem['subtotal'], max(0.0, $lineDiscount));
        $saleItem['discount_amount'] = $lineDiscount;
        $saleItem['net_subtotal'] = round((float) $saleItem['subtotal'] - $lineDiscount, 2);
        $allocatedDiscount += $lineDiscount;
    }
    unset($saleItem);

    if ($paymentMethod === 'cash' && $cashReceived < $totalAmount) {
        db()->rollBack();
        json_response([
            'success' => false,
            'message' => 'Cash received is not enough.',
        ], 422);
    }

    if ($paymentMethod !== 'cash') {
        $cashReceived = $totalAmount;
    }
    $changeAmount = $cashReceived - $totalAmount;

    $saleStatement = db()->prepare(
        'INSERT INTO sales (receipt_no, cashier_id, customer_id, subtotal_amount, discount_type, discount_value, discount_amount, discount_reason, total_amount, payment_method, payment_reference, cash_received, change_amount, sale_date)
         VALUES (:receipt_no, :cashier_id, :customer_id, :subtotal_amount, :discount_type, :discount_value, :discount_amount, :discount_reason, :total_amount, :payment_method, :payment_reference, :cash_received, :change_amount, :sale_date)'
    );
    $receiptNo = insert_with_unique_number(
        // FCR- for Forgecast receipt: the same prefix the importer writes, so a sale
        // rung up at the counter and one brought in from the books read alike. What
        // still separates them is import_batch_id, null on everything sold here.
        static fn (): string => 'FCR-' . date('Ymd-His') . '-' . random_int(100, 999),
        static function (string $candidate) use ($saleStatement, $user, $customer, $subtotalAmount, $discountType, $discountValue, $discountAmount, $discountReason, $totalAmount, $paymentMethod, $paymentReference, $cashReceived, $changeAmount, $soldAtSql): void {
            $saleStatement->execute([
                'receipt_no' => $candidate,
                'cashier_id' => (int) $user['id'],
                'customer_id' => $customer !== null ? (int) $customer['id'] : null,
                'subtotal_amount' => number_format($subtotalAmount, 2, '.', ''),
                'discount_type' => $discountType,
                'discount_value' => number_format($discountValue, 2, '.', ''),
                'discount_amount' => number_format($discountAmount, 2, '.', ''),
                'discount_reason' => $discountReason !== '' ? $discountReason : null,
                'total_amount' => number_format($totalAmount, 2, '.', ''),
                'payment_method' => $paymentMethod,
                'payment_reference' => $paymentReference !== '' ? $paymentReference : null,
                'cash_received' => number_format($cashReceived, 2, '.', ''),
                'change_amount' => number_format($changeAmount, 2, '.', ''),
                'sale_date' => $soldAtSql,
            ]);
        }
    );

    $saleId = (int) db()->lastInsertId();

    $saleItemStatement = db()->prepare(
        'INSERT INTO sale_items (
            sale_id,
            product_id,
            product_code,
            product_name,
            quantity,
            sale_mode,
            conversion_factor,
            stock_quantity,
            stock_unit,
            selling_unit,
            selling_price,
            subtotal,
            discount_amount,
            net_subtotal,
            cost_per_unit_snapshot
        ) VALUES (
            :sale_id,
            :product_id,
            :product_code,
            :product_name,
            :quantity,
            :sale_mode,
            :conversion_factor,
            :stock_quantity,
            :stock_unit,
            :selling_unit,
            :selling_price,
            :subtotal,
            :discount_amount,
            :net_subtotal,
            :cost_per_unit_snapshot
        )'
    );

    $stockStatement = db()->prepare(
        'UPDATE products
         SET stock = stock - :quantity
         WHERE id = :id'
    );

    foreach ($saleItems as &$saleItem) {
        $product = $saleItem['product'];

        $saleItemStatement->execute([
            'sale_id' => $saleId,
            'product_id' => (int) $product['id'],
            'product_code' => $product['product_code'],
            'product_name' => $product['name'],
            'quantity' => number_format($saleItem['quantity'], 2, '.', ''),
            'sale_mode' => $saleItem['sale_mode'],
            'conversion_factor' => number_format($saleItem['conversion_factor'], 2, '.', ''),
            'stock_quantity' => number_format($saleItem['stock_quantity'], 2, '.', ''),
            'stock_unit' => $product['selling_unit'],
            'selling_unit' => $saleItem['display_unit'],
            'selling_price' => number_format($saleItem['selling_price'], 2, '.', ''),
            'subtotal' => number_format($saleItem['subtotal'], 2, '.', ''),
            'discount_amount' => number_format($saleItem['discount_amount'], 2, '.', ''),
            'net_subtotal' => number_format($saleItem['net_subtotal'], 2, '.', ''),
            'cost_per_unit_snapshot' => number_format($saleItem['cost_per_unit'], 2, '.', ''),
        ]);

        $stockStatement->execute([
            'quantity' => number_format($saleItem['stock_quantity'], 2, '.', ''),
            'id' => (int) $product['id'],
        ]);

        $stockBefore = (float) $product['stock'];
        $stockAfter = $stockBefore - (float) $saleItem['stock_quantity'];
        $saleItem['stock_after'] = $stockAfter;
        log_stock_history([
            'product_id' => (int) $product['id'],
            'product_code' => $product['product_code'],
            'product_name' => $product['name'],
            'movement_type' => 'SALE',
            'reference_type' => 'SALE',
            'reference_id' => $saleId,
            'reference_no' => $receiptNo,
            'quantity_change' => -1 * (float) $saleItem['stock_quantity'],
            'stock_before' => $stockBefore,
            'stock_after' => $stockAfter,
            'unit' => $product['selling_unit'] ?: 'unit',
            'remarks' => $saleItem['sale_mode'] === 'wholesale' ? 'POS wholesale sale' : 'POS retail sale',
            'created_by' => (int) $user['id'],
        ]);
    }
    unset($saleItem);

    // A sale belongs in the activity log: asked what happened on a given day, the
    // log is where the manager looks, and a day's takings being absent from it
    // made the answer incomplete. It was left out on purpose once, to keep the
    // administrative and security events from being buried - the Activity Log's
    // category filter is what keeps that manageable now.
    log_activity(
        $user,
        'sales',
        'CREATE',
        'Completed sale',
        $receiptNo . ' — ₱' . number_format($totalAmount, 2, '.', ','),
        null,
        json_encode([
            'sale_id' => $saleId,
            'receipt_no' => $receiptNo,
            'item_count' => count($saleItems),
            'total_amount' => number_format($totalAmount, 2, '.', ''),
            'subtotal_amount' => number_format($subtotalAmount, 2, '.', ''),
            'discount_type' => $discountType,
            'discount_value' => number_format($discountValue, 2, '.', ''),
            'discount_amount' => number_format($discountAmount, 2, '.', ''),
            'discount_reason' => $discountReason,
            'payment_method' => $paymentMethod,
            'payment_reference' => $paymentReference,
        ], JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    $updatedStock = [];
    foreach ($saleItems as $saleItem) {
        $product = $saleItem['product'];
        $stockBefore = (float) $product['stock'];
        $stockAfter = (float) $saleItem['stock_after'];
        $updatedStock[(int) $product['id']] = number_format($stockAfter, 2, '.', '');
        notification_attempt(static function () use ($product, $stockBefore, $stockAfter, $saleId): void {
            notify_stock_transition($product, $stockBefore, $stockAfter, $saleId);
        });
    }

    json_response([
        'success' => true,
        'message' => 'Sale completed successfully.',
        'receipt_no' => $receiptNo,
        'sale_id' => $saleId,
        'cashier_name' => $user['full_name'] ?? $user['username'] ?? 'Cashier',
        'customer_id' => $customer !== null ? (int) $customer['id'] : null,
        'customer_name' => $customer !== null ? (string) $customer['name'] : '',
        'sold_at' => $soldAtSql,
        // Keyed by product id so the POS can patch its in-memory catalog
        // instead of re-fetching the full product list after every sale.
        'updated_stock' => $updatedStock,
        'items' => array_map(static function (array $saleItem): array {
            $product = $saleItem['product'];

            return [
                'product_id' => (int) $product['id'],
                'product_code' => $product['product_code'],
                'product_name' => $product['name'],
                'quantity' => number_format((float) $saleItem['quantity'], 2, '.', ''),
                'sale_mode' => $saleItem['sale_mode'],
                'conversion_factor' => number_format((float) $saleItem['conversion_factor'], 2, '.', ''),
                'stock_quantity' => number_format((float) $saleItem['stock_quantity'], 2, '.', ''),
                'stock_unit' => $product['selling_unit'],
                'selling_unit' => $saleItem['display_unit'],
                'selling_price' => number_format((float) $saleItem['selling_price'], 2, '.', ''),
                'subtotal' => number_format((float) $saleItem['subtotal'], 2, '.', ''),
                'discount_amount' => number_format((float) $saleItem['discount_amount'], 2, '.', ''),
                'net_subtotal' => number_format((float) $saleItem['net_subtotal'], 2, '.', ''),
                'stock_after' => number_format((float) $saleItem['stock_after'], 2, '.', ''),
            ];
        }, $saleItems),
        'subtotal_amount' => number_format($subtotalAmount, 2, '.', ''),
        'discount_type' => $discountType,
        'discount_value' => number_format($discountValue, 2, '.', ''),
        'discount_amount' => number_format($discountAmount, 2, '.', ''),
        'discount_reason' => $discountReason,
        'total_amount' => number_format($totalAmount, 2, '.', ''),
        'payment_method' => $paymentMethod,
        'payment_method_label' => payment_method_label($paymentMethod),
        'payment_reference' => $paymentReference !== '' ? $paymentReference : null,
        'cash_received' => number_format($cashReceived, 2, '.', ''),
        'change_amount' => number_format($changeAmount, 2, '.', ''),
    ]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    if (db()->inTransaction()) {
        db()->rollBack();
    }

    json_response([
        'success' => false,
        'message' => 'Failed to complete sale.',
    ], 500);
}

