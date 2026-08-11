<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('cashier');

$search = trim((string) ($_GET['search'] ?? ''));

if ($search === '') {
    json_response([
        'success' => true,
        'receipts' => [],
    ]);
}

try {
    $statement = db()->prepare(
        'SELECT s.id, s.receipt_no, s.total_amount, s.sale_date, COALESCE(u.full_name, u.username, "Cashier") AS cashier_name
         FROM sales s
         LEFT JOIN users u ON u.id = s.cashier_id
         WHERE s.receipt_no LIKE :search
         ORDER BY s.sale_date DESC, s.id DESC
         LIMIT 8'
    );
    $statement->execute(['search' => '%' . $search . '%']);

    $receipts = array_map(static function (array $row): array {
        return [
            'sale_id' => (int) $row['id'],
            'receipt_no' => $row['receipt_no'],
            'sold_at' => $row['sale_date'],
            'cashier_name' => $row['cashier_name'] ?: 'Cashier',
            'total_amount' => number_format((float) $row['total_amount'], 2, '.', ''),
        ];
    }, $statement->fetchAll());

    json_response([
        'success' => true,
        'receipts' => $receipts,
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response([
        'success' => false,
        'message' => 'Failed to load receipt suggestions.',
    ], 500);
}
