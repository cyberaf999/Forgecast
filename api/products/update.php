<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../suppliers/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');


$data = request_data();

$id = (int) ($data['id'] ?? 0);
$name = trim((string) ($data['name'] ?? ''));
$category = trim((string) ($data['category'] ?? ''));
$supplier = trim((string) ($data['supplier'] ?? ''));
$barcode = trim((string) ($data['barcode'] ?? ''));
$sellingPrice = $data['price'] ?? null;
$wholesalePriceRaw = trim((string) ($data['wholesale_price'] ?? ''));
$wholesalePrice = $wholesalePriceRaw === '' ? null : $wholesalePriceRaw;
$targetStock = $data['target_stock'] ?? null;

if ($id <= 0 || $name === '' || $category === '' || $supplier === '' || $sellingPrice === null || $targetStock === null) {
    json_response([
        'success' => false,
        'message' => 'Please complete all required fields.',
    ], 422);
}

if (!is_numeric((string) $sellingPrice) || (float) $sellingPrice <= 0) {
    json_response([
        'success' => false,
        'message' => 'Retail price must be greater than zero.',
    ], 422);
}

if ($wholesalePrice !== null && (!is_numeric((string) $wholesalePrice) || (float) $wholesalePrice <= 0)) {
    json_response([
        'success' => false,
        'message' => 'Wholesale price must be greater than zero when provided.',
    ], 422);
}

if (!is_numeric((string) $targetStock) || (float) $targetStock <= 0) {
    json_response([
        'success' => false,
        'message' => 'Target stock must be greater than zero.',
    ], 422);
}

$sellingPrice = (float) $sellingPrice;
$wholesalePrice = $wholesalePrice !== null ? (float) $wholesalePrice : null;
$targetStock = (float) $targetStock;
$supplierId = find_or_create_supplier_id($supplier);

$itemStatement = db()->prepare(
    'SELECT id, name, category, supplier, barcode, price, wholesale_price, target_stock, is_archived, is_deleted,
            cost_per_selling_unit, cost_per_purchase_unit, selling_unit, purchase_unit
     FROM products
     WHERE id = :id
     LIMIT 1'
);
$itemStatement->execute(['id' => $id]);

$existingItem = $itemStatement->fetch();
if (!$existingItem) {
    json_response([
        'success' => false,
        'message' => 'Product not found.',
    ], 404);
}

if ((bool) $existingItem['is_deleted'] || (bool) $existingItem['is_archived']) {
    json_response([
        'success' => false,
        'message' => 'Archived products must be restored before editing.',
    ], 409);
}

// A product has to earn something, as it does when it is added. A price that is
// already below cost - receiving raises the cost and leaves the price alone - is
// left as it is, so renaming such a product still works; it is only refused once
// the price itself is touched. The Products page flags those either way.
$unitCost = round((float) $existingItem['cost_per_selling_unit'], 2);
$storedPrice = round((float) $existingItem['price'], 2);
if ($unitCost > 0 && $sellingPrice <= $unitCost && round($sellingPrice, 2) !== $storedPrice) {
    json_response([
        'success' => false,
        'message' => sprintf(
            'Retail price must be higher than the cost of ₱%s per %s, so each sale earns something.',
            number_format($unitCost, 2),
            (string) $existingItem['selling_unit']
        ),
    ], 422);
}

$purchaseCost = round((float) $existingItem['cost_per_purchase_unit'], 2);
$storedWholesale = $existingItem['wholesale_price'] === null ? null : round((float) $existingItem['wholesale_price'], 2);
if ($wholesalePrice !== null && $purchaseCost > 0 && $wholesalePrice <= $purchaseCost && round($wholesalePrice, 2) !== $storedWholesale) {
    json_response([
        'success' => false,
        'message' => sprintf(
            'Wholesale price must be higher than the cost of ₱%s per %s, so each sale earns something.',
            number_format($purchaseCost, 2),
            (string) $existingItem['purchase_unit']
        ),
    ], 422);
}

$duplicateNameStatement = db()->prepare(
    'SELECT id
     FROM products
     WHERE LOWER(name) = LOWER(:name)
       AND id <> :id
     LIMIT 1'
);
$duplicateNameStatement->execute([
    'name' => $name,
    'id' => $id,
]);

if ($duplicateNameStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Product name already exists.',
    ], 409);
}

if ($barcode !== '') {
    $duplicateBarcodeStatement = db()->prepare(
        'SELECT id
         FROM products
         WHERE barcode = :barcode
           AND id <> :id
         LIMIT 1'
    );
    $duplicateBarcodeStatement->execute([
        'barcode' => $barcode,
        'id' => $id,
    ]);

    if ($duplicateBarcodeStatement->fetch()) {
        json_response([
            'success' => false,
            'message' => 'Barcode already exists.',
        ], 409);
    }
}

$statement = db()->prepare(
    'UPDATE products
     SET name = :name,
         category = :category,
         supplier_id = :supplier_id,
         supplier = :supplier,
         barcode = :barcode,
         price = :price,
         wholesale_price = :wholesale_price,
         target_stock = :target_stock
     WHERE id = :id'
);

$statement->execute([
    'name' => $name,
    'category' => $category,
    'supplier_id' => $supplierId,
    'supplier' => $supplier,
    'barcode' => $barcode === '' ? null : $barcode,
    'price' => number_format($sellingPrice, 2, '.', ''),
    'wholesale_price' => $wholesalePrice !== null ? number_format($wholesalePrice, 2, '.', '') : null,
    'target_stock' => number_format($targetStock, 2, '.', ''),
    'id' => $id,
]);

log_activity(
    $user,
    'products',
    'UPDATE',
    'Updated product',
    $name,
    json_encode($existingItem, JSON_UNESCAPED_UNICODE),
    json_encode([
        'id' => $id,
        'name' => $name,
        'category' => $category,
        'supplier' => $supplier,
        'barcode' => $barcode === '' ? null : $barcode,
        'price' => number_format($sellingPrice, 2, '.', ''),
        'wholesale_price' => $wholesalePrice !== null ? number_format($wholesalePrice, 2, '.', '') : null,
        'target_stock' => number_format($targetStock, 2, '.', ''),
    ], JSON_UNESCAPED_UNICODE)
);

json_response([
    'success' => true,
    'message' => 'Product updated successfully.',
]);
