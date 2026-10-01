<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../config/validation.php';
require_once __DIR__ . '/../purchase_orders/helpers.php';
require_once __DIR__ . '/../stock_history/helpers.php';
require_once __DIR__ . '/../settings/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();
$orderId = (int) ($data['purchase_order_id'] ?? 0);
$receivedDate = po_date($data['received_date'] ?? '', 'Receiving date');
$supplierReference = trim((string) ($data['supplier_reference'] ?? ''));
$notes = trim((string) ($data['notes'] ?? ''));
$items = $data['items'] ?? [];
if ($orderId <= 0) json_response(['success' => false, 'message' => 'Please select a purchase order.'], 422);
if (mb_strlen($supplierReference) > 80) json_response(['success' => false, 'message' => 'Invoice/DR reference must not exceed 80 characters.'], 422);
if (mb_strlen($notes) > 255) json_response(['success' => false, 'message' => 'Notes must not exceed 255 characters.'], 422);
if (!is_array($items) || !$items) json_response(['success' => false, 'message' => 'Select at least one item to receive.'], 422);

$cleanItems = [];
$seen = [];
foreach ($items as $item) {
    if (!is_array($item)) continue;
    $poItemId = (int) ($item['purchase_order_item_id'] ?? 0);
    if ($poItemId <= 0 || isset($seen[$poItemId])) json_response(['success' => false, 'message' => 'Each selected PO item must be valid and unique.'], 422);
    $seen[$poItemId] = true;
    $cleanItems[] = [
        'po_item_id' => $poItemId,
        'quantity' => po_decimal($item['received_quantity'] ?? '', 'Received quantity'),
    ];
}

