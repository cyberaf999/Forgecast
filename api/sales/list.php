<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
$user = require_auth('cashier');

$search = trim((string) ($_GET['search'] ?? ''));
$date = trim((string) ($_GET['date'] ?? ''));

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
    $where[] = 's.receipt_no LIKE :search';
    $params['search'] = '%' . $search . '%';
}

try {
    $salesStatement = db()->prepare(
        'SELECT s.id, s.receipt_no, s.total_amount, s.cash_received, s.change_amount, s.sale_date, u.full_name, u.username
         FROM sales s
         LEFT JOIN users u ON u.id = s.cashier_id
         WHERE ' . implode(' AND ', $where) . '
         ORDER BY s.sale_date DESC, s.id DESC
         LIMIT 100'
    );
    $salesStatement->execute($params);
    $sales = $salesStatement->fetchAll();

    $itemsStatement = db()->prepare(
        'SELECT product_code, product_name, quantity, selling_unit, selling_price, subtotal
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
                'selling_unit' => $item['selling_unit'],
                'selling_price' => number_format((float) $item['selling_price'], 2, '.', ''),
                'subtotal' => number_format((float) $item['subtotal'], 2, '.', ''),
            ];
        }, $itemsStatement->fetchAll());

        $transactions[] = [
            'sale_id' => (int) $sale['id'],
            'receipt_no' => $sale['receipt_no'],
            'sold_at' => $sale['sale_date'],
            'cashier_name' => $sale['full_name'] ?: ($sale['username'] ?: 'Cashier'),
            'items' => $items,
            'total_items' => count($items),
            'total_amount' => number_format((float) $sale['total_amount'], 2, '.', ''),
            'cash_received' => number_format((float) $sale['cash_received'], 2, '.', ''),
            'change_amount' => number_format((float) $sale['change_amount'], 2, '.', ''),
        ];
    }

    json_response([
        'success' => true,
        'transactions' => $transactions,
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response([
        'success' => false,
        'message' => 'Failed to load transactions.',
    ], 500);
}
