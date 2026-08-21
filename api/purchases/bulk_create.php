<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../stock_history/helpers.php';
require_once __DIR__ . '/../suppliers/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../settings/helpers.php';

require_method('POST');
$user = require_auth('admin');


$data = request_data();

$supplier = trim((string) ($data['supplier'] ?? ''));
$purchaseDate = trim((string) ($data['purchase_date'] ?? ''));
$invoiceNo = trim((string) ($data['invoice_no'] ?? ($data['reference_no'] ?? '')));
$notes = trim((string) ($data['notes'] ?? ''));
$items = $data['items'] ?? [];

if ($purchaseDate === '' || !is_array($items) || count($items) < 2) {
    json_response([
        'success' => false,
        'message' => 'Bulk restock requires purchase date and at least 2 product rows.',
    ], 422);
}

$date = DateTime::createFromFormat('Y-m-d', $purchaseDate);
if (!$date || $date->format('Y-m-d') !== $purchaseDate) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid purchase date.',
    ], 422);
}

$cleanRows = [];
foreach ($items as $index => $row) {
    if (!is_array($row)) {
        continue;
    }

    $itemId = (int) ($row['item_id'] ?? 0);
    $quantityPurchased = $row['quantity_purchased'] ?? null;
    $costPerPurchaseUnit = $row['cost_per_purchase_unit'] ?? null;
    $sellingPrice = $row['selling_price'] ?? null;
    $rowSupplier = trim((string) ($row['supplier'] ?? $supplier));
    $rowNotes = trim((string) ($row['notes'] ?? ''));

    if ($itemId <= 0) {
        json_response([
            'success' => false,
            'message' => 'Please select a product for every row.',
        ], 422);
    }

    if (!is_numeric((string) $quantityPurchased) || (float) $quantityPurchased <= 0) {
        json_response([
            'success' => false,
            'message' => 'Quantity purchased must be greater than zero for every row.',
        ], 422);
    }

    if (!is_numeric((string) $costPerPurchaseUnit) || (float) $costPerPurchaseUnit <= 0) {
        json_response([
            'success' => false,
            'message' => 'Purchase cost must be greater than zero for every row.',
        ], 422);
    }

    if (!is_numeric((string) $sellingPrice) || (float) $sellingPrice <= 0) {
        json_response([
            'success' => false,
            'message' => 'Selling price must be greater than zero for every row.',
        ], 422);
    }

    $cleanRows[] = [
        'product_id' => $itemId,
        'quantity_purchased' => (float) $quantityPurchased,
        'cost_per_purchase_unit' => (float) $costPerPurchaseUnit,
        'selling_price' => (float) $sellingPrice,
        'supplier' => $rowSupplier,
        'notes' => $rowNotes,
    ];
}

if (count($cleanRows) < 2) {
    json_response([
        'success' => false,
        'message' => 'Please add at least 2 valid product rows for bulk restock.',
    ], 422);
}

$batchSupplierId = $supplier !== '' ? find_or_create_supplier_id($supplier) : null;

$uniqueItemIds = [];
foreach ($cleanRows as $row) {
    if (isset($uniqueItemIds[$row['product_id']])) {
        json_response([
            'success' => false,
            'message' => 'Each product can only appear once in the same bulk restock.',
        ], 422);
    }

    $uniqueItemIds[$row['product_id']] = true;
}

