<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../settings/helpers.php';
require_once __DIR__ . '/password_policy.php';
require_once __DIR__ . '/mfa_helpers.php';

function login_ip_address(): string
{
    return $_SERVER['REMOTE_ADDR'] ?? 'unknown';
}

function login_attempt_key(string $username): string
{
    return strtolower(trim($username));
}

function cooldown_message(int $seconds): string
{
    $seconds = max(1, $seconds);
    $minutes = (int) ceil($seconds / 60);

    return $minutes > 1
        ? "Too many failed attempts. Please try again after {$minutes} minutes."
        : "Too many failed attempts. Please try again after {$seconds} seconds.";
}

function active_login_cooldown(string $username, string $ipAddress): ?array
{
    $statement = db()->prepare(
        'SELECT locked_until, TIMESTAMPDIFF(SECOND, NOW(), locked_until) AS seconds_remaining
         FROM login_attempts
         WHERE username = :username
           AND ip_address = :ip_address
           AND locked_until IS NOT NULL
           AND locked_until > NOW()
         ORDER BY locked_until DESC
         LIMIT 1'
    );
    $statement->execute([
        'username' => login_attempt_key($username),
        'ip_address' => $ipAddress,
    ]);

    $attempt = $statement->fetch();

    if (!$attempt) {
        return null;
    }

    return [
        'locked_until' => $attempt['locked_until'],
        'seconds_remaining' => (int) $attempt['seconds_remaining'],
    ];
}

function clear_login_attempts(string $username, string $ipAddress): void
{
    $statement = db()->prepare(
        'DELETE FROM login_attempts
         WHERE username = :username AND ip_address = :ip_address'
    );
    $statement->execute([
        'username' => login_attempt_key($username),
        'ip_address' => $ipAddress,
    ]);
}

function record_failed_login(string $username, string $ipAddress): ?array
{
    $settings = store_settings_row();
    $maximumAttempts = max(1, min(10, (int) $settings['login_limit']));
    $cooldownSeconds = max(60, min(3600, (int) $settings['cooldown_minutes'] * 60));
    $statement = db()->prepare(
        'INSERT INTO login_attempts (username, ip_address, attempt_count, locked_until)
         VALUES (:username, :ip_address, 1, NULL)
         ON DUPLICATE KEY UPDATE
            attempt_count = IF(locked_until IS NOT NULL AND locked_until <= NOW(), 1, attempt_count + 1),
            locked_until = IF(
                locked_until IS NOT NULL AND locked_until > NOW(),
                locked_until,
                IF(
                    locked_until IS NOT NULL AND locked_until <= NOW(),
                    NULL,
                    IF(attempt_count + 1 >= ' . $maximumAttempts . ', DATE_ADD(NOW(), INTERVAL ' . $cooldownSeconds . ' SECOND), NULL)
                )
            )'
    );
    $statement->execute([
        'username' => login_attempt_key($username),
        'ip_address' => $ipAddress,
    ]);

    return active_login_cooldown($username, $ipAddress);
}

require_method('POST');

$data = request_data();
$username = trim((string) ($data['username'] ?? ''));
$password = (string) ($data['password'] ?? '');
$ipAddress = login_ip_address();

if ($username === '' || $password === '') {
    json_response([
        'success' => false,
        'message' => 'Username and password are required.',
    ], 422);
}

$statement = db()->prepare(
    'SELECT id, username, password_hash, role, full_name, email, email_verified_at, contact_number,
            is_active, is_archived, must_change_password, session_version,
            mfa_enabled, mfa_method, mfa_destination
     FROM users
     WHERE username = :username
     LIMIT 1'
);
$statement->execute(['username' => $username]);
$user = $statement->fetch();
$activityUser = $user ?: [
    'username' => $username ?: 'unknown',
    'full_name' => $username ?: 'Unknown user',
    'role' => 'unknown',
];

$cooldown = active_login_cooldown($username, $ipAddress);

if ($cooldown) {
    log_activity($activityUser, 'auth', 'FAILED_LOGIN', 'Login blocked by cooldown', 'Too many failed attempts.');
    notification_attempt(static function () use ($username, $ipAddress): void {
        notify_failed_login_attempt($username, 'Login blocked by cooldown.', $ipAddress);
    });

    json_response([
        'success' => false,
        'message' => cooldown_message($cooldown['seconds_remaining']),
        'cooldown_seconds' => $cooldown['seconds_remaining'],
    ], 429);
}

