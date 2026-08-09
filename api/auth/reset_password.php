<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../notifications/helpers.php';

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

if (
    strlen($password) < 8
    || !preg_match('/[a-z]/', $password)
    || !preg_match('/[A-Z]/', $password)
    || !preg_match('/[0-9]/', $password)
    || !preg_match('/[^A-Za-z0-9]/', $password)
) {
    json_response([
        'success' => false,
        'message' => 'Password must be at least 8 characters with uppercase, lowercase, number, and special character.',
    ], 422);
}

$statement = db()->prepare(
    'UPDATE users
     SET password_hash = :password_hash,
         must_change_password = 0,
         password_changed_at = NOW()
     WHERE id = :id'
);
$statement->execute([
    'password_hash' => password_hash($password, PASSWORD_DEFAULT),
    'id' => (int) $reset['user_id'],
]);

$accountStatement = db()->prepare('SELECT id, username, role, full_name FROM users WHERE id = :id LIMIT 1');
$accountStatement->execute(['id' => (int) $reset['user_id']]);
$account = $accountStatement->fetch();
if ($account) {
    notification_attempt(static function () use ($account): void {
        notify_account_change($account, 'Password reset', 'Your account password was reset successfully.');
    });
}

unset($_SESSION['password_reset']);

json_response([
    'success' => true,
    'message' => 'Password reset successfully. You can now log in.',
]);
