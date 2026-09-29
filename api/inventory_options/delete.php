<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');

$data = request_data();
$id = (int) ($data['id'] ?? 0);

if ($id <= 0) {
    json_response(['success' => false, 'message' => 'Record is required.'], 422);
}

$pdo = db();

$stmt = $pdo->prepare('SELECT id, option_type, name FROM inventory_options WHERE id = :id AND is_active = 1 LIMIT 1');
$stmt->execute([':id' => $id]);
$row = $stmt->fetch();

if (!$row) {
    json_response(['success' => false, 'message' => 'Record not found.'], 404);
}

$type = (string) $row['option_type'];
$name = (string) $row['name'];
$usedCount = inventory_option_usage_count($pdo, $type, $name);

if ($usedCount > 0) {
    json_response([
        'success' => false,
        'message' => 'Cannot delete because it is already used by products.',
    ], 409);
}

try {
    $pdo->beginTransaction();

    $deleteStatement = $pdo->prepare('UPDATE inventory_options SET is_active = 0 WHERE id = :id AND is_active = 1');
    $deleteStatement->execute(['id' => $id]);

    log_activity(
        $user,
        'products',
        'DELETE',
        'Deleted ' . $type,
        $name,
        json_encode($row, JSON_UNESCAPED_UNICODE),
        json_encode([...$row, 'is_active' => false], JSON_UNESCAPED_UNICODE)
    );

    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

json_response([
    'success' => true,
    'message' => ucfirst($type) . ' deleted.',
]);
