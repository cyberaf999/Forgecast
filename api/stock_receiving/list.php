<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('manager');

$search = trim((string) ($_GET['search'] ?? ''));
$supplierId = max(0, (int) ($_GET['supplier_id'] ?? 0));
$startDate = trim((string) ($_GET['start_date'] ?? ''));
$endDate = trim((string) ($_GET['end_date'] ?? ''));
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = min(100, max(5, (int) ($_GET['limit'] ?? 10)));
$showAll = filter_var($_GET['all'] ?? false, FILTER_VALIDATE_BOOLEAN);

foreach (['start date' => $startDate, 'end date' => $endDate] as $label => $value) {
    if ($value === '') {
        continue;
    }

    $date = DateTime::createFromFormat('Y-m-d', $value);
    if (!$date || $date->format('Y-m-d') !== $value) {
        json_response(['success' => false, 'message' => 'Please select a valid ' . $label . '.'], 422);
    }
}

if ($startDate !== '' && $endDate !== '' && $startDate > $endDate) {
    json_response(['success' => false, 'message' => 'Start date cannot be later than end date.'], 422);
}

$where = ['pb.purchase_order_id IS NOT NULL'];
$params = [];

if ($search !== '') {
    $where[] = '(pb.receipt_no LIKE :search OR po.po_number LIKE :search OR pb.supplier LIKE :search OR pb.invoice_no LIKE :search)';
    $params['search'] = '%' . $search . '%';
}

if ($supplierId > 0) {
    $where[] = 'pb.supplier_id = :supplier_id';
    $params['supplier_id'] = $supplierId;
}

if ($startDate !== '') {
    $where[] = 'pb.purchase_date >= :start_date';
    $params['start_date'] = $startDate;
}

if ($endDate !== '') {
    $where[] = 'pb.purchase_date <= :end_date';
    $params['end_date'] = $endDate;
}

$whereSql = 'WHERE ' . implode(' AND ', $where);
$purchaseTotalsJoin = 'LEFT JOIN (
    SELECT batch_id, COALESCE(SUM(stock_added), 0) AS total_stock_added
    FROM purchases
    GROUP BY batch_id
) purchase_totals ON purchase_totals.batch_id = pb.id';

try {
    $summaryStatement = db()->prepare(
        'SELECT COUNT(pb.id) AS receiving_records,
                COALESCE(SUM(pb.total_purchase_cost), 0) AS total_purchase_cost,
                COALESCE(SUM(purchase_totals.total_stock_added), 0) AS units_received,
                COUNT(DISTINCT COALESCE(CAST(pb.supplier_id AS CHAR), LOWER(pb.supplier))) AS supplier_count
         FROM purchase_batches pb
         INNER JOIN purchase_orders po ON po.id = pb.purchase_order_id
         ' . $purchaseTotalsJoin . '
         ' . $whereSql
    );
    $summaryStatement->execute($params);
    $summary = $summaryStatement->fetch() ?: [];

    $totalRecords = (int) ($summary['receiving_records'] ?? 0);
    $totalPages = $showAll ? 1 : max(1, (int) ceil($totalRecords / $limit));
    $page = $showAll ? 1 : min($page, $totalPages);
    $offset = $showAll ? 0 : ($page - 1) * $limit;
    $limitSql = $showAll ? '' : ' LIMIT ' . $limit . ' OFFSET ' . $offset;

    $statement = db()->prepare(
        'SELECT pb.id, pb.receipt_no, pb.purchase_order_id, pb.purchase_date AS received_date,
                pb.invoice_no AS supplier_reference, pb.supplier_id, pb.supplier, pb.notes, pb.total_items,
                pb.total_purchase_cost, pb.created_at, po.po_number,
                COALESCE(u.full_name, u.username, "System") AS received_by_name,
                COALESCE(purchase_totals.total_stock_added, 0) AS total_stock_added
         FROM purchase_batches pb
         INNER JOIN purchase_orders po ON po.id = pb.purchase_order_id
         ' . $purchaseTotalsJoin . '
         LEFT JOIN users u ON u.id = pb.created_by
         ' . $whereSql . '
         ORDER BY pb.purchase_date DESC, pb.id DESC' . $limitSql
    );
    $statement->execute($params);

    $receipts = array_map(static fn(array $row): array => [
        'id' => (int) $row['id'],
        'receipt_no' => $row['receipt_no'],
        'purchase_order_id' => (int) $row['purchase_order_id'],
        'po_number' => $row['po_number'],
        'received_date' => $row['received_date'],
        'supplier_reference' => $row['supplier_reference'] ?: '',
        'supplier_id' => $row['supplier_id'] !== null ? (int) $row['supplier_id'] : null,
        'supplier' => $row['supplier'] ?: '',
        'notes' => $row['notes'] ?: '',
        'total_items' => (int) $row['total_items'],
        'total_purchase_cost' => number_format((float) $row['total_purchase_cost'], 2, '.', ''),
        'total_stock_added' => number_format((float) $row['total_stock_added'], 2, '.', ''),
        'received_by_name' => $row['received_by_name'],
        'created_at' => $row['created_at'],
    ], $statement->fetchAll());

    $supplierStatement = db()->query(
        'SELECT pb.supplier_id AS id, COALESCE(s.name, pb.supplier) AS name
         FROM purchase_batches pb
         LEFT JOIN suppliers s ON s.id = pb.supplier_id
         WHERE pb.purchase_order_id IS NOT NULL
           AND (pb.supplier_id IS NOT NULL OR COALESCE(pb.supplier, "") <> "")
         GROUP BY pb.supplier_id, COALESCE(s.name, pb.supplier)
         ORDER BY name ASC'
    );
    $suppliers = array_map(static fn(array $supplier): array => [
        'id' => $supplier['id'] !== null ? (int) $supplier['id'] : null,
        'name' => (string) $supplier['name'],
    ], $supplierStatement->fetchAll());

    json_response([
        'success' => true,
        'summary' => [
            'total_purchase_cost' => number_format((float) ($summary['total_purchase_cost'] ?? 0), 2, '.', ''),
            'receiving_records' => $totalRecords,
            'units_received' => number_format((float) ($summary['units_received'] ?? 0), 2, '.', ''),
            'supplier_count' => (int) ($summary['supplier_count'] ?? 0),
        ],
        'receipts' => $receipts,
        'filters' => ['suppliers' => $suppliers],
        'pagination' => [
            'page' => $page,
            'limit' => $showAll ? $totalRecords : $limit,
            'total_records' => $totalRecords,
            'total_pages' => $totalPages,
        ],
    ]);
} catch (Throwable $exception) {
    server_error($exception, 'Unable to load purchase report.');
}
