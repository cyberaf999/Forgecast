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

$itemId = (int) ($data['item_id'] ?? 0);
$supplier = trim((string) ($data['supplier'] ?? ''));
$purchaseDate = trim((string) ($data['purchase_date'] ?? ''));
$referenceNo = trim((string) ($data['reference_no'] ?? ''));
$quantityPurchased = $data['quantity_purchased'] ?? null;
$costPerPurchaseUnit = $data['cost_per_purchase_unit'] ?? null;
$sellingPrice = $data['selling_price'] ?? null;
$notes = trim((string) ($data['notes'] ?? ''));

if ($itemId <= 0 || $supplier === '' || $purchaseDate === '' || $quantityPurchased === null || $costPerPurchaseUnit === null || $sellingPrice === null) {
    json_response([
        'success' => false,
        'message' => 'Please complete all required purchase fields.',
    ], 422);
}

$date = DateTime::createFromFormat('Y-m-d', $purchaseDate);
if (!$date || $date->format('Y-m-d') !== $purchaseDate) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid purchase date.',
    ], 422);
}

if (!is_numeric((string) $quantityPurchased) || (float) $quantityPurchased <= 0) {
    json_response([
        'success' => false,
        'message' => 'Quantity purchased must be greater than zero.',
    ], 422);
}

if (!is_numeric((string) $costPerPurchaseUnit) || (float) $costPerPurchaseUnit <= 0) {
    json_response([
        'success' => false,
        'message' => 'Purchase cost must be greater than zero.',
    ], 422);
}

if (!is_numeric((string) $sellingPrice) || (float) $sellingPrice <= 0) {
    json_response([
        'success' => false,
        'message' => 'Selling price must be greater than zero.',
    ], 422);
}

$quantityPurchased = (float) $quantityPurchased;
$costPerPurchaseUnit = (float) $costPerPurchaseUnit;
$sellingPrice = (float) $sellingPrice;
$supplierId = find_or_create_supplier_id($supplier);

