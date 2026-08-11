<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('admin');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$action = (string) ($data['action'] ?? '');

if ($id <= 0 || !in_array($action, ['archive', 'delete'], true)) {
    json_response([
        'success' => false,
        'message' => 'Invalid product action.',
    ], 422);
}

$itemStatement = db()->prepare(
    'SELECT id, name, is_archived, is_deleted
     FROM products
     WHERE id = :id
     LIMIT 1'
);
$itemStatement->execute(['id' => $id]);
$item = $itemStatement->fetch();

if (!$item || (bool) $item['is_deleted']) {
    json_response([
        'success' => false,
        'message' => 'Product not found.',
    ], 404);
}

if ($action === 'archive') {
    if ((bool) $item['is_archived']) {
        json_response([
            'success' => false,
            'message' => 'Product is already archived.',
        ], 409);
    }

    $statement = db()->prepare(
        'UPDATE products
         SET is_archived = 1,
             archived_at = NOW()
         WHERE id = :id'
    );
    $statement->execute(['id' => $id]);

    log_activity($user, 'products', 'ARCHIVE', 'Archived product', (string) $item['name'], json_encode($item, JSON_UNESCAPED_UNICODE));

    json_response([
        'success' => true,
        'message' => 'Product archived successfully.',
    ]);
}

$statement = db()->prepare(
    'UPDATE products
     SET is_deleted = 1,
         deleted_at = NOW()
     WHERE id = :id'
);
$statement->execute(['id' => $id]);

log_activity($user, 'products', 'DELETE', 'Deleted product', (string) $item['name'], json_encode($item, JSON_UNESCAPED_UNICODE));

json_response([
    'success' => true,
    'message' => 'Product deleted successfully.',
]);
