<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/import_helpers.php';

require_method('GET');
require_auth('manager');

$stream = fopen('php://temp', 'w+');
$references = product_import_reference_maps(db());
$categories = array_values($references['categories']);
$suppliers = array_values($references['suppliers']);
$units = array_values($references['units']);
$exampleCategory = (string) ($categories[0] ?? 'Hardware');
$exampleSupplier = (string) ($suppliers[0]['name'] ?? 'ABC Hardware Supply');
$exampleUnit = (string) ($units[0] ?? 'Piece');

$instructionRow = array_fill(0, count(product_import_template_headers()), '');
$instructionRow[0] = '# Replace the sample row with your products. Rows beginning with # are ignored during import.';
$sampleRow = [
    '# SAMPLE ONLY - Replace with your product name',
    $exampleCategory,
    $exampleSupplier,
    '',
    $exampleUnit,
    '50.00',
    $exampleUnit,
    '1',
    '65.00',
    '60.00',
    '100',
    '0',
];

fputcsv($stream, product_import_template_headers(), ',', '"', '');
fputcsv($stream, $instructionRow, ',', '"', '');
fputcsv($stream, $sampleRow, ',', '"', '');
rewind($stream);
$csv = stream_get_contents($stream);
fclose($stream);

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="FORGECAST_Product_Import_Template.csv"');
header('Cache-Control: no-store');
echo "\xEF\xBB\xBF" . $csv;
