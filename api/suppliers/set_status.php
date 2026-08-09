<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
require_auth('admin');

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

json_response([
    'success' => true,
    'message' => $message,
]);
