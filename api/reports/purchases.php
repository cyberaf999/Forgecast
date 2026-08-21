<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

$startDate = trim((string) ($_GET['start_date'] ?? date('Y-m-d')));
$endDate = trim((string) ($_GET['end_date'] ?? $startDate));
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = min(100, max(5, (int) ($_GET['limit'] ?? 10)));
$showAll = filter_var($_GET['all'] ?? false, FILTER_VALIDATE_BOOLEAN);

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
    $summaryStatement = db()->prepare(
        'SELECT
            COALESCE(SUM(total_purchase_cost), 0) AS total_purchase_cost,
            COUNT(id) AS purchase_records,
            COALESCE(SUM(stock_added), 0) AS stock_added,
            COUNT(DISTINCT supplier) AS suppliers
         FROM purchases
         WHERE purchase_date BETWEEN :start_date AND :end_date'
    );
    $summaryStatement->execute([
        'start_date' => $startDate,
        'end_date' => $endDate,
    ]);
    $summary = $summaryStatement->fetch() ?: [];
    $totalRecords = (int) ($summary['purchase_records'] ?? 0);
    $totalPages = $showAll ? 1 : max(1, (int) ceil($totalRecords / $limit));
    $page = $showAll ? 1 : min($page, $totalPages);
    $offset = $showAll ? 0 : ($page - 1) * $limit;
    $limitSql = $showAll ? '' : ' LIMIT ' . $limit . ' OFFSET ' . $offset;

    $purchasesStatement = db()->prepare(
        'SELECT
            p.id,
            p.purchase_date,
            p.reference_no,
            p.supplier,
            p.quantity_purchased,
            p.purchase_unit,
            p.cost_per_purchase_unit,
            p.selling_price,
            p.units_per_purchase,
            p.stock_added,
            p.total_purchase_cost,
            p.notes,
            i.product_code,
            i.name AS product_name,
            i.selling_unit,
            COALESCE(u.full_name, u.username, "Admin") AS encoded_by
         FROM purchases p
         LEFT JOIN products i ON i.id = p.product_id
         LEFT JOIN users u ON u.id = p.created_by
         WHERE p.purchase_date BETWEEN :start_date AND :end_date
         ORDER BY p.purchase_date DESC, p.id DESC' . $limitSql
    );
    $purchasesStatement->execute([
        'start_date' => $startDate,
        'end_date' => $endDate,
    ]);

    $rows = array_map(static function (array $purchase): array {
        return [
            'purchase_id' => (int) $purchase['id'],
            'purchase_date' => $purchase['purchase_date'],
            'product_code' => $purchase['product_code'] ?: '-',
            'product_name' => $purchase['product_name'] ?: 'Deleted product',
            'supplier' => $purchase['supplier'],
            'invoice_no' => $purchase['reference_no'] ?: '-',
            'quantity_purchased' => number_format((float) $purchase['quantity_purchased'], 2, '.', ''),
            'purchase_unit' => $purchase['purchase_unit'],
            'cost_per_purchase_unit' => number_format((float) $purchase['cost_per_purchase_unit'], 2, '.', ''),
            'selling_price' => number_format((float) $purchase['selling_price'], 2, '.', ''),
            'units_per_purchase' => number_format((float) $purchase['units_per_purchase'], 2, '.', ''),
            'stock_added' => number_format((float) $purchase['stock_added'], 2, '.', ''),
            'selling_unit' => $purchase['selling_unit'] ?: '',
            'total_purchase_cost' => number_format((float) $purchase['total_purchase_cost'], 2, '.', ''),
            'encoded_by' => $purchase['encoded_by'] ?: 'Admin',
            'notes' => $purchase['notes'] ?: '',
        ];
    }, $purchasesStatement->fetchAll());

    json_response([
        'success' => true,
        'summary' => [
            'total_purchase_cost' => number_format((float) ($summary['total_purchase_cost'] ?? 0), 2, '.', ''),
            'purchase_records' => (int) ($summary['purchase_records'] ?? 0),
            'stock_added' => number_format((float) ($summary['stock_added'] ?? 0), 2, '.', ''),
            'suppliers' => (int) ($summary['suppliers'] ?? 0),
        ],
        'purchases' => $rows,
        'pagination' => ['page' => $page, 'limit' => $showAll ? $totalRecords : $limit, 'total_records' => $totalRecords, 'total_pages' => $totalPages],
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response([
        'success' => false,
        'message' => 'Failed to load purchase report.',
    ], 500);
}
