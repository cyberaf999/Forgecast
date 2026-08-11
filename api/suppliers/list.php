<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

try {
    $statement = db()->query(
        'SELECT
            s.id,
            s.name,
            s.contact_person,
            s.contact_number,
            s.email,
            s.address,
            s.notes,
            s.is_active,
            COUNT(DISTINCT i.id) AS product_count,
            GROUP_CONCAT(DISTINCT i.name ORDER BY i.name SEPARATOR ", ") AS products
         FROM suppliers s
         LEFT JOIN products i ON (i.supplier_id = s.id OR (i.supplier_id IS NULL AND LOWER(i.supplier) = LOWER(s.name)))
            AND i.is_deleted = 0
            AND i.is_archived = 0
         WHERE s.is_deleted = 0
           AND s.is_archived = 0
         GROUP BY s.id
         ORDER BY s.name ASC'
    );

    $suppliers = array_map(static function (array $supplier): array {
        return [
            'id' => (int) $supplier['id'],
            'name' => $supplier['name'],
            'contact_person' => $supplier['contact_person'] ?: '',
            'contact_number' => $supplier['contact_number'] ?: '',
            'email' => $supplier['email'] ?: '',
            'address' => $supplier['address'] ?: '',
            'notes' => $supplier['notes'] ?: '',
            'is_active' => (int) $supplier['is_active'] === 1,
            'product_count' => (int) $supplier['product_count'],
            'products' => $supplier['products'] ?: '',
        ];
    }, $statement->fetchAll());

    json_response([
        'success' => true,
        'suppliers' => $suppliers,
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response([
        'success' => false,
        'message' => 'Failed to load suppliers.',
    ], 500);
}
