<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';
require_once __DIR__ . '/../auth/reauth_helpers.php';

require_method('POST');
// The authenticator app is for administrators only: a cashier signs in at the
// counter with a password alone.
$user = require_auth('admin');
$userId = (int) $user['id'];

// The password is asked again here, not only in the browser: an unattended
// open session must not be enough to take the second step off the account.
$account = reauth_require_password($userId, (string) (request_data()['current_password'] ?? ''));

if (!mfa_is_active($account)) {
    json_response(['success' => false, 'message' => 'The authenticator app is already off.'], 409);
}

mfa_clear($userId);
db()->prepare('UPDATE users SET session_version = session_version + 1 WHERE id = :id')->execute(['id' => $userId]);

$_SESSION['user']['mfa_enabled'] = false;
$_SESSION['user']['mfa_method'] = null;
$_SESSION['user']['mfa_destination'] = null;
$_SESSION['user']['session_version'] = (int) ($_SESSION['user']['session_version'] ?? 0) + 1;
session_regenerate_id(true);
$_SESSION['regenerated_at'] = time();

log_activity($user, 'auth', 'UPDATE', 'Turned off authenticator app', 'Sign-in asks only for the password again; backup codes were deleted.');
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Authenticator app turned off', 'Signing in no longer asks for an authenticator code.');
});

json_response(['success' => true, 'message' => 'Authenticator app turned off.']);
