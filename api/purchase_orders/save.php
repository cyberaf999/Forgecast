<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../config/validation.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();
$orderId = (int) ($data['id'] ?? 0);
$isUpdate = $orderId > 0;
$currentPoNumber = '';
$supplierId = (int) ($data['supplier_id'] ?? 0);
$orderDate = po_date($data['order_date'] ?? '', 'Order date');
$expectedDate = po_date($data['expected_date'] ?? '', 'Expected date', false);
$notes = trim((string) ($data['notes'] ?? ''));
$items = $data['items'] ?? [];

if ($supplierId <= 0) json_response(['success' => false, 'message' => 'Please select a supplier.'], 422);
if ($expectedDate && $expectedDate < $orderDate) json_response(['success' => false, 'message' => 'Expected date cannot be earlier than the order date.'], 422);
if (mb_strlen($notes) > 255) json_response(['success' => false, 'message' => 'Notes must not exceed 255 characters.'], 422);
if (!is_array($items) || count($items) < 1) json_response(['success' => false, 'message' => 'Add at least one product to the purchase order.'], 422);

$cleanItems = [];
$seenProducts = [];
foreach ($items as $item) {
    if (!is_array($item)) continue;
    $productId = (int) ($item['product_id'] ?? 0);
    if ($productId <= 0) json_response(['success' => false, 'message' => 'Select a product for every PO line.'], 422);
    if (isset($seenProducts[$productId])) json_response(['success' => false, 'message' => 'Each product can only appear once in a purchase order.'], 422);
    $seenProducts[$productId] = true;
    $cleanItems[] = [
        'product_id' => $productId,
        'ordered_quantity' => po_decimal($item['ordered_quantity'] ?? '', 'Ordered quantity'),
        'unit_cost' => po_decimal($item['unit_cost'] ?? '', 'Unit cost', 99999999.99),
    ];
}
if (!$cleanItems) json_response(['success' => false, 'message' => 'Add at least one valid product to the purchase order.'], 422);

