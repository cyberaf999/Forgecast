<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/import_helpers.php';

require_method('GET');
require_auth('manager');

// A real product code from this shop, so the sample row is one that would actually
// import rather than one the person has to decode first.
$example = db()->query(
    'SELECT product_code, price FROM products
      WHERE is_active = 1 AND is_archived = 0 AND is_deleted = 0
      ORDER BY id LIMIT 1'
)->fetch();
$exampleCode = (string) ($example['product_code'] ?? 'PRD-000001');
$examplePrice = number_format((float) ($example['price'] ?? 12), 2, '.', '');
$yesterday = (new DateTimeImmutable('yesterday', new DateTimeZone('Asia/Manila')))->format('Y-m-d');

$stream = fopen('php://temp', 'w+');
fputcsv($stream, sale_import_template_headers());

$blank = array_fill(0, count(sale_import_template_headers()), '');
$note = $blank;
$note[0] = '# One row per line of a sale. Rows sharing a Receipt No are one sale. Rows beginning with # are ignored.';
fputcsv($stream, $note);

$note = $blank;
$note[0] = '# These are sales that already happened, so stock is not changed. Dates must be in the past.';
fputcsv($stream, $note);

$note = $blank;
$note[0] = '# Customer Name is for wholesale only. Sale Discount belongs to the whole receipt, not the line.';
fputcsv($stream, $note);

// Two lines of one receipt, so the grouping is visible rather than described.
fputcsv($stream, ['# SAMPLE-0001', $yesterday, $exampleCode, '2', $examplePrice, 'retail', 'cash', '', '']);
fputcsv($stream, ['# SAMPLE-0001', $yesterday, $exampleCode, '1', $examplePrice, 'retail', 'cash', '', '']);

rewind($stream);
$csv = (string) stream_get_contents($stream);
fclose($stream);

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="forgecast-sales-import-template.csv"');
header('Content-Length: ' . strlen($csv));
echo $csv;
