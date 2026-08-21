<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../suppliers/helpers.php';
require_once __DIR__ . '/../stock_history/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('admin');

$data = request_data();

$productCode = trim((string) ($data['product_code'] ?? ''));
$name = trim((string) ($data['name'] ?? ''));
$category = trim((string) ($data['category'] ?? ''));
$supplier = trim((string) ($data['supplier'] ?? ''));
$barcode = trim((string) ($data['barcode'] ?? ''));
$purchaseUnit = trim((string) ($data['purchase_unit'] ?? ''));
$sellingUnit = trim((string) ($data['selling_unit'] ?? ''));
$costPerPurchaseUnit = $data['cost_per_purchase_unit'] ?? null;
$unitsPerPurchase = $data['units_per_purchase'] ?? null;
$sellingPrice = $data['price'] ?? null;
$wholesalePriceRaw = trim((string) ($data['wholesale_price'] ?? ''));
$wholesalePrice = $wholesalePriceRaw === '' ? null : $wholesalePriceRaw;
$targetStock = $data['target_stock'] ?? null;
$criticalStockLevel = $data['critical_stock_level'] ?? 0;
$initialStockPurchaseUnits = trim((string) ($data['initial_stock_purchase_units'] ?? ''));
$initialStockPurchaseUnits = $initialStockPurchaseUnits === '' ? 0 : $initialStockPurchaseUnits;

if (
    $productCode === ''
    || $name === ''
    || $category === ''
    || $supplier === ''
    || $purchaseUnit === ''
    || $sellingUnit === ''
) {
    json_response([
        'success' => false,
        'message' => 'Please complete all required fields.',
    ], 422);
}

$numericFields = [
    'Purchase cost' => $costPerPurchaseUnit,
    'Units per purchase unit' => $unitsPerPurchase,
    'Selling price' => $sellingPrice,
    'Target stock' => $targetStock,
    'Initial stock' => $initialStockPurchaseUnits,
];

foreach ($numericFields as $label => $value) {
    if (!is_numeric((string) $value) || (float) $value < 0) {
        json_response([
            'success' => false,
            'message' => "{$label} must be a valid number.",
        ], 422);
    }
}

if ($wholesalePrice !== null && (!is_numeric((string) $wholesalePrice) || (float) $wholesalePrice <= 0)) {
    json_response(['success' => false, 'message' => 'Wholesale price must be greater than zero when provided.'], 422);
}

$costPerPurchaseUnit = (float) $costPerPurchaseUnit;
$unitsPerPurchase = (float) $unitsPerPurchase;
$sellingPrice = (float) $sellingPrice;
$wholesalePrice = $wholesalePrice !== null ? (float) $wholesalePrice : null;
$targetStock = (float) $targetStock;
$criticalStockLevel = (float) $criticalStockLevel;
$initialStockPurchaseUnits = (float) $initialStockPurchaseUnits;

if ($costPerPurchaseUnit <= 0 || $unitsPerPurchase <= 0 || $sellingPrice <= 0 || $targetStock <= 0) {
    json_response([
        'success' => false,
        'message' => 'Purchase cost, conversion, selling price, and target stock must be greater than zero.',
    ], 422);
}

$costPerSellingUnit = $costPerPurchaseUnit / $unitsPerPurchase;
$openingStock = round($initialStockPurchaseUnits * $unitsPerPurchase, 2);
$pdo = db();

