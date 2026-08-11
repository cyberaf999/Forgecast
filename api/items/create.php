<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../suppliers/helpers.php';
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
$targetStock = $data['target_stock'] ?? null;
$criticalStockLevel = $data['critical_stock_level'] ?? 0;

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
];

foreach ($numericFields as $label => $value) {
    if (!is_numeric((string) $value) || (float) $value < 0) {
        json_response([
            'success' => false,
            'message' => "{$label} must be a valid number.",
        ], 422);
    }
}

$costPerPurchaseUnit = (float) $costPerPurchaseUnit;
$unitsPerPurchase = (float) $unitsPerPurchase;
$sellingPrice = (float) $sellingPrice;
$targetStock = (float) $targetStock;
$criticalStockLevel = (float) $criticalStockLevel;

if ($costPerPurchaseUnit <= 0 || $unitsPerPurchase <= 0 || $sellingPrice <= 0 || $targetStock <= 0) {
    json_response([
        'success' => false,
        'message' => 'Purchase cost, conversion, selling price, and target stock must be greater than zero.',
    ], 422);
}

$duplicateNameStatement = db()->prepare(
    'SELECT id
     FROM products
     WHERE LOWER(name) = LOWER(:name)
       AND is_deleted = 0
     LIMIT 1'
);
$duplicateNameStatement->execute(['name' => $name]);

if ($duplicateNameStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Product name already exists.',
    ], 409);
}

$costPerSellingUnit = $unitsPerPurchase > 0 ? $costPerPurchaseUnit / $unitsPerPurchase : 0;
$supplierId = find_or_create_supplier_id($supplier);

$statement = db()->prepare(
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
        stock,
        target_stock,
        supplier_id,
        supplier,
        barcode
    )
    VALUES (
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
        :stock,
        :target_stock,
        :supplier_id,
        :supplier,
        :barcode
    )'
);

try {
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
        'stock' => '0.00',
        'target_stock' => number_format($targetStock, 2, '.', ''),
        'supplier_id' => $supplierId,
        'supplier' => $supplier,
        'barcode' => $barcode === '' ? null : $barcode,
    ]);
} catch (PDOException $exception) {
    $message = str_contains(strtolower($exception->getMessage()), 'duplicate')
        ? 'Product code or barcode already exists.'
        : 'Failed to create item.';

    json_response([
        'success' => false,
        'message' => $message,
    ], 409);
}

$itemId = (int) db()->lastInsertId();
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
        'target_stock' => number_format($targetStock, 2, '.', ''),
    ], JSON_UNESCAPED_UNICODE)
);

json_response([
    'success' => true,
    'message' => 'Product created successfully.',
    'item_id' => $itemId,
    'stock' => '0.00',
    'cost_per_unit' => number_format($costPerSellingUnit, 2, '.', ''),
]);
