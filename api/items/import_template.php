<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/import_helpers.php';

require_method('GET');
require_auth('admin');

$stream = fopen('php://temp', 'w+');
fputcsv($stream, product_import_headers(), ',', '"', '');
rewind($stream);
$csv = stream_get_contents($stream);
fclose($stream);

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="FORGECAST_Product_Import_Template.csv"');
header('Cache-Control: no-store');
echo "\xEF\xBB\xBF" . $csv;
