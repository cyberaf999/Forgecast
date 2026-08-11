<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../stock_history/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';

require_method('POST');
$user = require_auth('cashier');

$data = request_data();
$items = $data['items'] ?? [];
$cashReceived = $data['cash_received'] ?? null;

if (!is_array($items) || count($items) === 0) {
    json_response([
        'success' => false,
        'message' => 'Cart is empty.',
    ], 422);
}

if (!is_numeric((string) $cashReceived) || (float) $cashReceived < 0) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid cash amount.',
    ], 422);
}

$cashReceived = (float) $cashReceived;
$cart = [];

foreach ($items as $item) {
    $itemId = (int) ($item['item_id'] ?? 0);
    $quantity = $item['quantity'] ?? null;

    if ($itemId <= 0 || !is_numeric((string) $quantity) || (float) $quantity <= 0) {
        json_response([
            'success' => false,
            'message' => 'Please check the cart quantities.',
        ], 422);
    }

    if (!isset($cart[$itemId])) {
        $cart[$itemId] = 0.0;
    }

    $cart[$itemId] += (float) $quantity;
}

try {
    db()->beginTransaction();

    $receiptNo = 'RCPT-' . date('Ymd-His') . '-' . random_int(100, 999);
    $soldAt = new DateTimeImmutable('now', new DateTimeZone('Asia/Manila'));
    $soldAtSql = $soldAt->format('Y-m-d H:i:s');
    $saleItems = [];
    $totalAmount = 0.0;

    $itemStatement = db()->prepare(
        'SELECT id, product_code, name, selling_unit, price, stock, target_stock, cost_per_selling_unit
         FROM products
         WHERE id = :id
           AND is_archived = 0
           AND is_deleted = 0
         LIMIT 1
         FOR UPDATE'
    );

    foreach ($cart as $itemId => $quantity) {
        $itemStatement->execute(['id' => $itemId]);
        $product = $itemStatement->fetch();

        if (!$product) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'One of the products was not found.',
            ], 404);
        }

        $stock = (float) $product['stock'];

        if ($quantity > $stock) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => "{$product['name']} has only " . number_format($stock, 2, '.', '') . " " . ($product['selling_unit'] ?: 'unit') . " available.",
            ], 422);
        }

        $sellingPrice = (float) $product['price'];
        $subtotal = $quantity * $sellingPrice;
        $totalAmount += $subtotal;

        $saleItems[] = [
            'product' => $product,
            'quantity' => $quantity,
            'selling_price' => $sellingPrice,
            'subtotal' => $subtotal,
        ];
    }

    if ($cashReceived < $totalAmount) {
        db()->rollBack();
        json_response([
            'success' => false,
            'message' => 'Cash received is not enough.',
        ], 422);
    }

    $changeAmount = $cashReceived - $totalAmount;

    $saleStatement = db()->prepare(
        'INSERT INTO sales (receipt_no, cashier_id, total_amount, cash_received, change_amount, sale_date)
         VALUES (:receipt_no, :cashier_id, :total_amount, :cash_received, :change_amount, :sale_date)'
    );
    $saleStatement->execute([
        'receipt_no' => $receiptNo,
        'cashier_id' => (int) $user['id'],
        'total_amount' => number_format($totalAmount, 2, '.', ''),
        'cash_received' => number_format($cashReceived, 2, '.', ''),
        'change_amount' => number_format($changeAmount, 2, '.', ''),
        'sale_date' => $soldAtSql,
    ]);

    $saleId = (int) db()->lastInsertId();

    $saleItemStatement = db()->prepare(
        'INSERT INTO sale_items (
            sale_id,
            product_id,
            product_code,
            product_name,
            quantity,
            selling_unit,
            selling_price,
            subtotal,
            cost_per_unit_snapshot
        ) VALUES (
            :sale_id,
            :product_id,
            :product_code,
            :product_name,
            :quantity,
            :selling_unit,
            :selling_price,
            :subtotal,
            :cost_per_unit_snapshot
        )'
    );

    $stockStatement = db()->prepare(
        'UPDATE products
         SET stock = stock - :quantity
         WHERE id = :id'
    );

    foreach ($saleItems as $saleItem) {
        $product = $saleItem['product'];

        $saleItemStatement->execute([
            'sale_id' => $saleId,
            'product_id' => (int) $product['id'],
            'product_code' => $product['product_code'],
            'product_name' => $product['name'],
            'quantity' => number_format($saleItem['quantity'], 2, '.', ''),
            'selling_unit' => $product['selling_unit'],
            'selling_price' => number_format($saleItem['selling_price'], 2, '.', ''),
            'subtotal' => number_format($saleItem['subtotal'], 2, '.', ''),
            'cost_per_unit_snapshot' => number_format((float) $product['cost_per_selling_unit'], 2, '.', ''),
        ]);

        $stockStatement->execute([
            'quantity' => number_format($saleItem['quantity'], 2, '.', ''),
            'id' => (int) $product['id'],
        ]);

        $stockBefore = (float) $product['stock'];
        $stockAfter = $stockBefore - (float) $saleItem['quantity'];
        log_stock_history([
            'product_id' => (int) $product['id'],
            'product_code' => $product['product_code'],
            'product_name' => $product['name'],
            'movement_type' => 'SALE',
            'reference_type' => 'SALE',
            'reference_id' => $saleId,
            'reference_no' => $receiptNo,
            'quantity_change' => -1 * (float) $saleItem['quantity'],
            'stock_before' => $stockBefore,
            'stock_after' => $stockAfter,
            'unit' => $product['selling_unit'] ?: 'unit',
            'remarks' => 'POS sale',
            'created_by' => (int) $user['id'],
        ]);
    }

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
        ], JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    foreach ($saleItems as $saleItem) {
        $product = $saleItem['product'];
        $stockBefore = (float) $product['stock'];
        $stockAfter = $stockBefore - (float) $saleItem['quantity'];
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
        'sold_at' => $soldAtSql,
        'items' => array_map(static function (array $saleItem): array {
            $product = $saleItem['product'];

            return [
                'product_code' => $product['product_code'],
                'product_name' => $product['name'],
                'quantity' => number_format((float) $saleItem['quantity'], 2, '.', ''),
                'selling_unit' => $product['selling_unit'],
                'selling_price' => number_format((float) $saleItem['selling_price'], 2, '.', ''),
                'subtotal' => number_format((float) $saleItem['subtotal'], 2, '.', ''),
            ];
        }, $saleItems),
        'total_amount' => number_format($totalAmount, 2, '.', ''),
        'cash_received' => number_format($cashReceived, 2, '.', ''),
        'change_amount' => number_format($changeAmount, 2, '.', ''),
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    if (db()->inTransaction()) {
        db()->rollBack();
    }

    json_response([
        'success' => false,
        'message' => 'Failed to complete sale.',
    ], 500);
}

