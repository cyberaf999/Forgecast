<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../settings/helpers.php';

require_method('GET');
require_auth('manager');

$startDate = trim((string) ($_GET['start_date'] ?? date('Y-m-d')));
$endDate = trim((string) ($_GET['end_date'] ?? $startDate));
$search = trim((string) ($_GET['search'] ?? ''));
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

$where = ['DATE(r.created_at) BETWEEN :start_date AND :end_date'];
$params = [
    'start_date' => $startDate,
    'end_date' => $endDate,
];

if ($search !== '') {
    $where[] = '(r.return_no LIKE :search OR r.receipt_no LIKE :search OR ri.product_name LIKE :search OR ri.product_code LIKE :search OR COALESCE(u.full_name, u.username, "Cashier") LIKE :search)';
    $params['search'] = '%' . $search . '%';
}

try {
    $whereSql = implode(' AND ', $where);

    $summaryStatement = db()->prepare(
        'SELECT
            COALESCE(SUM(ri.subtotal), 0) AS total_return_amount,
            COUNT(DISTINCT r.id) AS return_records,
            COALESCE(SUM(ri.stock_quantity), 0) AS items_returned,
            COALESCE(SUM(CASE WHEN ri.return_to_stock = 1 THEN ri.stock_quantity ELSE 0 END), 0) AS returned_to_stock
         FROM `returns` r
         INNER JOIN return_items ri ON ri.return_id = r.id
         LEFT JOIN users u ON u.id = r.cashier_id
         WHERE ' . $whereSql
    );
    $summaryStatement->execute($params);
    $summary = $summaryStatement->fetch() ?: [];

    $countStatement = db()->prepare(
        'SELECT COUNT(*)
         FROM `returns` r
         INNER JOIN return_items ri ON ri.return_id = r.id
         LEFT JOIN users u ON u.id = r.cashier_id
         WHERE ' . $whereSql
    );
    $countStatement->execute($params);
    $totalRecords = (int) $countStatement->fetchColumn();
    $totalPages = $showAll ? 1 : max(1, (int) ceil($totalRecords / $limit));
    $page = $showAll ? 1 : min($page, $totalPages);
    $offset = $showAll ? 0 : ($page - 1) * $limit;
    $limitSql = $showAll ? '' : ' LIMIT ' . $limit . ' OFFSET ' . $offset;

    $returnsStatement = db()->prepare(
        'SELECT
            r.id AS return_id,
            r.return_no,
            r.receipt_no,
            r.created_at,
            r.refund_method,
            COALESCE(u.full_name, u.username, "Cashier") AS cashier_name,
            ri.product_code,
            ri.product_name,
            ri.quantity,
            ri.selling_unit,
            ri.selling_price,
            ri.subtotal,
            ri.reason,
            ri.return_to_stock
         FROM `returns` r
         INNER JOIN return_items ri ON ri.return_id = r.id
         LEFT JOIN users u ON u.id = r.cashier_id
         WHERE ' . $whereSql . '
         ORDER BY r.created_at DESC, r.id DESC, ri.id ASC' . $limitSql
    );
    $returnsStatement->execute($params);

    $rows = array_map(static function (array $return): array {
        return [
            'return_id' => (int) $return['return_id'],
            'return_no' => $return['return_no'],
            'receipt_no' => $return['receipt_no'],
            'returned_at' => $return['created_at'],
            'cashier_name' => $return['cashier_name'] ?: 'Cashier',
            'refund_method' => $return['refund_method'],
            'refund_method_label' => payment_method_label((string) $return['refund_method']),
            'product_code' => $return['product_code'],
            'product_name' => $return['product_name'],
            'quantity' => number_format((float) $return['quantity'], 2, '.', ''),
            'selling_unit' => $return['selling_unit'] ?: '',
            'selling_price' => number_format((float) $return['selling_price'], 2, '.', ''),
            'subtotal' => number_format((float) $return['subtotal'], 2, '.', ''),
            'reason' => $return['reason'],
            'return_to_stock' => (bool) $return['return_to_stock'],
        ];
    }, $returnsStatement->fetchAll());

    json_response([
        'success' => true,
        'summary' => [
            'total_return_amount' => number_format((float) ($summary['total_return_amount'] ?? 0), 2, '.', ''),
            'return_records' => (int) ($summary['return_records'] ?? 0),
            'items_returned' => number_format((float) ($summary['items_returned'] ?? 0), 2, '.', ''),
            'returned_to_stock' => number_format((float) ($summary['returned_to_stock'] ?? 0), 2, '.', ''),
        ],
        'returns' => $rows,
        'pagination' => ['page' => $page, 'limit' => $showAll ? $totalRecords : $limit, 'total_records' => $totalRecords, 'total_pages' => $totalPages],
    ]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    json_response([
        'success' => false,
        'message' => 'Failed to load return report.',
    ], 500);
}
