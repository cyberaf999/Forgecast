<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('admin');

$data = request_data();
$id = (int) ($data['id'] ?? 0);
$type = normalize_inventory_option_type((string) ($data['option_type'] ?? ''));
$name = trim((string) ($data['name'] ?? ''));

if ($type === '') {
    json_response(['success' => false, 'message' => 'Invalid option type.'], 422);
}

if ($name === '') {
    json_response(['success' => false, 'message' => 'Name is required.'], 422);
}

if (mb_strlen($name) > 120) {
    json_response(['success' => false, 'message' => 'Name is too long.'], 422);
}

$pdo = db();
seed_inventory_options($pdo);

$duplicateSql = 'SELECT id, is_active FROM inventory_options WHERE option_type = :option_type AND LOWER(name) = LOWER(:name)';
$duplicateParams = [':option_type' => $type, ':name' => $name];

if ($id > 0) {
    $duplicateSql .= ' AND id <> :id';
    $duplicateParams[':id'] = $id;
}

$duplicateStmt = $pdo->prepare($duplicateSql . ' LIMIT 1');
$duplicateStmt->execute($duplicateParams);
$duplicate = $duplicateStmt->fetch();
$activityType = $id > 0 ? 'UPDATE' : 'CREATE';

if ($duplicate && (int) $duplicate['is_active'] === 1) {
    json_response(['success' => false, 'message' => ucfirst($type) . ' already exists.'], 409);
}

if ($id > 0) {
    $existingStmt = $pdo->prepare('SELECT id FROM inventory_options WHERE id = :id LIMIT 1');
    $existingStmt->execute([':id' => $id]);

    if (!$existingStmt->fetch()) {
        json_response(['success' => false, 'message' => 'Record not found.'], 404);
    }

    $stmt = $pdo->prepare('UPDATE inventory_options SET option_type = :option_type, name = :name, is_active = 1 WHERE id = :id');
    $stmt->execute([
        ':option_type' => $type,
        ':name' => $name,
        ':id' => $id,
    ]);
} elseif ($duplicate && (int) $duplicate['is_active'] === 0) {
    $stmt = $pdo->prepare('UPDATE inventory_options SET name = :name, is_active = 1 WHERE id = :id');
    $stmt->execute([
        ':name' => $name,
        ':id' => (int) $duplicate['id'],
    ]);
    $id = (int) $duplicate['id'];
} else {
    $stmt = $pdo->prepare('INSERT INTO inventory_options (option_type, name) VALUES (:option_type, :name)');
    $stmt->execute([
        ':option_type' => $type,
        ':name' => $name,
    ]);
    $id = (int) $pdo->lastInsertId();
}

log_activity(
    $user,
    'products',
    $activityType,
    ($activityType === 'CREATE' ? 'Added ' : 'Updated ') . $type,
    $name,
    null,
    json_encode(['id' => $id, 'option_type' => $type, 'name' => $name], JSON_UNESCAPED_UNICODE)
);

json_response([
    'success' => true,
    'message' => ucfirst($type) . ' saved.',
    'id' => $id,
]);
