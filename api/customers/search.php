<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('cashier');

$query = trim((string) ($_GET['q'] ?? ''));

// The counter only needs enough to pick the right person: name, phone and
// type. Email, address and notes stay in the manager workspace.
if (mb_strlen($query) < 2) {
    json_response(['success' => true, 'customers' => []]);
}

$digits = customer_phone_digits($query);

try {
    $conditions = ['c.name LIKE :name'];
    $params = ['name' => '%' . $query . '%'];

    if (strlen($digits) >= 3) {
        $conditions[] = "REGEXP_REPLACE(c.contact_number, '[^0-9]', '') LIKE :digits";
        $params['digits'] = '%' . $digits . '%';
    }

    $statement = db()->prepare(
        'SELECT c.id, c.name, c.contact_number, c.customer_type
         FROM customers c
         WHERE c.is_archived = 0
           AND (' . implode(' OR ', $conditions) . ')
         ORDER BY c.name ASC
         LIMIT 8'
    );
    $statement->execute($params);

    $customers = array_map(static function (array $row): array {
        return [
            'id' => (int) $row['id'],
            'name' => (string) $row['name'],
            'contact_number' => (string) ($row['contact_number'] ?? ''),
            'customer_type' => (string) $row['customer_type'],
        ];
    }, $statement->fetchAll());

    json_response(['success' => true, 'customers' => $customers]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    json_response(['success' => false, 'message' => 'Failed to search customers.'], 500);
}