try {
    db()->beginTransaction();

    $itemStatement = db()->prepare(
        'SELECT id, product_code, name, supplier, purchase_unit, selling_unit, units_per_purchase, stock, target_stock, cost_per_selling_unit
         FROM products
         WHERE id = :id
           AND is_archived = 0
           AND is_deleted = 0
         LIMIT 1
         FOR UPDATE'
    );
    $itemStatement->execute(['id' => $itemId]);
    $item = $itemStatement->fetch();

    if (!$item) {
        db()->rollBack();
        json_response([
            'success' => false,
            'message' => 'Product not found.',
        ], 404);
    }

    $unitsPerPurchase = (float) $item['units_per_purchase'];
    if ($unitsPerPurchase <= 0) {
        $unitsPerPurchase = 1;
    }

    $previousStock = (float) $item['stock'];
    $previousAvgCost = (float) $item['cost_per_selling_unit'];
    $stockAdded = $quantityPurchased * $unitsPerPurchase;
    $newStock = $previousStock + $stockAdded;
    $targetStock = (float) ($item['target_stock'] ?? 0);
    $blockOverstock = (bool) store_settings_row()['block_overstock'];
    if ($blockOverstock && $targetStock > 0 && $newStock > $targetStock) {
        db()->rollBack();
        json_response([
            'success' => false,
            'message' => 'Cannot save because this will exceed the target stock. Edit the product target stock first if this quantity is correct.',
        ], 422);
    }

    $purchaseCostPerSellingUnit = $costPerPurchaseUnit / $unitsPerPurchase;
    $totalPurchaseCost = $quantityPurchased * $costPerPurchaseUnit;

    $newAvgCost = $newStock > 0
        ? (($previousStock * $previousAvgCost) + ($stockAdded * $purchaseCostPerSellingUnit)) / $newStock
        : $purchaseCostPerSellingUnit;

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
        'supplier_id' => $supplierId,
        'supplier' => $supplier,
        'purchase_date' => $purchaseDate,
        'invoice_no' => $referenceNo === '' ? null : $referenceNo,
        'notes' => $notes === '' ? null : $notes,
        'total_items' => 1,
        'total_purchase_cost' => number_format($totalPurchaseCost, 2, '.', ''),
        'created_by' => (int) $user['id'],
    ]);

    $batchId = (int) db()->lastInsertId();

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

    $purchaseStatement->execute([
        'batch_id' => $batchId,
        'product_id' => $itemId,
        'supplier_id' => $supplierId,
        'supplier' => $supplier,
        'purchase_date' => $purchaseDate,
        'reference_no' => $referenceNo === '' ? null : $referenceNo,
        'quantity_purchased' => number_format($quantityPurchased, 2, '.', ''),
        'purchase_unit' => $item['purchase_unit'] ?: $item['selling_unit'],
        'cost_per_purchase_unit' => number_format($costPerPurchaseUnit, 2, '.', ''),
        'selling_price' => number_format($sellingPrice, 2, '.', ''),
        'units_per_purchase' => number_format($unitsPerPurchase, 2, '.', ''),
        'stock_added' => number_format($stockAdded, 2, '.', ''),
        'previous_stock' => number_format($previousStock, 2, '.', ''),
        'new_stock' => number_format($newStock, 2, '.', ''),
        'previous_avg_cost' => number_format($previousAvgCost, 2, '.', ''),
        'new_avg_cost' => number_format($newAvgCost, 2, '.', ''),
        'total_purchase_cost' => number_format($totalPurchaseCost, 2, '.', ''),
        'notes' => $notes === '' ? null : $notes,
        'created_by' => (int) $user['id'],
    ]);
    $purchaseId = (int) db()->lastInsertId();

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

    $updateStatement->execute([
        'supplier_id' => $supplierId,
        'supplier' => $supplier,
        'cost_per_purchase_unit' => number_format($costPerPurchaseUnit, 2, '.', ''),
        'cost_per_selling_unit' => number_format($newAvgCost, 2, '.', ''),
        'price' => number_format($sellingPrice, 2, '.', ''),
        'stock' => number_format($newStock, 2, '.', ''),
        'id' => $itemId,
    ]);

    log_stock_history([
        'product_id' => $itemId,
        'product_code' => $item['product_code'],
        'product_name' => $item['name'],
        'movement_type' => 'STOCK_IN',
        'reference_type' => 'PURCHASE',
        'reference_id' => $purchaseId,
        'reference_no' => $referenceNo === '' ? null : $referenceNo,
        'quantity_change' => $stockAdded,
        'stock_before' => $previousStock,
        'stock_after' => $newStock,
        'unit' => $item['selling_unit'] ?: 'unit',
        'remarks' => $notes === '' ? 'Restock' : $notes,
        'created_by' => (int) $user['id'],
    ]);

    log_activity(
        $user,
        'stock',
        'UPDATE',
        'Restocked product',
        (string) $item['name'],
        json_encode(['stock' => number_format($previousStock, 2, '.', '')], JSON_UNESCAPED_UNICODE),
        json_encode([
            'purchase_id' => $purchaseId,
            'invoice_no' => $referenceNo === '' ? null : $referenceNo,
            'stock_added' => number_format($stockAdded, 2, '.', ''),
            'stock' => number_format($newStock, 2, '.', ''),
        ], JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    json_response([
        'success' => true,
        'message' => 'Purchase saved and stock updated successfully.',
        'purchase_id' => $purchaseId,
        'batch_id' => $batchId,
        'stock_added' => number_format($stockAdded, 2, '.', ''),
        'new_stock' => number_format($newStock, 2, '.', ''),
        'new_average_cost' => number_format($newAvgCost, 2, '.', ''),
        'selling_price' => number_format($sellingPrice, 2, '.', ''),
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    if (db()->inTransaction()) {
        db()->rollBack();
    }

    json_response([
        'success' => false,
        'message' => 'Failed to save purchase.',
    ], 500);
}


