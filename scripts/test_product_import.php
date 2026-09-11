<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli') exit(1);
require_once __DIR__ . '/../api/products/import_helpers.php';

function import_assert(bool $condition, string $message): void
{
    if (!$condition) throw new RuntimeException($message);
}

function import_fixture(array $rows, ?array $headers = null, bool $bom = false): string
{
    $path = tempnam(sys_get_temp_dir(), 'forgecast-import-');
    $stream = fopen($path, 'wb');
    if ($bom) fwrite($stream, "\xEF\xBB\xBF");
    fputcsv($stream, $headers ?? product_import_headers(), ',', '"', '');
    foreach ($rows as $row) fputcsv($stream, $row, ',', '"', '');
    fclose($stream);
    return $path;
}

$pdo = new PDO('sqlite::memory:');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
$pdo->exec('CREATE TABLE inventory_options (option_type TEXT, name TEXT, is_active INTEGER)');
$pdo->exec('CREATE TABLE suppliers (id INTEGER PRIMARY KEY, name TEXT, is_active INTEGER, is_archived INTEGER, is_deleted INTEGER)');
$pdo->exec('CREATE TABLE products (name TEXT, barcode TEXT, is_deleted INTEGER)');
$pdo->exec('CREATE TABLE store_settings (id INTEGER PRIMARY KEY, block_overstock INTEGER)');
$pdo->exec("INSERT INTO inventory_options VALUES ('category', 'Hand Tools', 1), ('unit', 'Box', 1), ('unit', 'Piece', 1)");
$pdo->exec("INSERT INTO suppliers VALUES (1, 'ABC Supply', 1, 0, 0)");
$pdo->exec("INSERT INTO products VALUES ('Existing Product', 'EX-100', 0)");
$pdo->exec('INSERT INTO store_settings VALUES (1, 1)');

$validRow = ['Hammer, Heavy', 'hand tools', 'abc supply', '', 'box', '1200', 'piece', '12', '125', '', '120', '5'];
$validPath = import_fixture([$validRow], null, true);
$validParsed = product_import_parse_csv($validPath);
$valid = product_import_validate($pdo, $validParsed);
import_assert($valid['valid'] === true, 'A BOM CSV with canonical references and a quoted comma must be valid.');
import_assert($valid['normalized_rows'][0]['name'] === 'Hammer, Heavy', 'Quoted comma must remain in the product name.');
import_assert($valid['normalized_rows'][0]['category'] === 'Hand Tools', 'References must use the canonical stored name.');
import_assert(abs($valid['normalized_rows'][0]['stock'] - 60.0) < 0.0001, 'Purchase-unit opening stock must be converted to selling units.');
import_assert(abs($valid['normalized_rows'][0]['cost_per_selling_unit'] - 100.0) < 0.0001, 'Selling-unit cost must be derived from conversion.');
import_assert($valid['normalized_rows'][0]['wholesale_price'] === null, 'Blank wholesale price must remain optional.');
unlink($validPath);

$readableTemplateRow = $validRow;
$readableTemplateRow[9] = '115';
$readableTemplatePath = import_fixture([
    ['# Instructions are ignored by the importer.'],
    ['# SAMPLE ONLY', 'Hand Tools', 'ABC Supply', '', 'Box', '1200', 'Piece', '12', '125', '115', '120', '5'],
    $readableTemplateRow,
], product_import_template_headers(), true);
$readableTemplate = product_import_validate($pdo, product_import_parse_csv($readableTemplatePath));
import_assert($readableTemplate['valid'] === true, 'Readable template headers and ignored instruction rows must be supported.');
import_assert(abs((float) $readableTemplate['normalized_rows'][0]['wholesale_price'] - 115.0) < 0.0001, 'Optional wholesale price must be imported when provided.');
unlink($readableTemplatePath);

$legacyHeaders = ['name', 'category', 'supplier', 'barcode', 'purchase_unit', 'cost_per_purchase_unit', 'selling_unit', 'units_per_purchase', 'price', 'target_stock', 'initial_stock_purchase_units'];
$legacyRow = ['Legacy Template Product', 'hand tools', 'abc supply', '', 'box', '1200', 'piece', '12', '125', '120', '5'];
$legacyPath = import_fixture([$legacyRow], $legacyHeaders);
$legacy = product_import_validate($pdo, product_import_parse_csv($legacyPath));
import_assert($legacy['valid'] === true, 'Legacy templates using the price header must remain valid.');
unlink($legacyPath);

$duplicatePath = import_fixture([$validRow, $validRow]);
$duplicates = product_import_validate($pdo, product_import_parse_csv($duplicatePath));
import_assert($duplicates['valid'] === false, 'Duplicate rows must invalidate the whole file.');
import_assert($duplicates['summary']['duplicates'] === 1, 'The duplicate row must be counted.');
unlink($duplicatePath);

$existingBarcode = $validRow;
$existingBarcode[0] = 'New Product';
$existingBarcode[3] = 'EX-100';
$barcodePath = import_fixture([$existingBarcode]);
$barcode = product_import_validate($pdo, product_import_parse_csv($barcodePath));
import_assert($barcode['valid'] === false && $barcode['summary']['duplicates'] === 1, 'Existing barcode must invalidate the file.');
unlink($barcodePath);

$badNumeric = $validRow;
$badNumeric[0] = 'Bad Quantity';
$badNumeric[5] = '-1';
$badNumeric[11] = '20';
$badNumeric[10] = '10';
$numericPath = import_fixture([$badNumeric]);
$numeric = product_import_validate($pdo, product_import_parse_csv($numericPath));
import_assert($numeric['valid'] === false, 'Negative cost and opening stock over target must invalidate the row.');
import_assert(count($numeric['rows'][0]['errors']) >= 2, 'A row must report all applicable validation errors.');
unlink($numericPath);

$badHeaders = product_import_headers();
$badHeaders[0] = 'unknown_name';
$headerPath = import_fixture([], $badHeaders);
$header = product_import_parse_csv($headerPath);
import_assert(count($header['file_errors']) >= 2, 'Missing and unknown headers must be reported.');
unlink($headerPath);

$columnPath = import_fixture([array_slice($validRow, 0, 5)]);
$column = product_import_validate($pdo, product_import_parse_csv($columnPath));
import_assert($column['valid'] === false, 'A row with the wrong column count must invalidate the file.');
unlink($columnPath);

$malformedPath = tempnam(sys_get_temp_dir(), 'forgecast-import-');
file_put_contents($malformedPath, implode(',', product_import_headers()) . "\n\"Unclosed product,Hand Tools,ABC Supply");
$malformed = product_import_parse_csv($malformedPath);
import_assert($malformed['rows'] === [] && $malformed['file_errors'] !== [], 'An unclosed quoted value must be rejected as malformed CSV.');
unlink($malformedPath);

$rowLimitPath = import_fixture(array_fill(0, PRODUCT_IMPORT_MAX_ROWS + 1, $validRow));
$rowLimit = product_import_parse_csv($rowLimitPath);
import_assert($rowLimit['rows'] === [] && $rowLimit['file_errors'] !== [], 'Files over 1,000 rows must be rejected.');
unlink($rowLimitPath);

echo "Product import tests passed.\n";
