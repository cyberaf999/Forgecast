<?php

declare(strict_types=1);

const PRODUCT_IMPORT_MAX_BYTES = 5242880;
const PRODUCT_IMPORT_MAX_ROWS = 1000;

function product_import_headers(): array
{
    return [
        'name',
        'category',
        'supplier',
        'barcode',
        'purchase_unit',
        'cost_per_purchase_unit',
        'selling_unit',
        'units_per_purchase',
        'retail_price',
        'wholesale_price',
        'target_stock',
        'initial_stock_purchase_units',
    ];
}

function product_import_template_headers(): array
{
    return [
        'Product Name',
        'Category',
        'Supplier',
        'Barcode (Optional)',
        'Purchase Unit',
        'Purchase Cost',
        'Selling Unit',
        'Units per Purchase Unit',
        'Retail Price',
        'Wholesale Price (Optional)',
        'Target Stock',
        'Opening Stock (Purchase Units)',
    ];
}

function product_import_required_headers(): array
{
    return [
        'name',
        'category',
        'supplier',
        'purchase_unit',
        'cost_per_purchase_unit',
        'selling_unit',
        'units_per_purchase',
        'retail_price',
        'target_stock',
    ];
}

function product_import_key(string $value): string
{
    $value = trim($value);
    return function_exists('mb_strtolower') ? mb_strtolower($value, 'UTF-8') : strtolower($value);
}

function product_import_header_key(string $value): string
{
    $value = preg_replace('/\s*\(optional\)\s*/i', ' ', trim($value)) ?? trim($value);
    $value = product_import_key($value);
    $value = preg_replace('/[^a-z0-9]+/', '_', $value) ?? $value;
    $value = trim($value, '_');

    return [
        'product' => 'name',
        'product_name' => 'name',
        'purchase_cost' => 'cost_per_purchase_unit',
        'cost_price' => 'cost_per_purchase_unit',
        'units_per_purchase_unit' => 'units_per_purchase',
        'conversion' => 'units_per_purchase',
        'price' => 'retail_price',
        'selling_price' => 'retail_price',
        'opening_stock' => 'initial_stock_purchase_units',
        'initial_stock' => 'initial_stock_purchase_units',
        'opening_stock_purchase_units' => 'initial_stock_purchase_units',
    ][$value] ?? $value;
}

function product_import_uploaded_file(): array
{
    $file = $_FILES['file'] ?? null;
    if (!is_array($file)) {
        throw new InvalidArgumentException('Select a CSV file first.');
    }

    $error = (int) ($file['error'] ?? UPLOAD_ERR_NO_FILE);
    if ($error !== UPLOAD_ERR_OK) {
        $message = $error === UPLOAD_ERR_INI_SIZE || $error === UPLOAD_ERR_FORM_SIZE
            ? 'The CSV file is larger than 5 MB.'
            : 'The CSV file could not be uploaded.';
        throw new InvalidArgumentException($message);
    }

    $name = trim((string) ($file['name'] ?? ''));
    $path = (string) ($file['tmp_name'] ?? '');
    $size = (int) ($file['size'] ?? 0);
    if ($name === '' || $path === '' || !is_uploaded_file($path)) {
        throw new InvalidArgumentException('The uploaded CSV file is invalid.');
    }
    if (strtolower((string) pathinfo($name, PATHINFO_EXTENSION)) !== 'csv') {
        throw new InvalidArgumentException('Only .csv files are allowed.');
    }
    if ($size <= 0) {
        throw new InvalidArgumentException('The CSV file is empty.');
    }
    if ($size > PRODUCT_IMPORT_MAX_BYTES) {
        throw new InvalidArgumentException('The CSV file is larger than 5 MB.');
    }

    $sample = file_get_contents($path, false, null, 0, min($size, 8192));
    if ($sample === false || str_contains($sample, "\0")) {
        throw new InvalidArgumentException('The uploaded file is not a valid text CSV.');
    }

    return ['name' => basename($name), 'path' => $path, 'size' => $size];
}

