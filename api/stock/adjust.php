<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../settings/helpers.php';
require_once __DIR__ . '/../stock_history/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();

$productId = (int) ($data['product_id'] ?? 0);
$adjustmentType = strtolower(trim((string) ($data['adjustment_type'] ?? '')));
$quantityValue = trim((string) ($data['quantity'] ?? ''));
$reason = trim((string) ($data['reason'] ?? ''));

if ($productId <= 0) {
    json_response(['success' => false, 'message' => 'Please select a valid product.'], 422);
}

if (!in_array($adjustmentType, ['in', 'out'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid adjustment type.'], 422);
}

if (!preg_match('/^\d+(?:\.\d{1,2})?$/', $quantityValue)) {
    json_response(['success' => false, 'message' => 'Quantity must be a positive number with up to two decimal places.'], 422);
}

$quantity = round((float) $quantityValue, 2);
if ($quantity <= 0 || $quantity > 9999999999.99) {
    json_response(['success' => false, 'message' => 'Quantity must be greater than zero and within the supported stock limit.'], 422);
}

if ($reason === '' || mb_strlen($reason) > 255) {
    json_response(['success' => false, 'message' => 'Reason is required and must not exceed 255 characters.'], 422);
}

try {
    db()->beginTransaction();

    $productStatement = db()->prepare(
        'SELECT id, product_code, name, selling_unit, stock, target_stock
         FROM products
         WHERE id = :id
           AND is_archived = 0
           AND is_deleted = 0
         LIMIT 1
         FOR UPDATE'
    );
    $productStatement->execute(['id' => $productId]);
    $product = $productStatement->fetch();

    if (!$product) {
        db()->rollBack();
        json_response(['success' => false, 'message' => 'Product not found or no longer available.'], 404);
    }

    $stockBefore = round((float) $product['stock'], 2);
    $targetStock = round((float) ($product['target_stock'] ?? 0), 2);
    $signedQuantity = $adjustmentType === 'in' ? $quantity : -$quantity;

    if ($adjustmentType === 'out' && $quantity > $stockBefore) {
        db()->rollBack();
        json_response([
            'success' => false,
            'message' => 'Stock cannot be reduced below zero. Enter a quantity that does not exceed the current stock.',
        ], 422);
    }

    $stockAfter = round($stockBefore + $signedQuantity, 2);
    if ($stockAfter > 9999999999.99) {
        db()->rollBack();
        json_response(['success' => false, 'message' => 'The resulting stock exceeds the supported stock limit.'], 422);
    }
    if ($adjustmentType === 'in') {
        $blockOverstock = (bool) store_settings_row()['block_overstock'];
        if ($blockOverstock && $targetStock > 0 && $stockAfter > $targetStock) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'Cannot add stock because this adjustment will exceed the target stock.',
            ], 422);
        }
    }

    $updateStatement = db()->prepare('UPDATE products SET stock = :stock WHERE id = :id');
    $updateStatement->execute([
        'stock' => number_format($stockAfter, 2, '.', ''),
        'id' => $productId,
    ]);

    log_stock_history([
        'product_id' => $productId,
        'product_code' => (string) $product['product_code'],
        'product_name' => (string) $product['name'],
        'movement_type' => 'ADJUSTMENT',
        'reference_type' => 'STOCK_ADJUSTMENT',
        'reference_id' => null,
        'reference_no' => null,
        'quantity_change' => $signedQuantity,
        'stock_before' => $stockBefore,
        'stock_after' => $stockAfter,
        'unit' => $product['selling_unit'] ?: 'unit',
        'remarks' => $reason,
        'created_by' => (int) $user['id'],
    ]);

    log_activity(
        $user,
        'stock',
        'UPDATE',
        $adjustmentType === 'in' ? 'Added stock adjustment' : 'Removed stock adjustment',
        (string) $product['name'] . ': ' . $reason,
        json_encode(['stock' => number_format($stockBefore, 2, '.', '')], JSON_UNESCAPED_UNICODE),
        json_encode([
            'adjustment_type' => $adjustmentType,
            'quantity' => number_format($quantity, 2, '.', ''),
            'reason' => $reason,
            'stock' => number_format($stockAfter, 2, '.', ''),
        ], JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    json_response([
        'success' => true,
        'message' => $adjustmentType === 'in' ? 'Stock added successfully.' : 'Stock removed successfully.',
        'product_id' => $productId,
        'adjustment_type' => $adjustmentType,
        'quantity_change' => number_format($signedQuantity, 2, '.', ''),
        'stock_before' => number_format($stockBefore, 2, '.', ''),
        'stock_after' => number_format($stockAfter, 2, '.', ''),
        'unit' => $product['selling_unit'] ?: 'unit',
    ]);
} catch (Throwable $exception) {
    if (db()->inTransaction()) {
        db()->rollBack();
    }
    server_error($exception, 'Unable to adjust product stock.');
}
