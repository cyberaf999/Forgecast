<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$currentUser = require_auth('admin');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$action = strtolower(trim((string) ($data['action'] ?? '')));

if ($id <= 0 || !in_array($action, ['disable', 'activate', 'archive', 'restore', 'delete'], true)) {
    json_response([
        'success' => false,
        'message' => 'Invalid account action.',
    ], 422);
}

if ($id === (int) ($currentUser['id'] ?? 0) && in_array($action, ['disable', 'archive', 'restore', 'delete'], true)) {
    json_response([
        'success' => false,
        'message' => 'You cannot disable, archive, or delete your own account.',
    ], 403);
}

$accountStatement = db()->prepare(
    'SELECT id, full_name, is_active, is_archived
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
} elseif ($action === 'delete') {
    db()->beginTransaction();

    try {
        $clearSales = db()->prepare('UPDATE sales SET cashier_id = NULL WHERE cashier_id = :id');
        $clearSales->execute(['id' => $id]);

        $clearReturns = db()->prepare('UPDATE returns SET cashier_id = NULL WHERE cashier_id = :id');
        $clearReturns->execute(['id' => $id]);

        $clearPurchaseBatches = db()->prepare('UPDATE purchase_batches SET created_by = NULL WHERE created_by = :id');
        $clearPurchaseBatches->execute(['id' => $id]);

        $deleteStatement = db()->prepare('DELETE FROM users WHERE id = :id AND role IN ("admin", "cashier")');
        $deleteStatement->execute([
            'id' => $id,
                ]);

        db()->commit();

        json_response([
            'success' => true,
            'message' => 'Account deleted successfully.',
        ]);
    } catch (Throwable $exception) {
        if (db()->inTransaction()) {
            db()->rollBack();
        }

        json_response([
            'success' => false,
            'message' => 'Failed to delete account.',
        ], 500);
    }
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
             disabled_at = NOW()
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
             archived_at = NOW()
         WHERE id = :id AND role IN ("admin", "cashier")'
    );
    $message = 'Account moved to archived accounts.';
}

$statement->execute([
    'id' => $id,
]);

json_response([
    'success' => true,
    'message' => $message,
]);
