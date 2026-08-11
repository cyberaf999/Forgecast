<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/email_change_helpers.php';

require_method('POST');
$token = trim((string) (request_data()['token'] ?? ''));
$pdo = db();
$pdo->beginTransaction();

try {
    $change = find_email_change($pdo, $token, true);
    if (!email_change_is_valid($change)) {
        $pdo->rollBack();
        json_response([
            'success' => false,
            'message' => 'This Gmail confirmation link is invalid, expired, or already used.',
        ], 410);
    }

    $duplicate = $pdo->prepare(
        'SELECT id FROM users WHERE LOWER(email) = LOWER(:email) AND id <> :user_id LIMIT 1 FOR UPDATE'
    );
    $duplicate->execute([
        'email' => $change['new_email'],
        'user_id' => (int) $change['user_id'],
    ]);
    if ($duplicate->fetch()) {
        $invalidate = $pdo->prepare('UPDATE email_change_tokens SET used_at = NOW() WHERE id = :id');
        $invalidate->execute(['id' => (int) $change['token_id']]);
        $pdo->commit();
        json_response([
            'success' => false,
            'message' => 'This Gmail address is already assigned to another account.',
        ], 409);
    }

    $update = $pdo->prepare(
        'UPDATE users
         SET email = :email, email_verified_at = NOW(), session_version = session_version + 1
         WHERE id = :user_id'
    );
    $update->execute([
        'email' => strtolower((string) $change['new_email']),
        'user_id' => (int) $change['user_id'],
    ]);

    $consume = $pdo->prepare(
        'UPDATE email_change_tokens
         SET used_at = COALESCE(used_at, NOW())
         WHERE user_id = :user_id AND used_at IS NULL'
    );
    $consume->execute(['user_id' => (int) $change['user_id']]);
    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

$account = [
    'id' => (int) $change['user_id'],
    'username' => $change['username'],
    'full_name' => $change['full_name'],
    'role' => $change['role'],
];
log_activity(
    $account,
    'settings',
    'UPDATE',
    'Confirmed new sign-in email',
    'The pending Gmail address was confirmed and applied.',
    json_encode(['email' => $change['old_email']]),
    json_encode(['email' => $change['new_email']])
);
notification_attempt(static function () use ($account): void {
    notify_account_change($account, 'Gmail changed', 'Your new sign-in and recovery Gmail was confirmed. Other sessions were signed out.');
});

try {
    send_email_change_security_notice($account, (string) $change['old_email'], (string) $change['new_email']);
} catch (Throwable $exception) {
    error_log('FORGECAST old Gmail security notice failed: ' . $exception->getMessage());
}

json_response([
    'success' => true,
    'message' => 'Your new Gmail has been confirmed. Sign in again to continue.',
]);