function product_import_parse_csv(string $path): array
{
    $contents = file_get_contents($path);
    if ($contents === false) {
        throw new RuntimeException('Unable to read the CSV file.');
    }
    if (function_exists('mb_check_encoding') && !mb_check_encoding($contents, 'UTF-8')) {
        return ['rows' => [], 'file_errors' => ['The CSV file must use UTF-8 encoding.']];
    }
    if (product_import_has_unclosed_quote($contents)) {
        return ['rows' => [], 'file_errors' => ['The CSV contains an unclosed quoted value.']];
    }

    $handle = fopen($path, 'rb');
    if ($handle === false) {
        throw new RuntimeException('Unable to read the CSV file.');
    }

    try {
        $header = fgetcsv($handle, 0, ',', '"', '');
        if (!is_array($header)) {
            return ['rows' => [], 'file_errors' => ['The CSV file has no header row.']];
        }

        $header = array_map(static fn ($value): string => trim((string) $value), $header);
        if (isset($header[0])) {
            $header[0] = preg_replace('/^\xEF\xBB\xBF/', '', $header[0]) ?? $header[0];
        }
        $header = array_map(static fn ($value): string => product_import_header_key($value), $header);

        $knownHeaders = product_import_headers();
        $requiredHeaders = product_import_required_headers();
        $missing = array_values(array_diff($requiredHeaders, $header));
        $unknown = array_values(array_diff($header, $knownHeaders));
        $headerCounts = array_count_values($header);
        $duplicates = array_keys(array_filter($headerCounts, static fn (int $count): bool => $count > 1));
        $fileErrors = [];
        if ($missing !== []) {
            $fileErrors[] = 'Missing column(s): ' . implode(', ', $missing) . '.';
        }
        if ($unknown !== []) {
            $unknownNames = array_values(array_filter($unknown, static fn ($value): bool => $value !== ''));
            $fileErrors[] = $unknownNames === []
                ? 'The CSV contains a blank column name.'
                : 'Unknown column(s): ' . implode(', ', $unknownNames) . '.';
        }
        if ($duplicates !== []) {
            $fileErrors[] = 'Duplicate column(s): ' . implode(', ', $duplicates) . '.';
        }
        if ($fileErrors !== []) {
            return ['rows' => [], 'file_errors' => array_values(array_unique($fileErrors))];
        }

        $rows = [];
        $line = 1;
        while (($values = fgetcsv($handle, 0, ',', '"', '')) !== false) {
            $line++;
            if (count($values) === 1 && trim((string) $values[0]) === '') {
                continue;
            }
            if (str_starts_with(trim((string) ($values[0] ?? '')), '#')) {
                continue;
            }
            if (count($rows) >= PRODUCT_IMPORT_MAX_ROWS) {
                return ['rows' => [], 'file_errors' => ['The CSV file exceeds the 1,000 product row limit.']];
            }
            if (count($values) !== count($header)) {
                $rows[] = ['row_number' => $line, 'data' => [], 'parse_error' => 'Column count does not match the header.'];
                continue;
            }

            $data = [];
            foreach ($header as $index => $column) {
                $value = trim((string) ($values[$index] ?? ''));
                $data[$column] = $value;
            }
            $rows[] = ['row_number' => $line, 'data' => $data, 'parse_error' => null];
        }

        if ($rows === []) {
            return ['rows' => [], 'file_errors' => ['The CSV file has no product rows.']];
        }

        return ['rows' => $rows, 'file_errors' => []];
    } finally {
        fclose($handle);
    }
}

function product_import_has_unclosed_quote(string $contents): bool
{
    $insideQuotes = false;
    $length = strlen($contents);
    for ($index = 0; $index < $length; $index++) {
        if ($contents[$index] !== '"') continue;
        if ($insideQuotes && $index + 1 < $length && $contents[$index + 1] === '"') {
            $index++;
            continue;
        }
        $insideQuotes = !$insideQuotes;
    }
    return $insideQuotes;
}

function product_import_reference_maps(PDO $pdo): array
{
    $options = ['category' => [], 'unit' => []];
    $statement = $pdo->query("SELECT option_type, name FROM inventory_options WHERE is_active = 1 AND option_type IN ('category', 'unit')");
    foreach ($statement->fetchAll() as $row) {
        $type = (string) $row['option_type'];
        $name = (string) $row['name'];
        $options[$type][product_import_key($name)] = $name;
    }

    $suppliers = [];
    $statement = $pdo->query('SELECT id, name FROM suppliers WHERE is_active = 1 AND is_archived = 0 AND is_deleted = 0');
    foreach ($statement->fetchAll() as $row) {
        $name = (string) $row['name'];
        $suppliers[product_import_key($name)] = ['id' => (int) $row['id'], 'name' => $name];
    }

    return ['categories' => $options['category'], 'units' => $options['unit'], 'suppliers' => $suppliers];
}

function product_import_existing_products(PDO $pdo, bool $lockRows = false): array
{
    $names = [];
    $barcodes = [];
    $statement = $pdo->query('SELECT name, barcode, is_deleted FROM products' . ($lockRows ? ' FOR UPDATE' : ''));
    foreach ($statement->fetchAll() as $row) {
        if ((int) $row['is_deleted'] === 0) {
            $names[product_import_key((string) $row['name'])] = true;
        }
        $barcode = trim((string) ($row['barcode'] ?? ''));
        if ($barcode !== '') {
            $barcodes[product_import_key($barcode)] = true;
        }
    }
    return ['names' => $names, 'barcodes' => $barcodes];
}

