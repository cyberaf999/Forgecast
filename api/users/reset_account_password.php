<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../auth/password_policy.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';

require_method('POST');
$currentUser = require_auth('manager');

$data = request_data();
$id = (int) ($data['id'] ?? 0);

if ($id <= 0) {
    json_response([
        'success' => false,
        'message' => 'Account not found.',
    ], 422);
}

if ($id === (int) ($currentUser['id'] ?? 0)) {
    json_response([
        'success' => false,
        'message' => 'Use profile or password settings for your own account.',
    ], 403);
}

$accountStatement = db()->prepare(
    'SELECT id, full_name, role, mfa_enabled
     FROM users
     WHERE id = :id AND role IN ("manager", "cashier")
     LIMIT 1'
);
$accountStatement->execute(['id' => $id]);
$account = $accountStatement->fetch();

if (!$account) {
    json_response([
        'success' => false,
        'message' => 'Account not found.',
    ], 404);
}

$temporaryPassword = 'Temp@' . bin2hex(random_bytes(4));

$updateStatement = db()->prepare(
    'UPDATE users
     SET password_hash = :password_hash,
         must_change_password = 1,
         temp_password_expires_at = DATE_ADD(NOW(), INTERVAL 24 HOUR),
         password_changed_at = NOW(),
         session_version = session_version + 1
     WHERE id = :id AND role IN ("manager", "cashier")'
);
$updateStatement->execute([
    'password_hash' => hash_account_password($temporaryPassword),
    'id' => $id,
]);
// The reset is the recovery for a lost phone as much as a forgotten password,
// so it also turns the authenticator app off; the user sets it up again.
$mfaWasOn = (bool) $account['mfa_enabled'];
if ($mfaWasOn) {
    mfa_clear($id);
}
log_activity(
    $currentUser,
    'accounts',
    'UPDATE',
    'Issued temporary password',
    'A temporary password was generated for ' . (string) $account['full_name'] . '.'
        . ($mfaWasOn ? ' Their authenticator app was turned off.' : '')
);
notification_attempt(static function () use ($account): void {
    notify_account_change($account, 'Temporary password created', 'The manager created a temporary password for your account.');
});

json_response([
    'success' => true,
    'message' => 'Temporary password generated. It works for 24 hours.' . ($mfaWasOn ? ' Their authenticator app was turned off; they can set it up again after signing in.' : ''),
    'mfa_cleared' => $mfaWasOn,
    'temporary_password' => $temporaryPassword,
]);
