<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('admin');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$action = (string) ($data['action'] ?? '');

if ($id <= 0 || !in_array($action, ['activate', 'deactivate', 'archive', 'restore', 'delete'], true)) {
    json_response([
        'success' => false,
        'message' => 'Invalid product action.',
    ], 422);
}

$itemStatement = db()->prepare(
    'SELECT id, name, is_active, is_archived, is_deleted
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

if ($action === 'activate') {
    if ((bool) $item['is_archived']) {
        json_response(['success' => false, 'message' => 'Unarchive the product before activating it.'], 409);
    }
    if ((bool) $item['is_active']) {
        json_response(['success' => false, 'message' => 'Product is already active.'], 409);
    }

    $statement = db()->prepare('UPDATE products SET is_active = 1 WHERE id = :id');
    $statement->execute(['id' => $id]);
    log_activity($user, 'products', 'UPDATE', 'Activated product', (string) $item['name'], json_encode($item, JSON_UNESCAPED_UNICODE), json_encode(['is_active' => true, 'is_archived' => false], JSON_UNESCAPED_UNICODE));
    json_response(['success' => true, 'message' => 'Product activated successfully.']);
}

if ($action === 'deactivate') {
    if ((bool) $item['is_archived']) {
        json_response(['success' => false, 'message' => 'Archived products cannot be deactivated.'], 409);
    }
    if (!(bool) $item['is_active']) {
        json_response(['success' => false, 'message' => 'Product is already inactive.'], 409);
    }

    $statement = db()->prepare('UPDATE products SET is_active = 0 WHERE id = :id');
    $statement->execute(['id' => $id]);
    log_activity($user, 'products', 'UPDATE', 'Deactivated product', (string) $item['name'], json_encode($item, JSON_UNESCAPED_UNICODE), json_encode(['is_active' => false, 'is_archived' => false], JSON_UNESCAPED_UNICODE));
    json_response(['success' => true, 'message' => 'Product deactivated successfully.']);
}

if ($action === 'archive') {
    if ((bool) $item['is_archived']) {
        json_response([
            'success' => false,
            'message' => 'Product is already archived.',
        ], 409);
    }

    if ((bool) $item['is_active']) {
        json_response([
            'success' => false,
            'message' => 'Deactivate the product before archiving it.',
        ], 409);
    }

    $statement = db()->prepare(
        'UPDATE products
         SET is_active = 0,
             is_archived = 1,
             archived_at = NOW()
         WHERE id = :id'
    );
    $statement->execute(['id' => $id]);

    log_activity($user, 'products', 'ARCHIVE', 'Archived product', (string) $item['name'], json_encode($item, JSON_UNESCAPED_UNICODE), json_encode(['is_active' => false, 'is_archived' => true], JSON_UNESCAPED_UNICODE));

    json_response([
        'success' => true,
        'message' => 'Product archived successfully.',
    ]);
}

if ($action === 'restore') {
    if (!(bool) $item['is_archived']) {
        json_response(['success' => false, 'message' => 'Product is not archived.'], 409);
    }

    $statement = db()->prepare(
        'UPDATE products
         SET is_active = 0,
             is_archived = 0,
             archived_at = NULL
         WHERE id = :id'
    );
    $statement->execute(['id' => $id]);
    log_activity($user, 'products', 'RESTORE', 'Unarchived product', (string) $item['name'], json_encode($item, JSON_UNESCAPED_UNICODE), json_encode(['is_active' => false, 'is_archived' => false], JSON_UNESCAPED_UNICODE));
    json_response(['success' => true, 'message' => 'Product restored as inactive.']);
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
