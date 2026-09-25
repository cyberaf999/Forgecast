<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../stock_history/helpers.php';

require_method('POST');
$user = require_auth('cashier');

$data = request_data();
$saleId = (int) ($data['sale_id'] ?? 0);
$returnItems = $data['items'] ?? [];

if ($saleId <= 0 || !is_array($returnItems) || count($returnItems) === 0) {
    json_response([
        'success' => false,
        'message' => 'Select at least one item to return.',
    ], 422);
}

$allowedReasons = ['Damaged Item', 'Wrong Item', 'Customer Changed Mind', 'Defective', 'Other'];

try {
    db()->beginTransaction();

    $saleStatement = db()->prepare(
        'SELECT id, receipt_no, payment_method
         FROM sales
         WHERE id = :id
         LIMIT 1
         FOR UPDATE'
    );
    $saleStatement->execute(['id' => $saleId]);
    $sale = $saleStatement->fetch();

    if (!$sale) {
        db()->rollBack();
        json_response([
            'success' => false,
            'message' => 'Sale record not found.',
        ], 404);
    }

    $saleItemStatement = db()->prepare(
        'SELECT si.id, si.product_id, si.product_code, si.product_name, si.quantity, si.sale_mode, si.conversion_factor, si.stock_unit, si.selling_unit, si.selling_price, si.net_subtotal,
                (SELECT COALESCE(SUM(ri.quantity), 0) FROM return_items ri WHERE ri.sale_item_id = si.id) AS returned_qty
         FROM sale_items si
         WHERE si.id = :sale_item_id AND si.sale_id = :sale_id
         LIMIT 1
         FOR UPDATE'
    );

    $cleanItems = [];
    $seenSaleItemIds = [];
    $totalReturnAmount = 0.0;

    foreach ($returnItems as $returnItem) {
        $saleItemId = (int) ($returnItem['sale_item_id'] ?? 0);
        $quantity = $returnItem['quantity'] ?? null;
        $reason = trim((string) ($returnItem['reason'] ?? ''));
        $returnToStock = !empty($returnItem['return_to_stock']);

        if ($saleItemId <= 0 || !is_numeric((string) $quantity) || (float) $quantity <= 0) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'Please check return quantities.',
            ], 422);
        }

        if (isset($seenSaleItemIds[$saleItemId])) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'Duplicate return item found. Please review the return list.',
            ], 422);
        }

        $seenSaleItemIds[$saleItemId] = true;

        if (!in_array($reason, $allowedReasons, true)) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'Please select a valid return reason.',
            ], 422);
        }

        $saleItemStatement->execute([
            'sale_item_id' => $saleItemId,
            'sale_id' => $saleId,
        ]);
        $saleItem = $saleItemStatement->fetch();

        if (!$saleItem) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'One of the return items was not found on this receipt.',
            ], 404);
        }

        $quantity = (float) $quantity;
        $remainingQty = (float) $saleItem['quantity'] - (float) $saleItem['returned_qty'];

        if ($saleItem['sale_mode'] === 'wholesale' && floor($quantity) !== $quantity) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'Wholesale returns must use whole purchase units.',
            ], 422);
        }

        if ($quantity > $remainingQty) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => $saleItem['product_name'] . ' can only return ' . number_format(max(0, $remainingQty), 2, '.', '') . ' ' . ($saleItem['selling_unit'] ?: 'unit') . '.',
            ], 422);
        }

        $effectiveSellingPrice = (float) $saleItem['quantity'] > 0
            ? (float) $saleItem['net_subtotal'] / (float) $saleItem['quantity']
            : 0.0;
        $subtotal = round($quantity * $effectiveSellingPrice, 2);
        $stockQuantity = round($quantity * (float) $saleItem['conversion_factor'], 2);
        $totalReturnAmount += $subtotal;

        $cleanItems[] = [
            'sale_item' => $saleItem,
            'quantity' => $quantity,
            'reason' => $reason,
            'return_to_stock' => $returnToStock,
            'stock_quantity' => $stockQuantity,
            'subtotal' => $subtotal,
            'effective_selling_price' => $effectiveSellingPrice,
        ];
    }

    if (count($cleanItems) === 0) {
        db()->rollBack();
        json_response([
            'success' => false,
            'message' => 'Select at least one item to return.',
        ], 422);
    }

    $returnStatement = db()->prepare(
        // The refund goes back the way the sale came in, so the record says so.
        'INSERT INTO returns (return_no, sale_id, receipt_no, cashier_id, total_return_amount, refund_method)
         VALUES (:return_no, :sale_id, :receipt_no, :cashier_id, :total_return_amount, :refund_method)'
    );
    $returnNo = insert_with_unique_number(
        static fn (): string => 'RTN-' . date('Ymd-His') . '-' . random_int(100, 999),
        static function (string $candidate) use ($returnStatement, $saleId, $sale, $user, $totalReturnAmount): void {
            $returnStatement->execute([
                'return_no' => $candidate,
                'sale_id' => $saleId,
                'receipt_no' => $sale['receipt_no'],
                'cashier_id' => (int) $user['id'],
                'total_return_amount' => number_format($totalReturnAmount, 2, '.', ''),
                'refund_method' => (string) $sale['payment_method'],
            ]);
        }
    );

    $returnId = (int) db()->lastInsertId();

    $returnItemStatement = db()->prepare(
        'INSERT INTO return_items (
            return_id,
            sale_item_id,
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
            reason,
            return_to_stock
        ) VALUES (
            :return_id,
            :sale_item_id,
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
            :reason,
            :return_to_stock
        )'
    );

    $productStockStatement = db()->prepare(
        'SELECT stock FROM products WHERE id = :id LIMIT 1 FOR UPDATE'
    );

    $stockStatement = db()->prepare(
        'UPDATE products
         SET stock = :stock
         WHERE id = :id'
    );

    $updatedStock = [];
    foreach ($cleanItems as $cleanItem) {
        $saleItem = $cleanItem['sale_item'];

        $returnItemStatement->execute([
            'return_id' => $returnId,
            'sale_item_id' => (int) $saleItem['id'],
            'product_id' => (int) $saleItem['product_id'],
            'product_code' => $saleItem['product_code'],
            'product_name' => $saleItem['product_name'],
            'quantity' => number_format($cleanItem['quantity'], 2, '.', ''),
            'sale_mode' => $saleItem['sale_mode'],
            'conversion_factor' => number_format((float) $saleItem['conversion_factor'], 2, '.', ''),
            'stock_quantity' => number_format($cleanItem['stock_quantity'], 2, '.', ''),
            'stock_unit' => $saleItem['stock_unit'],
            'selling_unit' => $saleItem['selling_unit'],
            'selling_price' => number_format((float) $cleanItem['effective_selling_price'], 2, '.', ''),
            'subtotal' => number_format($cleanItem['subtotal'], 2, '.', ''),
            'reason' => $cleanItem['reason'],
            'return_to_stock' => $cleanItem['return_to_stock'] ? 1 : 0,
        ]);

        if ($cleanItem['return_to_stock']) {
            $productStockStatement->execute(['id' => (int) $saleItem['product_id']]);
            $currentProductStock = $productStockStatement->fetch();
            if (!$currentProductStock) {
                throw new RuntimeException('Product not found for stock return.');
            }

            $stockBefore = (float) $currentProductStock['stock'];
            $stockAfter = $stockBefore + (float) $cleanItem['stock_quantity'];

            $stockStatement->execute([
                'stock' => number_format($stockAfter, 2, '.', ''),
                'id' => (int) $saleItem['product_id'],
            ]);
            $updatedStock[(int) $saleItem['product_id']] = number_format($stockAfter, 2, '.', '');

            log_stock_history([
                'product_id' => (int) $saleItem['product_id'],
                'product_code' => $saleItem['product_code'],
                'product_name' => $saleItem['product_name'],
                'movement_type' => 'RETURN',
                'reference_type' => 'RETURN',
                'reference_id' => $returnId,
                'reference_no' => $returnNo,
                'quantity_change' => (float) $cleanItem['stock_quantity'],
                'stock_before' => $stockBefore,
                'stock_after' => $stockAfter,
                'unit' => $saleItem['stock_unit'] ?: 'unit',
                'remarks' => $cleanItem['reason'],
                'created_by' => (int) $user['id'],
            ]);
        }
    }

    log_activity(
        $user,
        'returns',
        'CREATE',
        'Processed return',
        $returnNo . ' for ' . $sale['receipt_no'] . ' — ₱' . number_format($totalReturnAmount, 2, '.', ','),
        null,
        json_encode([
            'return_id' => $returnId,
            'return_no' => $returnNo,
            'receipt_no' => $sale['receipt_no'],
            'item_count' => count($cleanItems),
            'total_return_amount' => number_format($totalReturnAmount, 2, '.', ''),
        ], JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    json_response([
        'success' => true,
        'message' => 'Return processed successfully.',
        'return_no' => $returnNo,
        'total_return_amount' => number_format($totalReturnAmount, 2, '.', ''),
        // Keyed by product id (restocked items only) so the POS can patch its
        // in-memory catalog instead of re-fetching the full product list.
        'updated_stock' => $updatedStock,
    ]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    if (db()->inTransaction()) {
        db()->rollBack();
    }

    json_response([
        'success' => false,
        'message' => 'Failed to process return.',
    ], 500);
}


