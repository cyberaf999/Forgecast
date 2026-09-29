<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');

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

$existing = null;
if ($id > 0) {
    $existingStatement = $pdo->prepare(
        'SELECT id, option_type, name, is_active FROM inventory_options WHERE id = :id LIMIT 1'
    );
    $existingStatement->execute(['id' => $id]);
    $existing = $existingStatement->fetch();

    if (!$existing) {
        json_response(['success' => false, 'message' => 'Record not found.'], 404);
    }

    if ((string) $existing['option_type'] !== $type) {
        json_response(['success' => false, 'message' => 'Option type cannot be changed.'], 422);
    }

    // Once products carry this name, renaming it would have to rewrite every one
    // of them, and there is no reason to: a product moves between categories
    // instead. The name stays as the products already record it.
    if ((string) $existing['name'] !== $name) {
        $usageCount = inventory_option_usage_count($pdo, $type, (string) $existing['name']);

        if ($usageCount > 0) {
            json_response([
                'success' => false,
                'message' => sprintf(
                    '%s is used by %d %s, so its name cannot change. Move them to another %s first.',
                    $existing['name'],
                    $usageCount,
                    $usageCount === 1 ? 'product' : 'products',
                    $type
                ),
            ], 409);
        }
    }
}

$duplicateSql = 'SELECT id, option_type, name, is_active
                 FROM inventory_options
                 WHERE option_type = :option_type AND LOWER(name) = LOWER(:name)';
$duplicateParams = [
    'option_type' => $type,
    'name' => $name,
];

if ($id > 0) {
    $duplicateSql .= ' AND id <> :id';
    $duplicateParams['id'] = $id;
}

$duplicateStatement = $pdo->prepare($duplicateSql . ' LIMIT 1');
$duplicateStatement->execute($duplicateParams);
$duplicate = $duplicateStatement->fetch();

if ($duplicate && ($id > 0 || (int) $duplicate['is_active'] === 1)) {
    json_response(['success' => false, 'message' => ucfirst($type) . ' already exists.'], 409);
}

try {
    $pdo->beginTransaction();

    $activityType = 'CREATE';
    $activityVerb = 'Added ';
    $oldValue = null;

    if ($existing) {
        $oldName = (string) $existing['name'];
        $updateStatement = $pdo->prepare(
            'UPDATE inventory_options SET name = :name, is_active = 1 WHERE id = :id'
        );
        $updateStatement->execute([
            'name' => $name,
            'id' => $id,
        ]);
        rename_inventory_option_usage($pdo, $type, $oldName, $name);

        $activityType = 'UPDATE';
        $activityVerb = 'Updated ';
        $oldValue = json_encode($existing, JSON_UNESCAPED_UNICODE);
    } elseif ($duplicate) {
        $id = (int) $duplicate['id'];
        $restoreStatement = $pdo->prepare(
            'UPDATE inventory_options SET name = :name, is_active = 1 WHERE id = :id'
        );
        $restoreStatement->execute([
            'name' => $name,
            'id' => $id,
        ]);

        $activityType = 'RESTORE';
        $activityVerb = 'Restored ';
        $oldValue = json_encode($duplicate, JSON_UNESCAPED_UNICODE);
    } else {
        $insertStatement = $pdo->prepare(
            'INSERT INTO inventory_options (option_type, name) VALUES (:option_type, :name)'
        );
        $insertStatement->execute([
            'option_type' => $type,
            'name' => $name,
        ]);
        $id = (int) $pdo->lastInsertId();
    }

    $newValue = json_encode([
        'id' => $id,
        'option_type' => $type,
        'name' => $name,
        'is_active' => true,
    ], JSON_UNESCAPED_UNICODE);

    log_activity(
        $user,
        'products',
        $activityType,
        $activityVerb . $type,
        $name,
        $oldValue,
        $newValue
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
    'message' => ucfirst($type) . ' saved.',
    'id' => $id,
]);