try {
    $pdo->beginTransaction();

    $duplicateNameStatement = $pdo->prepare(
        'SELECT id
         FROM products
         WHERE LOWER(name) = LOWER(:name)
           AND is_deleted = 0
         LIMIT 1
         FOR UPDATE'
    );
    $duplicateNameStatement->execute(['name' => $name]);

    if ($duplicateNameStatement->fetch()) {
        $pdo->rollBack();
        json_response([
            'success' => false,
            'message' => 'Product name already exists.',
        ], 409);
    }

    $settingsStatement = $pdo->query('SELECT block_overstock FROM store_settings WHERE id = 1 LIMIT 1 FOR UPDATE');
    $blockOverstockValue = $settingsStatement->fetchColumn();
    if ($blockOverstockValue === false) {
        throw new RuntimeException('Store settings are not initialized.');
    }
    $blockOverstock = (bool) $blockOverstockValue;
    if ($blockOverstock && $openingStock > $targetStock) {
        $pdo->rollBack();
        json_response([
            'success' => false,
            'message' => 'Initial stock exceeds target stock while overstock blocking is enabled.',
        ], 422);
    }

    $supplierId = find_or_create_supplier_id($supplier);
    $statement = $pdo->prepare(
        'INSERT INTO products (
            product_code,
            name,
            category,
            purchase_unit,
            cost_per_purchase_unit,
            selling_unit,
            units_per_purchase,
            cost_per_selling_unit,
            critical_stock_level,
            price,
            wholesale_price,
            stock,
            target_stock,
            supplier_id,
            supplier,
            barcode
        ) VALUES (
            :product_code,
            :name,
            :category,
            :purchase_unit,
            :cost_per_purchase_unit,
            :selling_unit,
            :units_per_purchase,
            :cost_per_selling_unit,
            :critical_stock_level,
            :price,
            :wholesale_price,
            :stock,
            :target_stock,
            :supplier_id,
            :supplier,
            :barcode
        )'
    );
    $statement->execute([
        'product_code' => $productCode,
        'name' => $name,
        'category' => $category,
        'purchase_unit' => $purchaseUnit,
        'cost_per_purchase_unit' => number_format($costPerPurchaseUnit, 2, '.', ''),
        'selling_unit' => $sellingUnit,
        'units_per_purchase' => number_format($unitsPerPurchase, 2, '.', ''),
        'cost_per_selling_unit' => number_format($costPerSellingUnit, 2, '.', ''),
        'critical_stock_level' => number_format($criticalStockLevel, 2, '.', ''),
        'price' => number_format($sellingPrice, 2, '.', ''),
        'wholesale_price' => $wholesalePrice !== null ? number_format($wholesalePrice, 2, '.', '') : null,
        'stock' => number_format($openingStock, 2, '.', ''),
        'target_stock' => number_format($targetStock, 2, '.', ''),
        'supplier_id' => $supplierId,
        'supplier' => $supplier,
        'barcode' => $barcode === '' ? null : $barcode,
    ]);

    $itemId = (int) $pdo->lastInsertId();
    if ($openingStock > 0) {
        log_stock_history([
            'product_id' => $itemId,
            'product_code' => $productCode,
            'product_name' => $name,
            'movement_type' => 'STOCK_IN',
            'reference_type' => 'OPENING_BALANCE',
            'reference_no' => 'OPENING-' . $productCode,
            'quantity_change' => $openingStock,
            'stock_before' => 0,
            'stock_after' => $openingStock,
            'unit' => $sellingUnit,
            'remarks' => 'Opening balance from Add Product',
            'created_by' => (int) $user['id'],
        ]);
    }

    log_activity(
        $user,
        'products',
        'CREATE',
        'Added product',
        $name,
        null,
        json_encode([
            'id' => $itemId,
            'product_code' => $productCode,
            'name' => $name,
            'category' => $category,
            'supplier' => $supplier,
            'price' => number_format($sellingPrice, 2, '.', ''),
            'wholesale_price' => $wholesalePrice !== null ? number_format($wholesalePrice, 2, '.', '') : null,
            'target_stock' => number_format($targetStock, 2, '.', ''),
            'initial_stock_purchase_units' => number_format($initialStockPurchaseUnits, 2, '.', ''),
            'opening_stock' => number_format($openingStock, 2, '.', ''),
            'stock_unit' => $sellingUnit,
        ], JSON_UNESCAPED_UNICODE)
    );

    $pdo->commit();

    json_response([
        'success' => true,
        'message' => 'Product created successfully.',
        'item_id' => $itemId,
        'initial_stock_purchase_units' => number_format($initialStockPurchaseUnits, 2, '.', ''),
        'stock' => number_format($openingStock, 2, '.', ''),
        'stock_unit' => $sellingUnit,
        'cost_per_unit' => number_format($costPerSellingUnit, 2, '.', ''),
    ]);
} catch (PDOException $exception) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log('FORGECAST product create error: ' . $exception->getMessage());
    if (str_contains(strtolower($exception->getMessage()), 'duplicate')) {
        json_response(['success' => false, 'message' => 'Product code or barcode already exists.'], 409);
    }
    json_response(['success' => false, 'message' => 'Failed to create item.'], 500);
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log('FORGECAST product create error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => 'Failed to create item.'], 500);
}
