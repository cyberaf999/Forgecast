<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';
require_once __DIR__ . '/../auth/reauth_helpers.php';

/** New backup codes; the old ones stop working. Returned once. */

require_method('POST');
// The authenticator app is for administrators only: a cashier signs in at the
// counter with a password alone.
$user = require_auth('admin');
$userId = (int) $user['id'];
$account = reauth_require_password($userId, (string) (request_data()['current_password'] ?? ''));

if (!mfa_is_active($account)) {
    json_response(['success' => false, 'message' => 'Turn on the authenticator app first.'], 409);
}

$codes = mfa_generate_backup_codes($userId);
log_activity($user, 'auth', 'UPDATE', 'Made new backup codes', 'The previous backup codes no longer work.');
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'New backup codes', 'New backup codes were made; the previous ones no longer work.');
});

json_response([
    'success' => true,
    'message' => 'New backup codes made. The old ones no longer work.',
    'backup_codes' => $codes,
]);
