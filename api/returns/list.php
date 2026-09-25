<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../settings/helpers.php';

require_method('GET');
$user = require_auth('cashier');

$search = trim((string) ($_GET['search'] ?? ''));
$date = trim((string) ($_GET['date'] ?? ''));
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = max(1, min(100, (int) ($_GET['limit'] ?? 100)));

$where = ['r.cashier_id = :cashier_id'];
$params = ['cashier_id' => (int) $user['id']];

if ($date !== '') {
    $parsedDate = DateTime::createFromFormat('Y-m-d', $date);

    if (!$parsedDate || $parsedDate->format('Y-m-d') !== $date) {
        json_response([
            'success' => false,
            'message' => 'Please enter a valid return date.',
        ], 422);
    }

    $where[] = 'DATE(r.created_at) = :return_date';
    $params['return_date'] = $date;
}

if ($search !== '') {
    $where[] = '(r.return_no LIKE :search OR r.receipt_no LIKE :search)';
    $params['search'] = '%' . $search . '%';
}

try {
    $countStatement = db()->prepare(
        'SELECT COUNT(*)
         FROM `returns` r
         WHERE ' . implode(' AND ', $where)
    );
    $countStatement->execute($params);
    $total = (int) $countStatement->fetchColumn();
    $totalPages = max(1, (int) ceil($total / $limit));
    $page = min($page, $totalPages);
    $offset = ($page - 1) * $limit;

    $returnsStatement = db()->prepare(
        'SELECT r.id, r.return_no, r.receipt_no, r.total_return_amount, r.refund_method, r.created_at, COALESCE(u.full_name, u.username, "Cashier") AS cashier_name,
                COUNT(ri.id) AS total_items
         FROM `returns` r
         LEFT JOIN users u ON u.id = r.cashier_id
         LEFT JOIN return_items ri ON ri.return_id = r.id
         WHERE ' . implode(' AND ', $where) . '
         GROUP BY r.id, r.return_no, r.receipt_no, r.total_return_amount, r.refund_method, r.created_at, u.full_name, u.username
         ORDER BY r.created_at DESC, r.id DESC
         LIMIT ' . $limit . ' OFFSET ' . $offset
    );
    $returnsStatement->execute($params);
    $returns = $returnsStatement->fetchAll();

    $itemsStatement = db()->prepare(
        'SELECT product_code, product_name, quantity, selling_unit, selling_price, subtotal, reason, return_to_stock
         FROM return_items
         WHERE return_id = :return_id
         ORDER BY id ASC'
    );

    $transactions = [];
    foreach ($returns as $return) {
        $itemsStatement->execute(['return_id' => (int) $return['id']]);
        $items = array_map(static function (array $item): array {
            return [
                'product_code' => $item['product_code'],
                'product_name' => $item['product_name'],
                'quantity' => number_format((float) $item['quantity'], 2, '.', ''),
                'selling_unit' => $item['selling_unit'],
                'selling_price' => number_format((float) $item['selling_price'], 2, '.', ''),
                'subtotal' => number_format((float) $item['subtotal'], 2, '.', ''),
                'reason' => $item['reason'],
                'return_to_stock' => (bool) $item['return_to_stock'],
            ];
        }, $itemsStatement->fetchAll());

        $transactions[] = [
            'return_id' => (int) $return['id'],
            'return_no' => $return['return_no'],
            'receipt_no' => $return['receipt_no'],
            'returned_at' => $return['created_at'],
            'cashier_name' => $return['cashier_name'] ?: 'Cashier',
            'items' => $items,
            'total_items' => (int) $return['total_items'],
            'total_return_amount' => number_format((float) $return['total_return_amount'], 2, '.', ''),
            'refund_method' => $return['refund_method'],
            'refund_method_label' => payment_method_label((string) $return['refund_method']),
        ];
    }

    json_response([
        'success' => true,
        'returns' => $transactions,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => $total,
            'total_pages' => $totalPages,
        ],
    ]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    json_response([
        'success' => false,
        'message' => 'Failed to load returns.',
    ], 500);
}
