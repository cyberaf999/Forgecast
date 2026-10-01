<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_method('GET');
require_auth('manager');

$search = trim((string) ($_GET['search'] ?? ''));
$status = strtoupper(trim((string) ($_GET['status'] ?? '')));
$startDate = po_date($_GET['start_date'] ?? '', 'Start date', false);
$endDate = po_date($_GET['end_date'] ?? '', 'End date', false);
if ($startDate && $endDate && $startDate > $endDate) {
    json_response(['success' => false, 'message' => 'Start date cannot be later than end date.'], 422);
}

$where = [];
$params = [];
if ($search !== '') {
    $where[] = '(po.po_number LIKE :search OR po.supplier_name LIKE :search)';
    $params['search'] = '%' . $search . '%';
}
$allowed = ['DRAFT', 'ORDERED', 'PARTIALLY_RECEIVED', 'RECEIVED', 'CLOSED', 'CANCELLED'];
if (in_array($status, $allowed, true)) {
    $where[] = 'po.status = :status';
    $params['status'] = $status;
}
if ($startDate) { $where[] = 'po.order_date >= :start_date'; $params['start_date'] = $startDate; }
if ($endDate) { $where[] = 'po.order_date <= :end_date'; $params['end_date'] = $endDate; }
$whereSql = $where ? 'WHERE ' . implode(' AND ', $where) : '';

try {
    $summary = db()->query(
        'SELECT COUNT(*) AS total,
                SUM(status = "DRAFT") AS draft,
                SUM(status = "ORDERED") AS ordered,
                SUM(status = "PARTIALLY_RECEIVED") AS partially_received,
                SUM(status = "RECEIVED") AS received,
                SUM(status = "CLOSED") AS closed,
                SUM(status IN ("ORDERED", "PARTIALLY_RECEIVED", "RECEIVED", "CLOSED")) AS submitted,
                -- A closed order was still bought: what arrived was paid for, so its
                -- value counts. Only a cancelled one bought nothing.
                COALESCE(SUM(CASE WHEN status <> "CANCELLED" THEN total_order_cost ELSE 0 END), 0) AS total_value
         FROM purchase_orders'
    )->fetch() ?: [];
    $statement = db()->prepare(
        'SELECT po.*,
                COALESCE(SUM(poi.received_quantity), 0) AS received_quantity,
                COALESCE(SUM(poi.ordered_quantity), 0) AS ordered_quantity,
                COALESCE(SUM(GREATEST(poi.ordered_quantity - poi.received_quantity, 0)), 0) AS remaining_quantity,
                COALESCE(AVG(CASE WHEN poi.ordered_quantity > 0 THEN LEAST(poi.received_quantity / poi.ordered_quantity, 1) ELSE 0 END) * 100, 0) AS progress_percent,
                COALESCE(u.full_name, u.username, "System") AS created_by_name
         FROM purchase_orders po
         LEFT JOIN purchase_order_items poi ON poi.purchase_order_id = po.id
         LEFT JOIN users u ON u.id = po.created_by
         ' . $whereSql . '
         GROUP BY po.id
         ORDER BY po.order_date DESC, po.id DESC'
    );
    $statement->execute($params);
    $orders = array_map(static fn(array $row): array => [
        'id' => (int) $row['id'], 'po_number' => $row['po_number'],
        'supplier_id' => (int) $row['supplier_id'], 'supplier_name' => $row['supplier_name'],
        'order_date' => $row['order_date'], 'expected_date' => $row['expected_date'], 'status' => $row['status'],
        'total_items' => (int) $row['total_items'], 'total_order_cost' => number_format((float) $row['total_order_cost'], 2, '.', ''),
        'ordered_quantity' => number_format((float) $row['ordered_quantity'], 2, '.', ''),
        'received_quantity' => number_format((float) $row['received_quantity'], 2, '.', ''),
        'remaining_quantity' => number_format((float) $row['remaining_quantity'], 2, '.', ''),
        'progress_percent' => number_format((float) $row['progress_percent'], 2, '.', ''),
        'created_by_name' => $row['created_by_name'], 'created_at' => $row['created_at'],
    ], $statement->fetchAll());
    json_response(['success' => true, 'orders' => $orders, 'summary' => [
        'total' => (int) ($summary['total'] ?? 0),
        'draft' => (int) ($summary['draft'] ?? 0),
        'ordered' => (int) ($summary['ordered'] ?? 0),
        'partially_received' => (int) ($summary['partially_received'] ?? 0),
        'received' => (int) ($summary['received'] ?? 0),
        'submitted' => (int) ($summary['submitted'] ?? 0),
        'total_value' => number_format((float) ($summary['total_value'] ?? 0), 2, '.', ''),
    ]]);
} catch (Throwable $exception) {
    server_error($exception, 'Unable to load purchase orders.');
}
