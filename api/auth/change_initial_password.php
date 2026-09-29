<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/password_policy.php';

require_method('POST');

$user = require_auth();
$data = request_data();

$password = (string) ($data['password'] ?? '');
$confirmPassword = (string) ($data['confirm_password'] ?? '');

if (!($user['must_change_password'] ?? false)) {
    json_response([
        'success' => false,
        'message' => 'Password change is not required for this account.',
    ], 409);
}

if ($password === '' || $confirmPassword === '') {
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

$statement = db()->prepare(
    'UPDATE users
     SET password_hash = :password_hash,
         must_change_password = 0,
         temp_password_expires_at = NULL,
         password_changed_at = NOW(),
         session_version = session_version + 1
     WHERE id = :id'
);
$statement->execute([
    'password_hash' => hash_account_password($password),
    'id' => (int) $user['id'],
]);

$_SESSION['user']['must_change_password'] = false;
$_SESSION['user']['session_version'] = (int) ($_SESSION['user']['session_version'] ?? 0) + 1;
session_regenerate_id(true);
$_SESSION['regenerated_at'] = time();
log_activity($user, 'auth', 'UPDATE', 'Changed temporary password', 'The temporary password was replaced successfully.');
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Password changed', 'Your temporary password was replaced successfully.');
});

$role = $_SESSION['user']['role'] ?? '';
$redirect = $role === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_manager.html';

json_response([
    'success' => true,
    'message' => 'Password changed successfully.',
    'redirect' => $redirect,
]);
