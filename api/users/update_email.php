<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';

require_method('POST');
$user = require_auth('admin');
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

$update = db()->prepare('UPDATE users SET email = :email, email_verified_at = NULL WHERE id = :id');
$update->execute(['email' => $email, 'id' => (int) $user['id']]);
$_SESSION['user']['email'] = $email;
unset($_SESSION['email_verification']);

log_activity($user, 'settings', 'UPDATE', 'Updated sign-in email', 'The account Gmail address was changed.', json_encode(['email' => $account['email']]), json_encode(['email' => $email]));
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Sign-in email changed', 'Your sign-in email was updated and now requires verification.');
});

json_response(['success' => true, 'message' => 'Gmail updated. Please verify your new address.']);
