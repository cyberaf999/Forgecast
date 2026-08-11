<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/email_change_helpers.php';

require_method('POST');
$user = require_auth();
$data = request_data();
$email = trim((string) ($data['email'] ?? ''));
$currentPassword = (string) ($data['current_password'] ?? '');

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !str_ends_with(strtolower($email), '@gmail.com')) {
    json_response(['success' => false, 'message' => 'Please enter a valid Gmail address.'], 422);
}

$statement = db()->prepare('SELECT email, password_hash FROM users WHERE id = :id LIMIT 1');
$statement->execute(['id' => (int) $user['id']]);
$account = $statement->fetch();

if (!$account || $currentPassword === '' || !password_verify($currentPassword, (string) $account['password_hash'])) {
    json_response(['success' => false, 'message' => 'Current password is incorrect.'], 401);
}

if (strcasecmp($email, (string) $account['email']) === 0) {
    json_response(['success' => false, 'message' => 'Please enter a different Gmail address.'], 422);
}

$duplicate = db()->prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(:email) AND id <> :id LIMIT 1');
$duplicate->execute(['email' => $email, 'id' => (int) $user['id']]);
if ($duplicate->fetch()) {
    json_response(['success' => false, 'message' => 'Gmail already exists.'], 409);
}

$userId = (int) $user['id'];
$cooldownSeconds = email_change_cooldown_seconds(db(), $userId);
if ($cooldownSeconds > 0) {
    json_response([
        'success' => false,
        'message' => "Please wait {$cooldownSeconds} seconds before requesting another Gmail confirmation link.",
        'cooldown_seconds' => $cooldownSeconds,
    ], 429);
}

$pendingDuplicate = db()->prepare(
    'SELECT id
     FROM email_change_tokens
     WHERE LOWER(new_email) = LOWER(:email)
       AND user_id <> :id
       AND used_at IS NULL
       AND expires_at > NOW()
     LIMIT 1'
);
$pendingDuplicate->execute(['email' => $email, 'id' => $userId]);
if ($pendingDuplicate->fetch()) {
    json_response(['success' => false, 'message' => 'This Gmail address already has a pending confirmation request.'], 409);
}

$pdo = db();
$pdo->beginTransaction();
try {
    $token = create_email_change_token($pdo, $userId, $email);
    send_email_change_confirmation($user, $email, $token);
    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

log_activity($user, 'settings', 'CREATE', 'Requested sign-in email change', 'A confirmation link was sent to the pending Gmail address.', json_encode(['email' => $account['email']]), json_encode(['pending_email' => strtolower($email)]));
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Gmail change requested', 'Your current Gmail remains active until the new address is confirmed.');
});

json_response([
    'success' => true,
    'message' => 'Confirmation link sent. Your current Gmail remains active until the new Gmail is confirmed.',
    'email_change_pending' => true,
]);