try {
    db()->beginTransaction();
    $orderStatement = db()->prepare('SELECT * FROM purchase_orders WHERE id = :id LIMIT 1 FOR UPDATE');
    $orderStatement->execute(['id' => $orderId]);
    $order = $orderStatement->fetch();
    if (!$order) { db()->rollBack(); json_response(['success' => false, 'message' => 'Purchase order not found.'], 404); }
    if (!in_array($order['status'], ['ORDERED', 'PARTIALLY_RECEIVED'], true)) {
        db()->rollBack(); json_response(['success' => false, 'message' => 'Only Ordered or Partially Received purchase orders can receive stock.'], 409);
    }
    if ($receivedDate < $order['order_date']) {
        db()->rollBack(); json_response(['success' => false, 'message' => 'Receiving date cannot be earlier than the purchase-order date.'], 422);
    }

    $temporary = 'TMP-' . bin2hex(random_bytes(10));
    $batchStatement = db()->prepare(
        'INSERT INTO purchase_batches
            (purchase_order_id, receipt_no, supplier_id, supplier, purchase_date, invoice_no, notes, total_items, total_purchase_cost, created_by)
         VALUES (:purchase_order_id, :receipt_no, :supplier_id, :supplier, :purchase_date, :invoice_no, :notes, :total_items, 0, :created_by)'
    );
    $batchStatement->execute([
        'purchase_order_id' => $orderId, 'receipt_no' => $temporary, 'supplier_id' => (int) $order['supplier_id'],
        'supplier' => $order['supplier_name'], 'purchase_date' => $receivedDate,
        'invoice_no' => $supplierReference === '' ? null : $supplierReference,
        'notes' => $notes === '' ? null : $notes, 'total_items' => count($cleanItems), 'created_by' => (int) $user['id'],
    ]);
    $batchId = (int) db()->lastInsertId();
    $receiptNo = stock_receipt_number($batchId, $receivedDate);
    db()->prepare('UPDATE purchase_batches SET receipt_no = :receipt_no WHERE id = :id')->execute(['receipt_no' => $receiptNo, 'id' => $batchId]);

    $poItemStatement = db()->prepare('SELECT * FROM purchase_order_items WHERE id = :id AND purchase_order_id = :order_id LIMIT 1 FOR UPDATE');
    $productStatement = db()->prepare('SELECT * FROM products WHERE id = :id LIMIT 1 FOR UPDATE');
    $purchaseStatement = db()->prepare(
        'INSERT INTO purchases
            (batch_id, purchase_order_item_id, product_id, supplier_id, supplier, purchase_date, reference_no,
             quantity_purchased, purchase_unit, cost_per_purchase_unit, selling_price, units_per_purchase,
             stock_added, previous_stock, new_stock, previous_avg_cost, new_avg_cost, total_purchase_cost, notes, created_by)
         VALUES (:batch_id, :po_item_id, :product_id, :supplier_id, :supplier, :purchase_date, :reference_no,
                 :quantity, :purchase_unit, :cost, :selling_price, :conversion,
                 :stock_added, :previous_stock, :new_stock, :previous_avg_cost, :new_avg_cost, :total_cost, :notes, :created_by)'
    );
    $blockOverstock = (bool) store_settings_row()['block_overstock'];
    $totalCost = 0.0;
    $savedItems = [];
    $belowCost = [];
    foreach ($cleanItems as $line) {
        $poItemStatement->execute(['id' => $line['po_item_id'], 'order_id' => $orderId]);
        $poItem = $poItemStatement->fetch();
        if (!$poItem) throw new RuntimeException('A selected purchase-order item no longer exists.');
        // A sheet of yero arrives whole or not at all; a metre of wire does not. The
        // unit the line was ordered in is what says which, so 1.25 Pieces is refused
        // here rather than becoming stock nobody can count.
        $unitProblem = validation_quantity_problem($line['quantity'], (string) $poItem['purchase_unit']);
        if ($unitProblem !== null) {
            db()->rollBack();
            json_response(['success' => false,
                'message' => $poItem['product_name'] . ': ' . $unitProblem], 422);
        }

        $remaining = round((float) $poItem['ordered_quantity'] - (float) $poItem['received_quantity'], 2);
        if ($line['quantity'] > $remaining) {
            db()->rollBack();
            json_response(['success' => false, 'message' => $poItem['product_name'] . ' exceeds its remaining PO quantity.'], 422);
        }
        $productStatement->execute(['id' => (int) $poItem['product_id']]);
        $product = $productStatement->fetch();
        if (!$product || (bool) $product['is_archived'] || (bool) $product['is_deleted']) {
            db()->rollBack(); json_response(['success' => false, 'message' => $poItem['product_name'] . ' must be restored before receiving.'], 422);
        }
        $actualCost = round((float) $poItem['unit_cost'], 2);
        $sellingPrice = round((float) $product['price'], 2);
        if ($actualCost <= 0) {
            db()->rollBack(); json_response(['success' => false, 'message' => $poItem['product_name'] . ' has an invalid PO unit cost.'], 422);
        }
        if ($sellingPrice <= 0) {
            db()->rollBack(); json_response(['success' => false, 'message' => $poItem['product_name'] . ' must have a valid selling price before receiving.'], 422);
        }
        $conversion = max(0.01, round((float) $poItem['units_per_purchase'], 2));
        $stockAdded = round($line['quantity'] * $conversion, 2);
        $stockBefore = round((float) $product['stock'], 2);
        $stockAfter = round($stockBefore + $stockAdded, 2);
        if ($stockAfter > 9999999999.99) throw new RuntimeException('Resulting stock exceeds the supported limit.');
        $target = round((float) $product['target_stock'], 2);
        if ($blockOverstock && $target > 0 && $stockAfter > $target) {
            db()->rollBack(); json_response(['success' => false, 'message' => $poItem['product_name'] . ' will exceed its target stock.'], 422);
        }
        $oldAverage = round((float) $product['cost_per_selling_unit'], 2);
        $receivedUnitCost = $actualCost / $conversion;
        $newAverage = $stockAfter > 0
            ? (($stockBefore * $oldAverage) + ($stockAdded * $receivedUnitCost)) / $stockAfter
            : $receivedUnitCost;
        $lineTotal = round($line['quantity'] * $actualCost, 2);
        $totalCost += $lineTotal;

        db()->prepare(
            'UPDATE products SET stock = :stock, cost_per_purchase_unit = :purchase_cost,
                    cost_per_selling_unit = :average_cost, price = :selling_price WHERE id = :id'
        )->execute([
            'stock' => number_format($stockAfter, 2, '.', ''), 'purchase_cost' => number_format($actualCost, 2, '.', ''),
            'average_cost' => number_format($newAverage, 2, '.', ''), 'selling_price' => number_format($sellingPrice, 2, '.', ''),
            'id' => (int) $product['id'],
        ]);
        db()->prepare('UPDATE purchase_order_items SET received_quantity = received_quantity + :quantity WHERE id = :id')
            ->execute(['quantity' => number_format($line['quantity'], 2, '.', ''), 'id' => (int) $poItem['id']]);
        $purchaseStatement->execute([
            'batch_id' => $batchId, 'po_item_id' => (int) $poItem['id'], 'product_id' => (int) $product['id'],
            'supplier_id' => (int) $order['supplier_id'], 'supplier' => $order['supplier_name'], 'purchase_date' => $receivedDate,
            'reference_no' => $supplierReference === '' ? $receiptNo : $supplierReference,
            'quantity' => number_format($line['quantity'], 2, '.', ''), 'purchase_unit' => $poItem['purchase_unit'],
            'cost' => number_format($actualCost, 2, '.', ''), 'selling_price' => number_format($sellingPrice, 2, '.', ''),
            'conversion' => number_format($conversion, 2, '.', ''), 'stock_added' => number_format($stockAdded, 2, '.', ''),
            'previous_stock' => number_format($stockBefore, 2, '.', ''), 'new_stock' => number_format($stockAfter, 2, '.', ''),
            'previous_avg_cost' => number_format($oldAverage, 2, '.', ''), 'new_avg_cost' => number_format($newAverage, 2, '.', ''),
            'total_cost' => number_format($lineTotal, 2, '.', ''), 'notes' => $notes === '' ? null : $notes,
            'created_by' => (int) $user['id'],
        ]);
        $purchaseId = (int) db()->lastInsertId();
        log_stock_history([
            'product_id' => (int) $product['id'], 'product_code' => $poItem['product_code'], 'product_name' => $poItem['product_name'],
            'movement_type' => 'STOCK_IN', 'reference_type' => 'PO_RECEIPT', 'reference_id' => $purchaseId,
            'reference_no' => $receiptNo, 'quantity_change' => $stockAdded, 'stock_before' => $stockBefore,
            'stock_after' => $stockAfter, 'unit' => $poItem['selling_unit'],
            'remarks' => trim($order['po_number'] . ($supplierReference !== '' ? ' · ' . $supplierReference : '') . ($notes !== '' ? ' · ' . $notes : '')),
            'created_by' => (int) $user['id'],
        ]);
        $savedItems[] = ['product_id' => (int) $product['id'], 'product_name' => $poItem['product_name'], 'stock_added' => number_format($stockAdded, 2, '.', '')];
        // The receipt brings a new cost but keeps the product's retail price, so
        // a supplier increase can leave the product selling below cost. The
        // delivery is still recorded; the product is reported afterwards.
        if ($sellingPrice <= round($newAverage, 2)) {
            $belowCost[] = ['id' => (int) $product['id'], 'name' => (string) $poItem['product_name'],
                'unit' => (string) $poItem['selling_unit'], 'cost' => round($newAverage, 2), 'price' => $sellingPrice];
        }
    }
    if ($totalCost > 9999999999.99) throw new RuntimeException('Receipt total exceeds the supported limit.');
    db()->prepare('UPDATE purchase_batches SET total_purchase_cost = :total WHERE id = :id')->execute(['total' => number_format($totalCost, 2, '.', ''), 'id' => $batchId]);
    $remainingStatement = db()->prepare('SELECT COUNT(*) FROM purchase_order_items WHERE purchase_order_id = :id AND received_quantity < ordered_quantity');
    $remainingStatement->execute(['id' => $orderId]);
    $newStatus = (int) $remainingStatement->fetchColumn() === 0 ? 'RECEIVED' : 'PARTIALLY_RECEIVED';
    db()->prepare('UPDATE purchase_orders SET status = :status WHERE id = :id')->execute(['status' => $newStatus, 'id' => $orderId]);
    log_activity($user, 'stock_receiving', 'CREATE', 'Received purchase order stock', $receiptNo . ' · ' . $order['po_number'], null,
        json_encode(['receipt_id' => $batchId, 'receipt_no' => $receiptNo, 'purchase_order_id' => $orderId, 'items' => $savedItems, 'total_cost' => number_format($totalCost, 2, '.', '')], JSON_UNESCAPED_UNICODE));
    db()->commit();
    foreach ($belowCost as $product) {
        notification_attempt(static function () use ($product, $receiptNo): void {
            notify_product_below_cost($product, $receiptNo);
        });
    }
    json_response(['success' => true, 'message' => 'Stock receiving posted successfully.', 'receipt_id' => $batchId, 'receipt_no' => $receiptNo,
        'purchase_order_status' => $newStatus, 'below_cost' => $belowCost]);
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    server_error($exception, 'Unable to post stock receiving.');
}
