<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/mfa_helpers.php';

require_method('POST');

$data = request_data();
$code = trim((string) ($data['code'] ?? $data['otp'] ?? ''));
$pending = $_SESSION['mfa_login_challenge'] ?? null;
$userId = is_array($pending) ? (int) ($pending['user_id'] ?? 0) : 0;

if ($userId <= 0) {
    json_response(['success' => false, 'message' => 'Your sign-in request expired. Sign in again.'], 400);
}

$statement = db()->prepare(
    'SELECT id, username, role, full_name, email, email_verified_at, contact_number,
            is_active, is_archived, must_change_password, session_version,
            mfa_enabled, mfa_method, mfa_destination, mfa_secret, mfa_last_step
     FROM users WHERE id = :id LIMIT 1'
);
$statement->execute(['id' => $userId]);
$user = $statement->fetch();

if (!$user || !(bool) $user['is_active'] || (bool) $user['is_archived'] || !mfa_is_active($user)) {
    unset($_SESSION['mfa_login_challenge']);
    json_response(['success' => false, 'message' => 'Your sign-in settings changed. Sign in again.'], 409);
}

try {
    $result = mfa_verify_login_code($user, $code);
} catch (DomainException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 400);
} catch (OverflowException $exception) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'MFA sign-in locked', 'Too many incorrect authenticator or backup codes.');
    json_response(['success' => false, 'message' => $exception->getMessage(), 'restart' => true], 429);
} catch (UnexpectedValueException $exception) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Incorrect MFA code', 'An incorrect authenticator or backup code was entered.');
    json_response(['success' => false, 'message' => $exception->getMessage()], 401);
} catch (RuntimeException $exception) {
    forgecast_log('MFA secret unreadable', $exception);
    json_response([
        'success' => false,
        'message' => 'This server cannot read your authenticator setup. Use a backup code, or ask an administrator to reset your sign-in.',
    ], 500);
}

session_regenerate_id(true);
$_SESSION['user'] = [
    'id' => (int) $user['id'],
    'username' => $user['username'],
    'role' => $user['role'],
    'full_name' => $user['full_name'],
    'email' => $user['email'],
    'contact_number' => $user['contact_number'],
    'must_change_password' => (bool) $user['must_change_password'],
    'session_version' => (int) $user['session_version'],
    'mfa_enabled' => true,
    'mfa_method' => 'totp',
    'mfa_destination' => null,
];
$_SESSION['last_activity'] = time();
$_SESSION['created_at'] = time();
$_SESSION['regenerated_at'] = time();

if ($result['via'] === 'backup') {
    $remaining = (int) $result['backup_remaining'];
    log_activity($user, 'auth', 'LOGIN', 'Signed in with a backup code', "{$remaining} backup codes left.");
    notification_attempt(static function () use ($user, $remaining): void {
        notify_account_change($user, 'Backup code used', "A backup code was used to sign in. {$remaining} left; make new ones in your security settings if you are running low.");
    });
} else {
    log_activity($user, 'auth', 'LOGIN', 'Successful MFA login', 'User completed password and authenticator verification.');
}

$redirect = (bool) $user['must_change_password']
    ? 'change_password.html'
    : ($user['role'] === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_admin.html');

json_response([
    'success' => true,
    'message' => 'Verification successful.',
    'redirect' => $redirect,
    'via' => $result['via'],
    'backup_remaining' => $result['backup_remaining'],
    'user' => $_SESSION['user'],
]);
