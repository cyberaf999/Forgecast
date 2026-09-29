<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('manager');

try {
    // Archived customers are included so the manager page can filter and
    // restore them; the cashier search endpoint never returns them.
    $statement = db()->query(
        'SELECT
            c.id,
            c.name,
            c.customer_type,
            c.contact_person,
            c.contact_number,
            c.email,
            c.address,
            c.notes,
            c.is_archived,
            COUNT(s.id) AS sale_count,
            COALESCE(SUM(s.total_amount), 0) AS total_purchases,
            MAX(s.sale_date) AS last_purchase_at
         FROM customers c
         LEFT JOIN sales s ON s.customer_id = c.id
         GROUP BY c.id
         ORDER BY c.is_archived ASC, c.name ASC'
    );

    $customers = array_map(static function (array $row): array {
        return customer_payload($row) + [
            'sale_count' => (int) $row['sale_count'],
            'total_purchases' => number_format((float) $row['total_purchases'], 2, '.', ''),
            'last_purchase_at' => $row['last_purchase_at'] ?: null,
        ];
    }, $statement->fetchAll());

    json_response([
        'success' => true,
        'customers' => $customers,
    ]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    json_response([
        'success' => false,
        'message' => 'Failed to load customers.',
    ], 500);
}
