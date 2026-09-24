<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/password_policy.php';

require_method('POST');

$data = request_data();
$password = (string) ($data['password'] ?? '');
$confirmPassword = (string) ($data['confirm_password'] ?? '');
$reset = $_SESSION['password_reset'] ?? null;

if (!$reset || !is_array($reset) || !($reset['verified'] ?? false)) {
    json_response([
        'success' => false,
        'message' => 'Please verify your OTP first.',
    ], 403);
}

if (($reset['expires_at'] ?? 0) < time()) {
    unset($_SESSION['password_reset']);

    json_response([
        'success' => false,
        'message' => 'Reset session expired. Please request a new OTP.',
    ], 400);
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
         email_verified_at = COALESCE(email_verified_at, NOW()),
         password_changed_at = NOW(),
         session_version = session_version + 1
     WHERE id = :id'
);
$statement->execute([
    'password_hash' => hash_account_password($password),
    'id' => (int) $reset['user_id'],
]);

$accountStatement = db()->prepare('SELECT id, username, role, full_name FROM users WHERE id = :id LIMIT 1');
$accountStatement->execute(['id' => (int) $reset['user_id']]);
$account = $accountStatement->fetch();
if ($account) {
    log_activity($account, 'auth', 'UPDATE', 'Reset password', 'The account password was reset after OTP verification.');
    notification_attempt(static function () use ($account): void {
        notify_account_change($account, 'Password reset', 'Your account password was reset successfully.');
    });
}

unset($_SESSION['password_reset']);

json_response([
    'success' => true,
    'message' => 'Password reset successfully. You can now log in.',
]);
