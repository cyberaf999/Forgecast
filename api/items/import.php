<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/import_helpers.php';
require_once __DIR__ . '/../stock_history/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('admin');

try {
    $file = product_import_uploaded_file();
    $pdo = db();
    $pdo->beginTransaction();
    $result = product_import_validate($pdo, product_import_parse_csv($file['path']), true);
    if (!$result['valid']) {
        $pdo->rollBack();
        json_response([
            'success' => false,
            'message' => 'The CSV is no longer valid. Review the errors and preview it again.',
            'file_errors' => $result['file_errors'],
            'summary' => $result['summary'],
            'rows' => $result['rows'],
        ], 422);
    }

    $insert = $pdo->prepare(
        'INSERT INTO products (
            product_code, name, category, purchase_unit, cost_per_purchase_unit, selling_unit,
            units_per_purchase, cost_per_selling_unit, critical_stock_level, price, wholesale_price, stock,
            target_stock, supplier_id, supplier, barcode, is_active
        ) VALUES (
            :product_code, :name, :category, :purchase_unit, :cost_per_purchase_unit, :selling_unit,
            :units_per_purchase, :cost_per_selling_unit, 0, :price, :wholesale_price, :stock,
            :target_stock, :supplier_id, :supplier, :barcode, 1
        )'
    );

    $referenceNo = 'CSV-' . date('Ymd-His') . '-' . strtoupper(bin2hex(random_bytes(2)));
    $openingStockEntries = 0;
    foreach ($result['normalized_rows'] as $row) {
        $productCode = product_import_generate_code($pdo);
        $insert->execute([
            'product_code' => $productCode,
            'name' => $row['name'],
            'category' => $row['category'],
            'purchase_unit' => $row['purchase_unit'],
            'cost_per_purchase_unit' => number_format($row['cost_per_purchase_unit'], 2, '.', ''),
            'selling_unit' => $row['selling_unit'],
            'units_per_purchase' => number_format($row['units_per_purchase'], 2, '.', ''),
            'cost_per_selling_unit' => number_format($row['cost_per_selling_unit'], 2, '.', ''),
            'price' => number_format($row['price'], 2, '.', ''),
            'wholesale_price' => $row['wholesale_price'] !== null ? number_format($row['wholesale_price'], 2, '.', '') : null,
            'stock' => number_format($row['stock'], 2, '.', ''),
            'target_stock' => number_format($row['target_stock'], 2, '.', ''),
            'supplier_id' => $row['supplier_id'],
            'supplier' => $row['supplier'],
            'barcode' => $row['barcode'],
        ]);
        $productId = (int) $pdo->lastInsertId();

        if ($row['stock'] > 0) {
            $openingStockEntries++;
            log_stock_history([
                'product_id' => $productId,
                'product_code' => $productCode,
                'product_name' => $row['name'],
                'movement_type' => 'STOCK_IN',
                'reference_type' => 'CSV_IMPORT',
                'reference_no' => $referenceNo,
                'quantity_change' => $row['stock'],
                'stock_before' => 0,
                'stock_after' => $row['stock'],
                'unit' => $row['selling_unit'],
                'remarks' => 'Opening balance from product CSV import',
                'created_by' => (int) $user['id'],
            ]);
        }
    }

    $importedCount = count($result['normalized_rows']);
    log_activity(
        $user,
        'products',
        'IMPORT',
        'Imported products from CSV',
        $file['name'],
        null,
        json_encode([
            'reference_no' => $referenceNo,
            'products_imported' => $importedCount,
            'opening_stock_entries' => $openingStockEntries,
        ], JSON_UNESCAPED_UNICODE)
    );
    $pdo->commit();

    json_response([
        'success' => true,
        'message' => $importedCount . ' product(s) imported successfully.',
        'imported_count' => $importedCount,
        'opening_stock_entries' => $openingStockEntries,
        'reference_no' => $referenceNo,
    ]);
} catch (InvalidArgumentException $exception) {
    if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
} catch (Throwable $exception) {
    if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
    error_log('FORGECAST product import error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => 'Product import failed. No products were saved.'], 500);
}
