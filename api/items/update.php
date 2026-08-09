<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
require_auth('admin');


function ensure_supplier_id(string $supplier): int
{
    $statement = db()->prepare('SELECT id FROM suppliers WHERE LOWER(name) = LOWER(:name) LIMIT 1');
    $statement->execute(['name' => $supplier]);
    $existing = $statement->fetch();

    if ($existing) {
        return (int) $existing['id'];
    }

    $insert = db()->prepare('INSERT INTO suppliers (name) VALUES (:name)');
    $insert->execute(['name' => $supplier]);

    return (int) db()->lastInsertId();
}

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$name = trim((string) ($data['name'] ?? ''));
$category = trim((string) ($data['category'] ?? ''));
$supplier = trim((string) ($data['supplier'] ?? ''));
$barcode = trim((string) ($data['barcode'] ?? ''));
$sellingPrice = $data['price'] ?? null;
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
        'message' => 'Selling price must be greater than zero.',
    ], 422);
}

if (!is_numeric((string) $targetStock) || (float) $targetStock <= 0) {
    json_response([
        'success' => false,
        'message' => 'Target stock must be greater than zero.',
    ], 422);
}

$sellingPrice = (float) $sellingPrice;
$targetStock = (float) $targetStock;
$supplierId = ensure_supplier_id($supplier);

$itemStatement = db()->prepare(
    'SELECT id
     FROM products
     WHERE id = :id
     LIMIT 1'
);
$itemStatement->execute(['id' => $id]);

if (!$itemStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Product not found.',
    ], 404);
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
    'target_stock' => number_format($targetStock, 2, '.', ''),
    'id' => $id,
]);

json_response([
    'success' => true,
    'message' => 'Product updated successfully.',
]);
