<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../auth/password_policy.php';
require_once __DIR__ . '/../notifications/helpers.php';

require_method('POST');
$currentUser = require_auth('admin');

$data = request_data();
$id = (int) ($data['id'] ?? 0);

if ($id <= 0) {
    json_response([
        'success' => false,
        'message' => 'Account not found.',
    ], 422);
}

if ($id === (int) ($currentUser['id'] ?? 0)) {
    json_response([
        'success' => false,
        'message' => 'Use profile or password settings for your own account.',
    ], 403);
}

$accountStatement = db()->prepare(
    'SELECT id, full_name, role
     FROM users
     WHERE id = :id AND role IN ("admin", "cashier")
     LIMIT 1'
);
$accountStatement->execute(['id' => $id]);
$account = $accountStatement->fetch();

if (!$account) {
    json_response([
        'success' => false,
        'message' => 'Account not found.',
    ], 404);
}

$temporaryPassword = 'Temp@' . bin2hex(random_bytes(4));

$updateStatement = db()->prepare(
    'UPDATE users
     SET password_hash = :password_hash,
         must_change_password = 1,
         password_changed_at = NOW(),
         session_version = session_version + 1
     WHERE id = :id AND role IN ("admin", "cashier")'
);
$updateStatement->execute([
    'password_hash' => hash_account_password($temporaryPassword),
    'id' => $id,
]);
log_activity(
    $currentUser,
    'accounts',
    'UPDATE',
    'Issued temporary password',
    'A temporary password was generated for ' . (string) $account['full_name'] . '.'
);
notification_attempt(static function () use ($account): void {
    notify_account_change($account, 'Temporary password created', 'An administrator created a temporary password for your account.');
});

json_response([
    'success' => true,
    'message' => 'Temporary password generated successfully.',
    'temporary_password' => $temporaryPassword,
]);
