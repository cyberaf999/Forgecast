<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('manager');

$id = (int) ($_GET['id'] ?? 0);

if ($id <= 0) {
    json_response(['success' => false, 'message' => 'Choose a customer.'], 422);
}

try {
    $customerStatement = db()->prepare(
        'SELECT id, name, customer_type, contact_person, contact_number, email, address, notes, is_archived
         FROM customers WHERE id = :id LIMIT 1'
    );
    $customerStatement->execute(['id' => $id]);
    $customer = $customerStatement->fetch();

    if (!$customer) {
        json_response(['success' => false, 'message' => 'Customer not found.'], 404);
    }

    $salesStatement = db()->prepare(
        'SELECT s.id, s.receipt_no, s.sale_date, s.total_amount,
                COALESCE(u.full_name, u.username, "Cashier") AS cashier_name,
                (SELECT COUNT(*) FROM sale_items si WHERE si.sale_id = s.id) AS item_count
         FROM sales s
         LEFT JOIN users u ON u.id = s.cashier_id
         WHERE s.customer_id = :id
         ORDER BY s.sale_date DESC, s.id DESC
         LIMIT 100'
    );
    $salesStatement->execute(['id' => $id]);

    $sales = array_map(static function (array $row): array {
        return [
            'sale_id' => (int) $row['id'],
            'receipt_no' => (string) $row['receipt_no'],
            'sold_at' => (string) $row['sale_date'],
            'total_amount' => number_format((float) $row['total_amount'], 2, '.', ''),
            'item_count' => (int) $row['item_count'],
            'cashier_name' => (string) $row['cashier_name'],
        ];
    }, $salesStatement->fetchAll());

    json_response([
        'success' => true,
        'customer' => customer_payload($customer),
        'sales' => $sales,
    ]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    json_response(['success' => false, 'message' => 'Failed to load purchase history.'], 500);
}