try {
    db()->beginTransaction();
    $supplierStatement = db()->prepare('SELECT id, name FROM suppliers WHERE id = :id AND is_active = 1 AND is_archived = 0 AND is_deleted = 0 LIMIT 1 FOR UPDATE');
    $supplierStatement->execute(['id' => $supplierId]);
    $supplier = $supplierStatement->fetch();
    if (!$supplier) {
        db()->rollBack();
        json_response(['success' => false, 'message' => 'Selected supplier is inactive or unavailable.'], 422);
    }

    if ($orderId > 0) {
        $existingStatement = db()->prepare('SELECT id, po_number, status FROM purchase_orders WHERE id = :id LIMIT 1 FOR UPDATE');
        $existingStatement->execute(['id' => $orderId]);
        $existing = $existingStatement->fetch();
        if (!$existing) { db()->rollBack(); json_response(['success' => false, 'message' => 'Purchase order not found.'], 404); }
        if ($existing['status'] !== 'DRAFT') { db()->rollBack(); json_response(['success' => false, 'message' => 'Only Draft purchase orders can be edited.'], 409); }
        $currentPoNumber = (string) $existing['po_number'];
    } else {
        $temporary = 'TMP-' . bin2hex(random_bytes(10));
        $insertOrder = db()->prepare(
            'INSERT INTO purchase_orders (po_number, supplier_id, supplier_name, order_date, expected_date, notes, created_by)
             VALUES (:po_number, :supplier_id, :supplier_name, :order_date, :expected_date, :notes, :created_by)'
        );
        $insertOrder->execute([
            'po_number' => $temporary, 'supplier_id' => $supplierId, 'supplier_name' => $supplier['name'],
            'order_date' => $orderDate, 'expected_date' => $expectedDate, 'notes' => $notes === '' ? null : $notes,
            'created_by' => (int) $user['id'],
        ]);
        $orderId = (int) db()->lastInsertId();
        $number = po_number($orderId, $orderDate);
        db()->prepare('UPDATE purchase_orders SET po_number = :number WHERE id = :id')->execute(['number' => $number, 'id' => $orderId]);
        $currentPoNumber = $number;
    }

    if (isset($existing)) {
        $currentPoNumber = po_number($orderId, $orderDate);
        db()->prepare(
            'UPDATE purchase_orders SET supplier_id = :supplier_id, supplier_name = :supplier_name,
                    po_number = :po_number, order_date = :order_date, expected_date = :expected_date, notes = :notes
             WHERE id = :id'
        )->execute([
            'supplier_id' => $supplierId, 'supplier_name' => $supplier['name'], 'po_number' => $currentPoNumber, 'order_date' => $orderDate,
            'expected_date' => $expectedDate, 'notes' => $notes === '' ? null : $notes, 'id' => $orderId,
        ]);
        db()->prepare('DELETE FROM purchase_order_items WHERE purchase_order_id = :id')->execute(['id' => $orderId]);
    }

    $productStatement = db()->prepare(
        'SELECT id, product_code, name, purchase_unit, selling_unit, units_per_purchase, supplier_id, supplier
         FROM products WHERE id = :id AND is_archived = 0 AND is_deleted = 0 LIMIT 1 FOR UPDATE'
    );
    $itemStatement = db()->prepare(
        'INSERT INTO purchase_order_items
            (purchase_order_id, product_id, product_code, product_name, purchase_unit, selling_unit,
             units_per_purchase, ordered_quantity, unit_cost, line_total)
         VALUES (:purchase_order_id, :product_id, :product_code, :product_name, :purchase_unit, :selling_unit,
                 :units_per_purchase, :ordered_quantity, :unit_cost, :line_total)'
    );
    $totalCost = 0.0;
    foreach ($cleanItems as $line) {
        $productStatement->execute(['id' => $line['product_id']]);
        $product = $productStatement->fetch();
        if (!$product) throw new RuntimeException('A selected product is archived or unavailable.');
        $matchesSupplier = (int) ($product['supplier_id'] ?? 0) === $supplierId
            || ((int) ($product['supplier_id'] ?? 0) === 0
                && mb_strtolower(trim((string) ($product['supplier'] ?? ''))) === mb_strtolower(trim((string) $supplier['name'])));
        if (!$matchesSupplier) {
            db()->rollBack();
            json_response(['success' => false, 'message' => $product['name'] . ' is not linked to the selected supplier.'], 422);
        }
        // The same rule the receiving uses, applied a step earlier: an order for 1.25
        // sheets of yero should never exist to be received against.
        $orderUnit = $product['purchase_unit'] ?: $product['selling_unit'];
        $unitProblem = validation_quantity_problem($line['ordered_quantity'], (string) $orderUnit);
        if ($unitProblem !== null) {
            db()->rollBack();
            json_response(['success' => false, 'message' => $product['name'] . ': ' . $unitProblem], 422);
        }

        $conversion = max(0.01, round((float) $product['units_per_purchase'], 2));
        $lineTotal = round($line['ordered_quantity'] * $line['unit_cost'], 2);
        if ($lineTotal > 9999999999.99) throw new RuntimeException('A purchase-order line total exceeds the supported limit.');
        $itemStatement->execute([
            'purchase_order_id' => $orderId, 'product_id' => (int) $product['id'],
            'product_code' => $product['product_code'], 'product_name' => $product['name'],
            'purchase_unit' => $product['purchase_unit'] ?: $product['selling_unit'],
            'selling_unit' => $product['selling_unit'] ?: 'unit',
            'units_per_purchase' => number_format($conversion, 2, '.', ''),
            'ordered_quantity' => number_format($line['ordered_quantity'], 2, '.', ''),
            'unit_cost' => number_format($line['unit_cost'], 2, '.', ''),
            'line_total' => number_format($lineTotal, 2, '.', ''),
        ]);
        $totalCost += $lineTotal;
    }
    if ($totalCost > 9999999999.99) throw new RuntimeException('Purchase-order total exceeds the supported limit.');
    db()->prepare('UPDATE purchase_orders SET total_items = :items, total_order_cost = :cost WHERE id = :id')->execute([
        'items' => count($cleanItems), 'cost' => number_format($totalCost, 2, '.', ''), 'id' => $orderId,
    ]);

    log_activity($user, 'purchase_orders', $isUpdate ? 'UPDATE' : 'CREATE',
        $isUpdate ? 'Updated purchase order' : 'Created purchase order',
        $currentPoNumber . ' · ' . $supplier['name'], null,
        json_encode(['purchase_order_id' => $orderId, 'items' => count($cleanItems), 'total' => number_format($totalCost, 2, '.', '')], JSON_UNESCAPED_UNICODE));
    db()->commit();
    json_response(['success' => true, 'message' => $isUpdate ? 'Purchase order updated.' : 'Purchase order created.', 'order' => fetch_purchase_order($orderId)]);
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    server_error($exception, 'Unable to save purchase order.');
}
