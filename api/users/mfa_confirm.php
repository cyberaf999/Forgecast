<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';

/**
 * Step 2 of turning on the authenticator app: the code from the app proves it
 * holds the secret from step 1. Then the secret is stored encrypted, backup
 * codes are made, and they are returned once for the user to keep.
 */

require_method('POST');
// The authenticator app is for administrators only: a cashier signs in at the
// counter with a password alone.
$user = require_auth('admin');
$userId = (int) $user['id'];
$code = preg_replace('/\s+/', '', (string) (request_data()['code'] ?? '')) ?? '';
$setup = $_SESSION['mfa_totp_setup'] ?? null;

if (!is_array($setup) || (int) ($setup['user_id'] ?? 0) !== $userId || (int) ($setup['expires_at'] ?? 0) < time()) {
    unset($_SESSION['mfa_totp_setup']);
    json_response(['success' => false, 'message' => 'The setup timed out. Start again to get a new QR code.'], 400);
}
if (!preg_match('/^\d{6}$/', $code)) {
    json_response(['success' => false, 'message' => 'Enter the 6-digit code shown in your authenticator app.'], 422);
}

$_SESSION['mfa_totp_setup']['attempts'] = (int) ($setup['attempts'] ?? 0) + 1;
$step = totp_match(base32_decode((string) $setup['secret']), $code);
if ($step === null) {
    if ($_SESSION['mfa_totp_setup']['attempts'] >= MFA_MAX_ATTEMPTS) {
        unset($_SESSION['mfa_totp_setup']);
        json_response(['success' => false, 'message' => 'Too many incorrect codes. Start again to get a new QR code.'], 429);
    }
    json_response([
        'success' => false,
        'message' => 'That code is not correct. Check that the phone\'s time is set automatically, then enter the newest code.',
    ], 401);
}

$pdo = db();
try {
    $pdo->beginTransaction();
    $pdo->prepare(
        'UPDATE users
         SET mfa_enabled = 1, mfa_method = "totp", mfa_destination = NULL, mfa_secret = :secret,
             mfa_last_step = :step, mfa_enabled_at = NOW(), session_version = session_version + 1
         WHERE id = :id'
    )->execute(['secret' => mfa_encrypt_secret((string) $setup['secret']), 'step' => $step, 'id' => $userId]);
    $backupCodes = mfa_generate_backup_codes($userId);
    log_activity($user, 'auth', 'UPDATE', 'Turned on authenticator app', 'Sign-in now asks for an authenticator code; 10 backup codes were made.');
    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    server_error($exception, 'Unable to turn on the authenticator app.');
}

unset($_SESSION['mfa_totp_setup']);
$_SESSION['user']['mfa_enabled'] = true;
$_SESSION['user']['mfa_method'] = 'totp';
$_SESSION['user']['session_version'] = (int) ($_SESSION['user']['session_version'] ?? 0) + 1;
session_regenerate_id(true);
$_SESSION['regenerated_at'] = time();

notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Authenticator app turned on', 'Signing in now asks for a code from your authenticator app.');
});

json_response([
    'success' => true,
    'message' => 'Authenticator app turned on.',
    'backup_codes' => $backupCodes,
]);
