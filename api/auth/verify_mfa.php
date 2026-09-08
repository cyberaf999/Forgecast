<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/mfa_helpers.php';

require_method('POST');
$data = request_data();
$otp = trim((string) ($data['otp'] ?? ''));
$pending = $_SESSION['mfa_login_challenge'] ?? null;
$userId = is_array($pending) ? (int) ($pending['user_id'] ?? 0) : 0;

if ($userId <= 0) {
    json_response(['success' => false, 'message' => 'Your MFA sign-in request expired. Sign in again.'], 400);
}

$statement = db()->prepare(
    'SELECT id, username, role, full_name, email, email_verified_at, contact_number,
            is_active, is_archived, must_change_password, session_version,
            mfa_enabled, mfa_method, mfa_destination
     FROM users WHERE id = :id LIMIT 1'
);
$statement->execute(['id' => $userId]);
$user = $statement->fetch();

if (!$user || !(bool) $user['is_active'] || (bool) $user['is_archived']
    || !(bool) $user['mfa_enabled'] || (string) $user['mfa_method'] !== (string) ($pending['method'] ?? '')) {
    unset($_SESSION['mfa_login_challenge']);
    json_response(['success' => false, 'message' => 'Your MFA configuration changed. Sign in again.'], 409);
}

try {
    mfa_verify_challenge('mfa_login_challenge', $userId, 'login', $otp);
} catch (DomainException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 400);
} catch (OverflowException $exception) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'MFA login locked', 'Too many invalid MFA OTP attempts.');
    json_response(['success' => false, 'message' => $exception->getMessage()], 429);
} catch (UnexpectedValueException $exception) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Invalid MFA login OTP', 'An invalid one-time code was entered.');
    json_response(['success' => false, 'message' => $exception->getMessage()], 401);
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
    'mfa_method' => $user['mfa_method'],
    'mfa_destination' => $user['mfa_destination'],
];
$_SESSION['last_activity'] = time();
$_SESSION['created_at'] = time();
$_SESSION['regenerated_at'] = time();

log_activity($user, 'auth', 'LOGIN', 'Successful MFA login', 'User completed password and OTP verification.');
$redirect = (bool) $user['must_change_password']
    ? 'change_password.html'
    : ($user['role'] === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_admin.html');

json_response([
    'success' => true,
    'message' => 'MFA verification successful.',
    'redirect' => $redirect,
    'user' => $_SESSION['user'],
]);