try {
    db()->beginTransaction();

    $batchStatement = db()->prepare(
        'INSERT INTO purchase_batches (
            supplier_id,
            supplier,
            purchase_date,
            invoice_no,
            notes,
            total_items,
            total_purchase_cost,
            created_by
        ) VALUES (
            :supplier_id,
            :supplier,
            :purchase_date,
            :invoice_no,
            :notes,
            :total_items,
            :total_purchase_cost,
            :created_by
        )'
    );

    $batchStatement->execute([
        'supplier_id' => $batchSupplierId,
        'supplier' => $supplier === '' ? null : $supplier,
        'purchase_date' => $purchaseDate,
        'invoice_no' => $invoiceNo === '' ? null : $invoiceNo,
        'notes' => $notes === '' ? null : $notes,
        'total_items' => count($cleanRows),
        'total_purchase_cost' => '0.00',
        'created_by' => (int) $user['id'],
    ]);

    $batchId = (int) db()->lastInsertId();
    $totalBatchCost = 0.0;
    $savedRows = [];

    $itemStatement = db()->prepare(
        'SELECT id, product_code, name, supplier, purchase_unit, selling_unit, units_per_purchase, stock, target_stock, cost_per_selling_unit
         FROM products
         WHERE id = :id
           AND is_deleted = 0
           AND is_archived = 0
         LIMIT 1
         FOR UPDATE'
    );

    $purchaseStatement = db()->prepare(
        'INSERT INTO purchases (
            batch_id,
            product_id,
            supplier_id,
            supplier,
            purchase_date,
            reference_no,
            quantity_purchased,
            purchase_unit,
            cost_per_purchase_unit,
            selling_price,
            units_per_purchase,
            stock_added,
            previous_stock,
            new_stock,
            previous_avg_cost,
            new_avg_cost,
            total_purchase_cost,
            notes,
            created_by
        ) VALUES (
            :batch_id,
            :product_id,
            :supplier_id,
            :supplier,
            :purchase_date,
            :reference_no,
            :quantity_purchased,
            :purchase_unit,
            :cost_per_purchase_unit,
            :selling_price,
            :units_per_purchase,
            :stock_added,
            :previous_stock,
            :new_stock,
            :previous_avg_cost,
            :new_avg_cost,
            :total_purchase_cost,
            :notes,
            :created_by
        )'
    );

    $updateStatement = db()->prepare(
        'UPDATE products
         SET supplier_id = :supplier_id,
             supplier = :supplier,
             cost_per_purchase_unit = :cost_per_purchase_unit,
             cost_per_selling_unit = :cost_per_selling_unit,
             price = :price,
             stock = :stock
         WHERE id = :id'
    );

    $blockOverstock = (bool) store_settings_row()['block_overstock'];

    foreach ($cleanRows as $row) {
        $itemStatement->execute(['id' => $row['product_id']]);
        $item = $itemStatement->fetch();

        if (!$item) {
            throw new RuntimeException('One of the selected products no longer exists.');
        }

        $unitsPerPurchase = (float) $item['units_per_purchase'];
        if ($unitsPerPurchase <= 0) {
            $unitsPerPurchase = 1;
        }

        $previousStock = (float) $item['stock'];
        $previousAvgCost = (float) $item['cost_per_selling_unit'];
        $stockAdded = $row['quantity_purchased'] * $unitsPerPurchase;
        $newStock = $previousStock + $stockAdded;
        $targetStock = (float) ($item['target_stock'] ?? 0);
        if ($blockOverstock && $targetStock > 0 && $newStock > $targetStock) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => sprintf(
                    '%s will exceed its target stock. Edit the product target stock first if this quantity is correct.',
                    (string) $item['name']
                ),
            ], 422);
        }

        $purchaseCostPerSellingUnit = $row['cost_per_purchase_unit'] / $unitsPerPurchase;
        $totalPurchaseCost = $row['quantity_purchased'] * $row['cost_per_purchase_unit'];
        $newAvgCost = $newStock > 0
            ? (($previousStock * $previousAvgCost) + ($stockAdded * $purchaseCostPerSellingUnit)) / $newStock
            : $purchaseCostPerSellingUnit;
        $rowSupplier = $row['supplier'] !== '' ? $row['supplier'] : (string) $item['supplier'];
        $rowSupplierId = $rowSupplier !== '' ? find_or_create_supplier_id($rowSupplier) : null;

        $purchaseStatement->execute([
            'batch_id' => $batchId,
            'product_id' => (int) $item['id'],
            'supplier_id' => $rowSupplierId,
            'supplier' => $rowSupplier,
            'purchase_date' => $purchaseDate,
            'reference_no' => $invoiceNo === '' ? null : $invoiceNo,
            'quantity_purchased' => number_format($row['quantity_purchased'], 2, '.', ''),
            'purchase_unit' => $item['purchase_unit'] ?: $item['selling_unit'],
            'cost_per_purchase_unit' => number_format($row['cost_per_purchase_unit'], 2, '.', ''),
            'selling_price' => number_format($row['selling_price'], 2, '.', ''),
            'units_per_purchase' => number_format($unitsPerPurchase, 2, '.', ''),
            'stock_added' => number_format($stockAdded, 2, '.', ''),
            'previous_stock' => number_format($previousStock, 2, '.', ''),
            'new_stock' => number_format($newStock, 2, '.', ''),
            'previous_avg_cost' => number_format($previousAvgCost, 2, '.', ''),
            'new_avg_cost' => number_format($newAvgCost, 2, '.', ''),
            'total_purchase_cost' => number_format($totalPurchaseCost, 2, '.', ''),
            'notes' => $row['notes'] === '' ? ($notes === '' ? null : $notes) : $row['notes'],
            'created_by' => (int) $user['id'],
        ]);

        $purchaseId = (int) db()->lastInsertId();

        $updateStatement->execute([
            'supplier_id' => $rowSupplierId,
            'supplier' => $rowSupplier,
            'cost_per_purchase_unit' => number_format($row['cost_per_purchase_unit'], 2, '.', ''),
            'cost_per_selling_unit' => number_format($newAvgCost, 2, '.', ''),
            'price' => number_format($row['selling_price'], 2, '.', ''),
            'stock' => number_format($newStock, 2, '.', ''),
            'id' => (int) $item['id'],
        ]);

        log_stock_history([
            'product_id' => (int) $item['id'],
            'product_code' => $item['product_code'],
            'product_name' => $item['name'],
            'movement_type' => 'STOCK_IN',
            'reference_type' => 'PURCHASE',
            'reference_id' => $purchaseId,
            'reference_no' => $invoiceNo === '' ? null : $invoiceNo,
            'quantity_change' => $stockAdded,
            'stock_before' => $previousStock,
            'stock_after' => $newStock,
            'unit' => $item['selling_unit'] ?: 'unit',
            'remarks' => $row['notes'] === '' ? ($notes === '' ? 'Bulk restock' : $notes) : $row['notes'],
            'created_by' => (int) $user['id'],
        ]);

        $totalBatchCost += $totalPurchaseCost;
        $savedRows[] = [
            'item_id' => (int) $item['id'],
            'product_id' => (int) $item['id'],
            'name' => $item['name'],
            'stock_added' => number_format($stockAdded, 2, '.', ''),
            'new_stock' => number_format($newStock, 2, '.', ''),
        ];
    }

    $updateBatchStatement = db()->prepare(
        'UPDATE purchase_batches
         SET total_purchase_cost = :total_purchase_cost,
             total_items = :total_items
         WHERE id = :id'
    );
    $updateBatchStatement->execute([
        'total_purchase_cost' => number_format($totalBatchCost, 2, '.', ''),
        'total_items' => count($savedRows),
        'id' => $batchId,
    ]);

    log_activity(
        $user,
        'stock',
        'UPDATE',
        'Saved bulk restock',
        count($savedRows) . ' products',
        null,
        json_encode([
            'batch_id' => $batchId,
            'invoice_no' => $invoiceNo === '' ? null : $invoiceNo,
            'total_items' => count($savedRows),
            'total_purchase_cost' => number_format($totalBatchCost, 2, '.', ''),
            'items' => $savedRows,
        ], JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    json_response([
        'success' => true,
        'message' => 'Bulk restock saved successfully.',
        'batch_id' => $batchId,
        'total_items' => count($savedRows),
        'total_purchase_cost' => number_format($totalBatchCost, 2, '.', ''),
        'items' => $savedRows,
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    if (db()->inTransaction()) {
        db()->rollBack();
    }

    json_response([
        'success' => false,
        'message' => 'Failed to save bulk restock.',
    ], 500);
}

