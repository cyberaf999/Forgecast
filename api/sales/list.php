<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../settings/helpers.php';

require_method('GET');
$user = require_auth('cashier');

$search = trim((string) ($_GET['search'] ?? ''));
$date = trim((string) ($_GET['date'] ?? ''));
$mode = strtolower(trim((string) ($_GET['mode'] ?? 'all')));
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = max(1, min(100, (int) ($_GET['limit'] ?? 100)));

if (!in_array($mode, ['all', 'retail', 'wholesale'], true)) {
    json_response([
        'success' => false,
        'message' => 'Please select a valid sale type.',
    ], 422);
}

$where = ['s.cashier_id = :cashier_id'];
$params = ['cashier_id' => (int) $user['id']];

if ($date !== '') {
    $parsedDate = DateTime::createFromFormat('Y-m-d', $date);

    if (!$parsedDate || $parsedDate->format('Y-m-d') !== $date) {
        json_response([
            'success' => false,
            'message' => 'Please enter a valid transaction date.',
        ], 422);
    }

    $where[] = 'DATE(s.sale_date) = :sale_date';
    $params['sale_date'] = $date;
}

if ($search !== '') {
    $where[] = '(s.receipt_no LIKE :search OR c.name LIKE :search_customer)';
    $params['search'] = '%' . $search . '%';
    $params['search_customer'] = '%' . $search . '%';
}

if ($mode === 'wholesale') {
    $where[] = "EXISTS (SELECT 1 FROM sale_items mode_items WHERE mode_items.sale_id = s.id AND mode_items.sale_mode = 'wholesale')";
} elseif ($mode === 'retail') {
    $where[] = "NOT EXISTS (SELECT 1 FROM sale_items mode_items WHERE mode_items.sale_id = s.id AND mode_items.sale_mode = 'wholesale')";
}

try {
    $countStatement = db()->prepare(
        'SELECT COUNT(*)
         FROM sales s
         LEFT JOIN customers c ON c.id = s.customer_id
         WHERE ' . implode(' AND ', $where)
    );
    $countStatement->execute($params);
    $total = (int) $countStatement->fetchColumn();
    $totalPages = max(1, (int) ceil($total / $limit));
    $page = min($page, $totalPages);
    $offset = ($page - 1) * $limit;

    $salesStatement = db()->prepare(
        'SELECT s.id, s.receipt_no, s.subtotal_amount, s.discount_type, s.discount_value, s.discount_amount, s.discount_reason, s.total_amount, s.payment_method, s.payment_reference, s.cash_received, s.change_amount, s.sale_date, u.full_name, u.username, c.name AS customer_name
         FROM sales s
         LEFT JOIN users u ON u.id = s.cashier_id
         LEFT JOIN customers c ON c.id = s.customer_id
         WHERE ' . implode(' AND ', $where) . '
         ORDER BY s.sale_date DESC, s.id DESC
         LIMIT ' . $limit . ' OFFSET ' . $offset
    );
    $salesStatement->execute($params);
    $sales = $salesStatement->fetchAll();

    $itemsStatement = db()->prepare(
        'SELECT product_code, product_name, quantity, sale_mode, selling_unit, selling_price, subtotal, discount_amount, net_subtotal
         FROM sale_items
         WHERE sale_id = :sale_id
         ORDER BY id ASC'
    );

    $transactions = [];
    foreach ($sales as $sale) {
        $itemsStatement->execute(['sale_id' => (int) $sale['id']]);
        $items = array_map(static function (array $item): array {
            return [
                'product_code' => $item['product_code'],
                'product_name' => $item['product_name'],
                'quantity' => number_format((float) $item['quantity'], 2, '.', ''),
                'sale_mode' => $item['sale_mode'],
                'selling_unit' => $item['selling_unit'],
                'selling_price' => number_format((float) $item['selling_price'], 2, '.', ''),
                'subtotal' => number_format((float) $item['subtotal'], 2, '.', ''),
                'discount_amount' => number_format((float) $item['discount_amount'], 2, '.', ''),
                'net_subtotal' => number_format((float) $item['net_subtotal'], 2, '.', ''),
            ];
        }, $itemsStatement->fetchAll());
        $transactionMode = array_reduce(
            $items,
            static fn (string $current, array $item): string => $item['sale_mode'] === 'wholesale' ? 'wholesale' : $current,
            'retail'
        );

        $transactions[] = [
            'sale_id' => (int) $sale['id'],
            'receipt_no' => $sale['receipt_no'],
            'sold_at' => $sale['sale_date'],
            'cashier_name' => $sale['full_name'] ?: ($sale['username'] ?: 'Cashier'),
            'customer_name' => (string) ($sale['customer_name'] ?? ''),
            'items' => $items,
            'total_items' => count($items),
            'subtotal_amount' => number_format((float) $sale['subtotal_amount'], 2, '.', ''),
            'discount_type' => $sale['discount_type'],
            'discount_value' => number_format((float) $sale['discount_value'], 2, '.', ''),
            'discount_amount' => number_format((float) $sale['discount_amount'], 2, '.', ''),
            'discount_reason' => (string) ($sale['discount_reason'] ?? ''),
            'total_amount' => number_format((float) $sale['total_amount'], 2, '.', ''),
            'payment_method' => $sale['payment_method'],
            'payment_method_label' => payment_method_label((string) $sale['payment_method']),
            'payment_reference' => $sale['payment_reference'],
            'cash_received' => number_format((float) $sale['cash_received'], 2, '.', ''),
            'change_amount' => number_format((float) $sale['change_amount'], 2, '.', ''),
            'sale_mode' => $transactionMode,
        ];
    }

    json_response([
        'success' => true,
        'transactions' => $transactions,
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
        'message' => 'Failed to load transactions.',
    ], 500);
}
