<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/password_policy.php';
require_once __DIR__ . '/reauth_helpers.php';

require_method('POST');

$user = require_auth();
$data = request_data();

$currentPassword = (string) ($data['current_password'] ?? '');
$password = (string) ($data['password'] ?? '');
$confirmPassword = (string) ($data['confirm_password'] ?? '');

if ($currentPassword === '' || $password === '' || $confirmPassword === '') {
    json_response([
        'success' => false,
        'message' => 'Please complete all required fields.',
    ], 422);
}

if ($password !== $confirmPassword) {
    json_response([
        'success' => false,
        'message' => 'Passwords do not match.',
    ], 422);
}

if ($passwordError = password_policy_error($password)) {
    json_response([
        'success' => false,
        'message' => $passwordError,
    ], 422);
}

reauth_require_password((int) $user['id'], $currentPassword, 'Current password is incorrect.', 401);

$update = db()->prepare(
    'UPDATE users
     SET password_hash = :password_hash,
         must_change_password = 0,
         temp_password_expires_at = NULL,
         password_changed_at = NOW(),
         session_version = session_version + 1
     WHERE id = :id'
);
$update->execute([
    'password_hash' => hash_account_password($password),
    'id' => (int) $user['id'],
]);

$_SESSION['user']['must_change_password'] = false;
$_SESSION['user']['session_version'] = (int) ($_SESSION['user']['session_version'] ?? 0) + 1;
session_regenerate_id(true);
$_SESSION['regenerated_at'] = time();

log_activity($user, 'settings', 'UPDATE', 'Updated password', 'The signed-in user changed their password.');
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Password changed', 'Your account password was changed successfully.');
});

json_response([
    'success' => true,
    'message' => 'Password changed successfully.',
]);
