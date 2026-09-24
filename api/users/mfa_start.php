<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';
require_once __DIR__ . '/../auth/reauth_helpers.php';

/**
 * Step 1 of turning on the authenticator app: after the password, hand the
 * browser a new secret to show as a QR code. Nothing is saved until the user
 * proves their app produces the right code (mfa_confirm.php).
 */

require_method('POST');
// The authenticator app is for administrators only: a cashier signs in at the
// counter with a password alone.
$user = require_auth('admin');
$data = request_data();

$account = reauth_require_password((int) $user['id'], (string) ($data['current_password'] ?? ''));

if (mfa_is_active($account)) {
    json_response(['success' => false, 'message' => 'The authenticator app is already on for this account.'], 409);
}

$secret = totp_new_secret();
$_SESSION['mfa_totp_setup'] = [
    'user_id' => (int) $account['id'],
    'secret' => $secret,
    'expires_at' => time() + MFA_SETUP_TTL_SECONDS,
    'attempts' => 0,
];

log_activity($user, 'auth', 'CREATE', 'Started authenticator setup', 'A new authenticator key was shown for scanning.');

json_response([
    'success' => true,
    'account_name' => (string) $account['username'],
    'issuer' => TOTP_ISSUER,
    'secret' => totp_format_secret($secret),
    'otpauth_uri' => totp_uri($secret, (string) $account['username']),
    'expires_in' => MFA_SETUP_TTL_SECONDS,
]);
