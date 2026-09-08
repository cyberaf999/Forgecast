<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';

require_method('POST');
$user = require_auth('admin');
$confirmed = (bool) (request_data()['confirm'] ?? false);

if (!$confirmed) {
    json_response(['success' => false, 'message' => 'Confirmation is required.'], 422);
}

$statement = db()->prepare(
    'SELECT mfa_enabled, mfa_method
     FROM users WHERE id = :id LIMIT 1'
);
$statement->execute(['id' => (int) $user['id']]);
$account = $statement->fetch();

if (!$account) {
    json_response(['success' => false, 'message' => 'Account not found.'], 404);
}
if (!(bool) $account['mfa_enabled']) {
    json_response(['success' => false, 'message' => 'MFA is already turned off.'], 409);
}

$update = db()->prepare(
    'UPDATE users
     SET mfa_enabled = 0, mfa_method = NULL, mfa_destination = NULL, mfa_enabled_at = NULL,
         session_version = session_version + 1
     WHERE id = :id'
);
$update->execute(['id' => (int) $user['id']]);

$_SESSION['user']['mfa_enabled'] = false;
$_SESSION['user']['mfa_method'] = null;
$_SESSION['user']['mfa_destination'] = null;
$_SESSION['user']['session_version'] = (int) ($_SESSION['user']['session_version'] ?? 0) + 1;
session_regenerate_id(true);
$_SESSION['regenerated_at'] = time();

$method = (string) $account['mfa_method'] === 'sms' ? 'contact-number OTP' : 'Gmail OTP';
log_activity($user, 'auth', 'UPDATE', 'Turned off multi-factor authentication', "{$method} was removed from sign-in.");
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'MFA turned off', 'Multi-factor authentication was turned off after confirmation.');
});

json_response(['success' => true, 'message' => 'Multi-factor authentication turned off.']);