function product_import_validate(PDO $pdo, array $parsed, bool $lockProducts = false): array
{
    $fileErrors = $parsed['file_errors'] ?? [];
    if ($fileErrors !== []) {
        return [
            'valid' => false,
            'file_errors' => $fileErrors,
            'rows' => [],
            'normalized_rows' => [],
            'summary' => ['total' => 0, 'valid' => 0, 'invalid' => 0, 'duplicates' => 0],
        ];
    }

    $references = product_import_reference_maps($pdo);
    $existing = product_import_existing_products($pdo, $lockProducts);
    $settingStatement = $pdo->query('SELECT block_overstock FROM store_settings WHERE id = 1 LIMIT 1');
    $blockOverstock = (bool) $settingStatement->fetchColumn();
    $seenNames = [];
    $seenBarcodes = [];
    $previewRows = [];
    $normalizedRows = [];
    $duplicateRows = 0;

    foreach ($parsed['rows'] as $sourceRow) {
        $data = $sourceRow['data'] ?? [];
        $errors = [];
        $isDuplicate = false;
        if (!empty($sourceRow['parse_error'])) {
            $errors[] = (string) $sourceRow['parse_error'];
        }

        $name = trim((string) ($data['name'] ?? ''));
        $categoryInput = trim((string) ($data['category'] ?? ''));
        $supplierInput = trim((string) ($data['supplier'] ?? ''));
        $barcode = trim((string) ($data['barcode'] ?? ''));
        $purchaseUnitInput = trim((string) ($data['purchase_unit'] ?? ''));
        $sellingUnitInput = trim((string) ($data['selling_unit'] ?? ''));

        foreach (['Product name' => $name, 'Category' => $categoryInput, 'Supplier' => $supplierInput, 'Purchase unit' => $purchaseUnitInput, 'Selling unit' => $sellingUnitInput] as $field => $value) {
            if ($value === '') {
                $errors[] = $field . ' is required.';
            } elseif (function_exists('mb_check_encoding') && !mb_check_encoding($value, 'UTF-8')) {
                $errors[] = $field . ' must use UTF-8 text.';
            }
        }
        if (strlen($name) > 150) $errors[] = 'name must not exceed 150 characters.';
        if (strlen($barcode) > 80) $errors[] = 'barcode must not exceed 80 characters.';

        $category = $references['categories'][product_import_key($categoryInput)] ?? null;
        $supplier = $references['suppliers'][product_import_key($supplierInput)] ?? null;
        $purchaseUnit = $references['units'][product_import_key($purchaseUnitInput)] ?? null;
        $sellingUnit = $references['units'][product_import_key($sellingUnitInput)] ?? null;
        if ($categoryInput !== '' && $category === null) $errors[] = 'Category does not exist or is inactive.';
        if ($supplierInput !== '' && $supplier === null) $errors[] = 'Supplier does not exist or is inactive.';
        if ($purchaseUnitInput !== '' && $purchaseUnit === null) $errors[] = 'Purchase unit does not exist or is inactive.';
        if ($sellingUnitInput !== '' && $sellingUnit === null) $errors[] = 'Selling unit does not exist or is inactive.';

        $numeric = [];
        foreach (['cost_per_purchase_unit' => 'Purchase cost', 'units_per_purchase' => 'Units per purchase unit', 'retail_price' => 'Retail price', 'target_stock' => 'Target stock'] as $field => $label) {
            $raw = trim((string) ($data[$field] ?? ''));
            if ($raw === '' || !is_numeric($raw) || !is_finite((float) $raw) || (float) $raw <= 0) {
                $errors[] = $label . ' must be greater than zero.';
            } else {
                $numeric[$field] = (float) $raw;
            }
        }
        $wholesaleRaw = trim((string) ($data['wholesale_price'] ?? ''));
        if ($wholesaleRaw === '') {
            $numeric['wholesale_price'] = null;
        } elseif (!is_numeric($wholesaleRaw) || !is_finite((float) $wholesaleRaw) || (float) $wholesaleRaw <= 0) {
            $errors[] = 'Wholesale price must be greater than zero when provided.';
        } else {
            $numeric['wholesale_price'] = (float) $wholesaleRaw;
        }
        // The rules the Add Product form applies, row by row: a product has to
        // earn something, and selling in a different unit needs a different unit.
        if (isset($numeric['cost_per_purchase_unit'], $numeric['units_per_purchase'], $numeric['retail_price'])) {
            $unitCost = round($numeric['cost_per_purchase_unit'] / $numeric['units_per_purchase'], 2);
            if ($numeric['retail_price'] <= $unitCost) {
                $errors[] = sprintf('Retail price must be higher than the cost of ₱%s per %s.', number_format($unitCost, 2), $sellingUnitInput);
            }
        }
        if (isset($numeric['cost_per_purchase_unit']) && ($numeric['wholesale_price'] ?? null) !== null
            && $numeric['wholesale_price'] <= round($numeric['cost_per_purchase_unit'], 2)) {
            $errors[] = sprintf('Wholesale price must be higher than the cost of ₱%s per %s.', number_format($numeric['cost_per_purchase_unit'], 2), $purchaseUnitInput);
        }
        if ($purchaseUnitInput !== '' && product_import_key($purchaseUnitInput) === product_import_key($sellingUnitInput)
            && isset($numeric['units_per_purchase']) && $numeric['units_per_purchase'] != 1.0) {
            $errors[] = sprintf('Selling unit must be different from %s, or one purchase unit must be one selling unit.', $purchaseUnitInput);
        }

        $initialRaw = trim((string) ($data['initial_stock_purchase_units'] ?? ''));
        if ($initialRaw === '') {
            $numeric['initial_stock_purchase_units'] = 0.0;
        } elseif (!is_numeric($initialRaw) || !is_finite((float) $initialRaw) || (float) $initialRaw < 0) {
            $errors[] = 'Opening stock must be zero or greater.';
        } else {
            $numeric['initial_stock_purchase_units'] = (float) $initialRaw;
        }

        $nameKey = product_import_key($name);
        if ($name !== '' && (isset($existing['names'][$nameKey]) || isset($seenNames[$nameKey]))) {
            $errors[] = 'Product name already exists.';
            $isDuplicate = true;
        }
        if ($name !== '') $seenNames[$nameKey] = true;

        if ($barcode !== '') {
            $barcodeKey = product_import_key($barcode);
            if (isset($existing['barcodes'][$barcodeKey]) || isset($seenBarcodes[$barcodeKey])) {
                $errors[] = 'Barcode already exists.';
                $isDuplicate = true;
            }
            $seenBarcodes[$barcodeKey] = true;
        }

        $stock = isset($numeric['initial_stock_purchase_units'], $numeric['units_per_purchase'])
            ? $numeric['initial_stock_purchase_units'] * $numeric['units_per_purchase']
            : 0.0;
        if ($blockOverstock && isset($numeric['target_stock']) && $stock > $numeric['target_stock']) {
            $errors[] = 'Initial stock exceeds target stock while overstock blocking is enabled.';
        }

        $errors = array_values(array_unique($errors));
        if ($isDuplicate) $duplicateRows++;
        $previewRows[] = [
            'row_number' => (int) $sourceRow['row_number'],
            'name' => $name,
            'category' => $categoryInput,
            'supplier' => $supplierInput,
            'retail_price' => $numeric['retail_price'] ?? null,
            'initial_stock' => $stock,
            'selling_unit' => $sellingUnitInput,
            'errors' => $errors,
            'duplicate' => $isDuplicate,
        ];

        if ($errors === []) {
            $normalizedRows[] = [
                'row_number' => (int) $sourceRow['row_number'],
                'name' => $name,
                'category' => $category,
                'supplier_id' => (int) $supplier['id'],
                'supplier' => (string) $supplier['name'],
                'barcode' => $barcode === '' ? null : $barcode,
                'purchase_unit' => $purchaseUnit,
                'cost_per_purchase_unit' => $numeric['cost_per_purchase_unit'],
                'selling_unit' => $sellingUnit,
                'units_per_purchase' => $numeric['units_per_purchase'],
                'cost_per_selling_unit' => $numeric['cost_per_purchase_unit'] / $numeric['units_per_purchase'],
                'price' => $numeric['retail_price'],
                'wholesale_price' => $numeric['wholesale_price'],
                'target_stock' => $numeric['target_stock'],
                'stock' => $stock,
            ];
        }
    }

    $total = count($previewRows);
    $valid = count($normalizedRows);
    return [
        'valid' => $total > 0 && $valid === $total,
        'file_errors' => [],
        'rows' => $previewRows,
        'normalized_rows' => $normalizedRows,
        'summary' => ['total' => $total, 'valid' => $valid, 'invalid' => $total - $valid, 'duplicates' => $duplicateRows],
    ];
}

function product_import_generate_code(PDO $pdo): string
{
    $statement = $pdo->prepare('SELECT 1 FROM products WHERE product_code = :code LIMIT 1');
    for ($attempt = 0; $attempt < 20; $attempt++) {
        $code = 'PRD-' . strtoupper(bin2hex(random_bytes(4)));
        $statement->execute(['code' => $code]);
        if (!$statement->fetchColumn()) return $code;
    }
    throw new RuntimeException('Unable to generate a unique product code.');
}
