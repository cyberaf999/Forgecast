<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_method('GET');
require_auth('admin');
$search = trim((string) ($_GET['search'] ?? ''));
$where = 'WHERE pb.purchase_order_id IS NOT NULL';
$params = [];
if ($search !== '') {
    $where .= ' AND (pb.receipt_no LIKE :search OR po.po_number LIKE :search OR pb.supplier LIKE :search OR pb.invoice_no LIKE :search)';
    $params['search'] = '%' . $search . '%';
}
try {
    $statement = db()->prepare(
        'SELECT pb.id, pb.receipt_no, pb.purchase_order_id, pb.purchase_date AS received_date,
                pb.invoice_no AS supplier_reference, pb.supplier, pb.notes, pb.total_items,
                pb.total_purchase_cost, pb.created_at, po.po_number,
                COALESCE(u.full_name, u.username, "System") AS received_by_name,
                COALESCE(SUM(p.stock_added), 0) AS total_stock_added
         FROM purchase_batches pb
         INNER JOIN purchase_orders po ON po.id = pb.purchase_order_id
         LEFT JOIN purchases p ON p.batch_id = pb.id
         LEFT JOIN users u ON u.id = pb.created_by
         ' . $where . '
         GROUP BY pb.id
         ORDER BY pb.purchase_date DESC, pb.id DESC'
    );
    $statement->execute($params);
    $receipts = array_map(static fn(array $row): array => [
        'id' => (int) $row['id'], 'receipt_no' => $row['receipt_no'],
        'purchase_order_id' => (int) $row['purchase_order_id'], 'po_number' => $row['po_number'],
        'received_date' => $row['received_date'], 'supplier_reference' => $row['supplier_reference'] ?: '',
        'supplier' => $row['supplier'] ?: '', 'notes' => $row['notes'] ?: '',
        'total_items' => (int) $row['total_items'],
        'total_purchase_cost' => number_format((float) $row['total_purchase_cost'], 2, '.', ''),
        'total_stock_added' => number_format((float) $row['total_stock_added'], 2, '.', ''),
        'received_by_name' => $row['received_by_name'], 'created_at' => $row['created_at'],
    ], $statement->fetchAll());
    json_response(['success' => true, 'receipts' => $receipts]);
} catch (Throwable $exception) {
    server_error($exception, 'Unable to load stock receiving history.');
}

