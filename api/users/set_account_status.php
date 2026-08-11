<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$currentUser = require_auth('admin');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$action = strtolower(trim((string) ($data['action'] ?? '')));

if ($id <= 0 || !in_array($action, ['disable', 'activate', 'archive', 'restore'], true)) {
    json_response([
        'success' => false,
        'message' => 'Invalid account action.',
    ], 422);
}

if ($id === (int) ($currentUser['id'] ?? 0) && in_array($action, ['disable', 'archive', 'restore'], true)) {
    json_response([
        'success' => false,
        'message' => 'You cannot disable, archive, or restore your own account.',
    ], 403);
}

$accountStatement = db()->prepare(
    'SELECT id, full_name, role, is_active, is_archived
     FROM users
     WHERE id = :id AND role IN ("admin", "cashier")
     LIMIT 1'
);
$accountStatement->execute([
    'id' => $id,
]);
$account = $accountStatement->fetch();

if (!$account) {
    json_response([
        'success' => false,
        'message' => 'Account not found.',
    ], 404);
}

if ($account['role'] === 'admin' && ($currentUser['role'] ?? '') !== 'super_admin') {
    json_response(['success' => false, 'message' => 'Only a super administrator can manage admin accounts.'], 403);
}

if ($action === 'restore') {
    if (!(bool) $account['is_archived']) {
        json_response([
            'success' => false,
            'message' => 'Only archived accounts can be restored.',
        ], 409);
    }

    $statement = db()->prepare(
        'UPDATE users
         SET is_active = 1,
             is_archived = 0,
             disabled_at = NULL,
             archived_at = NULL
         WHERE id = :id AND role IN ("admin", "cashier")'
    );
    $message = 'Account restored successfully.';
} elseif ($action === 'activate') {
    if ((bool) $account['is_archived']) {
        json_response([
            'success' => false,
            'message' => 'Restore archived accounts before activating them.',
        ], 409);
    }

    $statement = db()->prepare(
        'UPDATE users
         SET is_active = 1,
             disabled_at = NULL
         WHERE id = :id AND role IN ("admin", "cashier")'
    );
    $message = 'Account activated successfully.';
} elseif ($action === 'disable') {
    if ((bool) $account['is_archived']) {
        json_response([
            'success' => false,
            'message' => 'Archived accounts cannot be disabled.',
        ], 409);
    }

    $statement = db()->prepare(
        'UPDATE users
         SET is_active = 0,
             disabled_at = NOW(),
             session_version = session_version + 1
         WHERE id = :id AND role IN ("admin", "cashier")'
    );
    $message = 'Account disabled successfully.';
} else {
    if ((bool) $account['is_archived']) {
        json_response([
            'success' => false,
            'message' => 'Account is already archived.',
        ], 409);
    }

    $statement = db()->prepare(
        'UPDATE users
         SET is_active = 0,
             is_archived = 1,
             disabled_at = COALESCE(disabled_at, NOW()),
             archived_at = NOW(),
             session_version = session_version + 1
         WHERE id = :id AND role IN ("admin", "cashier")'
    );
    $message = 'Account moved to archived accounts.';
}

$statement->execute([
    'id' => $id,
]);

$activityType = $action === 'archive' ? 'ARCHIVE' : ($action === 'restore' ? 'RESTORE' : 'UPDATE');
log_activity(
    $currentUser,
    'accounts',
    $activityType,
    ucfirst($action) . 'd account',
    (string) $account['full_name'],
    json_encode($account, JSON_UNESCAPED_UNICODE),
    json_encode(['action' => $action], JSON_UNESCAPED_UNICODE)
);

json_response([
    'success' => true,
    'message' => $message,
]);
