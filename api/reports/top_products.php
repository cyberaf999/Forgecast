<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

$startDate = trim((string) ($_GET['start_date'] ?? date('Y-m-d')));
$endDate = trim((string) ($_GET['end_date'] ?? $startDate));
$limit = max(1, min(10, (int) ($_GET['limit'] ?? 5)));

$start = DateTime::createFromFormat('Y-m-d', $startDate);
$end = DateTime::createFromFormat('Y-m-d', $endDate);

if (!$start || $start->format('Y-m-d') !== $startDate || !$end || $end->format('Y-m-d') !== $endDate) {
    json_response([
        'success' => false,
        'message' => 'Please select a valid date range.',
    ], 422);
}

if ($start > $end) {
    json_response([
        'success' => false,
        'message' => 'Start date cannot be later than end date.',
    ], 422);
}

try {
    $statement = db()->prepare(
        'SELECT
            si.product_id,
            si.product_code,
            si.product_name,
            si.selling_unit,
            COALESCE(SUM(si.quantity), 0) AS quantity_sold,
            COALESCE(SUM(si.subtotal), 0) AS total_sales
         FROM sale_items si
         INNER JOIN sales s ON s.id = si.sale_id
         WHERE DATE(s.sale_date) BETWEEN :start_date AND :end_date
         GROUP BY si.product_id, si.product_code, si.product_name, si.selling_unit
         ORDER BY quantity_sold DESC, total_sales DESC
         LIMIT ' . $limit
    );
    $statement->execute([
        'start_date' => $startDate,
        'end_date' => $endDate,
    ]);

    $products = array_map(static function (array $row): array {
        return [
            'product_id' => (int) $row['product_id'],
            'product_code' => $row['product_code'],
            'product_name' => $row['product_name'],
            'selling_unit' => $row['selling_unit'],
            'quantity_sold' => number_format((float) $row['quantity_sold'], 2, '.', ''),
            'total_sales' => number_format((float) $row['total_sales'], 2, '.', ''),
        ];
    }, $statement->fetchAll());

    json_response([
        'success' => true,
        'products' => $products,
    ]);
} catch (Throwable $exception) {
    json_response([
        'success' => false,
        'message' => 'Failed to load top products.',
        'error' => $exception->getMessage(),
    ], 500);
}
