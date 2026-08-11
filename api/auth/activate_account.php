<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/activation_helpers.php';
require_once __DIR__ . '/password_policy.php';

require_method('POST');
$data = request_data();
$token = trim((string) ($data['token'] ?? ''));
$password = (string) ($data['password'] ?? '');
$confirmPassword = (string) ($data['confirm_password'] ?? '');

if ($password === '' || $confirmPassword === '') {
    json_response(['success' => false, 'message' => 'Please complete all required fields.'], 422);
}
if ($password !== $confirmPassword) {
    json_response(['success' => false, 'message' => 'Passwords do not match.'], 422);
}
if ($passwordError = password_policy_error($password)) {
    json_response(['success' => false, 'message' => $passwordError], 422);
}

$pdo = db();
$pdo->beginTransaction();
try {
    $activation = find_account_activation($pdo, $token, true);
    if (!account_activation_is_valid($activation)) {
        $pdo->rollBack();
        json_response([
            'success' => false,
            'message' => 'This activation link is invalid, expired, or already used.',
        ], 410);
    }

    $updateUser = $pdo->prepare(
        'UPDATE users
         SET password_hash = :password_hash,
             must_change_password = 0,
             email_verified_at = COALESCE(email_verified_at, NOW()),
             password_changed_at = NOW(),
             session_version = session_version + 1
         WHERE id = :user_id'
    );
    $updateUser->execute([
        'password_hash' => password_hash($password, PASSWORD_DEFAULT),
        'user_id' => (int) $activation['user_id'],
    ]);

    $useTokens = $pdo->prepare(
        'UPDATE account_activation_tokens
         SET used_at = COALESCE(used_at, NOW())
         WHERE user_id = :user_id AND used_at IS NULL'
    );
    $useTokens->execute(['user_id' => (int) $activation['user_id']]);

    $clearAttempts = $pdo->prepare('DELETE FROM login_attempts WHERE username = :username');
    $clearAttempts->execute(['username' => strtolower((string) $activation['username'])]);
    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

$account = [
    'id' => (int) $activation['user_id'],
    'username' => $activation['username'],
    'full_name' => $activation['full_name'],
    'role' => $activation['role'],
];
log_activity($account, 'auth', 'UPDATE', 'Activated account', 'The account email was confirmed and its initial password was set.');
notification_attempt(static function () use ($account): void {
    notify_account_change($account, 'Account activated', 'Your account was activated successfully.');
});

json_response([
    'success' => true,
    'message' => 'Account activated successfully. You can now sign in.',
]);
