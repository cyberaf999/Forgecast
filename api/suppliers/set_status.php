<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');

$data = request_data();
$id = (int) ($data['id'] ?? 0);
$action = trim((string) ($data['action'] ?? ''));

if ($id <= 0 || !in_array($action, ['archive', 'delete'], true)) {
    json_response([
        'success' => false,
        'message' => 'Invalid supplier action.',
    ], 422);
}

$statement = db()->prepare(
    'SELECT id, name
     FROM suppliers
     WHERE id = :id
       AND is_deleted = 0
     LIMIT 1'
);
$statement->execute(['id' => $id]);
$supplier = $statement->fetch();

if (!$supplier) {
    json_response([
        'success' => false,
        'message' => 'Supplier not found.',
    ], 404);
}

if ($action === 'archive') {
    $update = db()->prepare(
        'UPDATE suppliers
         SET is_archived = 1,
             archived_at = NOW()
         WHERE id = :id'
    );
    $message = 'Supplier archived successfully.';
} else {
    $update = db()->prepare(
        'UPDATE suppliers
         SET is_deleted = 1,
             deleted_at = NOW()
         WHERE id = :id'
    );
    $message = 'Supplier deleted successfully.';
}

$update->execute(['id' => $id]);

log_activity(
    $user,
    'suppliers',
    $action === 'archive' ? 'ARCHIVE' : 'DELETE',
    $action === 'archive' ? 'Archived supplier' : 'Deleted supplier',
    (string) $supplier['name'],
    json_encode($supplier, JSON_UNESCAPED_UNICODE)
);

json_response([
    'success' => true,
    'message' => $message,
]);