$storedHash = $user ? (string) $user['password_hash'] : dummy_account_password_hash();
$passwordMatches = password_verify($password, $storedHash);
$accountAllowed = $user
    && !(bool) ($user['is_archived'] ?? false)
    && (bool) ($user['is_active'] ?? false);

if (!$passwordMatches || !$accountAllowed) {
    $cooldown = record_failed_login($username, $ipAddress);
    $failureReason = !$user
        ? 'Username not found.'
        : ((bool) ($user['is_archived'] ?? false)
            ? 'Archived account attempted to sign in.'
            : (!(bool) ($user['is_active'] ?? false) ? 'Disabled account attempted to sign in.' : 'Incorrect password.'));
    log_activity($activityUser, 'auth', 'FAILED_LOGIN', 'Failed login', $failureReason);
    notification_attempt(static function () use ($username, $failureReason, $ipAddress): void {
        notify_failed_login_attempt($username, $failureReason, $ipAddress);
    });

    if ($cooldown) {
        json_response([
            'success' => false,
            'message' => cooldown_message($cooldown['seconds_remaining']),
            'cooldown_seconds' => $cooldown['seconds_remaining'],
        ], 429);
    }

    json_response([
        'success' => false,
        'message' => 'Invalid username or password.',
    ], 401);
}

if (account_password_needs_rehash($storedHash)) {
    $rehashStatement = db()->prepare('UPDATE users SET password_hash = :password_hash WHERE id = :id');
    $rehashStatement->execute([
        'password_hash' => hash_account_password($password),
        'id' => (int) $user['id'],
    ]);
}

clear_login_attempts($username, $ipAddress);

if ((bool) ($user['mfa_enabled'] ?? false)) {
    session_regenerate_id(true);
    unset($_SESSION['user']);

    try {
        $delivery = mfa_issue_challenge($user, (string) ($user['mfa_method'] ?? ''), 'login', 'mfa_login_challenge');
    } catch (OverflowException $exception) {
        json_response(['success' => false, 'message' => $exception->getMessage()], 429);
    } catch (DomainException $exception) {
        error_log('FORGECAST MFA login configuration error: ' . $exception->getMessage());
        json_response(['success' => false, 'message' => 'Your MFA delivery method is unavailable. Contact your administrator.'], 503);
    } catch (Throwable $exception) {
        unset($_SESSION['mfa_login_challenge']);
        error_log('FORGECAST MFA login delivery error: ' . $exception->getMessage());
        json_response([
            'success' => false,
            'message' => 'Unable to send the MFA OTP. Contact your administrator or check the delivery configuration.',
        ], 503);
    }

    log_activity($user, 'auth', 'CREATE', 'MFA login challenge issued', 'Password verified and a one-time code was sent.');
    json_response([
        'success' => true,
        'message' => 'Enter the one-time code to finish signing in.',
        'mfa_required' => true,
        'redirect' => 'verify_mfa.html',
        'method' => $delivery['method'],
        'delivery_hint' => $delivery['delivery_hint'],
        'expires_in' => $delivery['expires_in'],
        'resend_after' => $delivery['resend_after'],
    ]);
}

session_regenerate_id(true);

$_SESSION['user'] = [
    'id' => (int) $user['id'],
    'username' => $user['username'],
    'role' => $user['role'],
    'full_name' => $user['full_name'],
    'email' => $user['email'],
    'contact_number' => $user['contact_number'],
    'must_change_password' => (bool) ($user['must_change_password'] ?? false),
    'session_version' => (int) ($user['session_version'] ?? 0),
    'mfa_enabled' => false,
    'mfa_method' => null,
    'mfa_destination' => null,
];
$_SESSION['last_activity'] = time();
$_SESSION['created_at'] = time();
$_SESSION['regenerated_at'] = time();

log_activity($user, 'auth', 'LOGIN', 'Successful login', 'User logged in.');

$redirect = (bool) ($user['must_change_password'] ?? false)
    ? 'change_password.html'
    : ($user['role'] === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_admin.html');

json_response([
    'success' => true,
    'message' => 'Login successful.',
    'redirect' => $redirect,
    'user' => $_SESSION['user'],
]);
