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
            mfa_enabled, mfa_method, mfa_secret, mfa_last_step,
            (temp_password_expires_at IS NOT NULL AND temp_password_expires_at < NOW()) AS temp_password_expired
     FROM users
     WHERE username = :username
     LIMIT 1'
);
$statement->execute(['username' => $username]);
$user = $statement->fetch();

// The column is collated case-insensitively, so the row above can come back for a
// name that was merely spelled differently - 'MaNager' for 'manager'. The sign-in
// wants the name as it was issued.
//
// Dropping the row here rather than refusing separately is deliberate: everything
// below then treats it as a name that does not exist, so the message, the dummy
// password hash that keeps the timing flat, and the lockout key are all the same
// as for any unknown name. Nothing says the account is there under another
// spelling. Creating accounts stays case-insensitive, so 'Manager' can still never
// be registered beside 'manager'.
if ($user && (string) $user['username'] !== $username) {
    $user = false;
}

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

// A temporary password is good for 24 hours; after that the manager
// issues a new one (User Accounts > Reset).
if ((bool) ($user['must_change_password'] ?? false) && (bool) ($user['temp_password_expired'] ?? false)) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Expired temporary password', 'The temporary password was older than 24 hours.');
    json_response([
        'success' => false,
        'message' => 'This temporary password has expired. Ask the manager for a new one.',
    ], 403);
}

if (mfa_is_active($user)) {
    session_regenerate_id(true);
    unset($_SESSION['user']);
    $challenge = mfa_start_login_challenge($user);

    log_activity($user, 'auth', 'CREATE', 'MFA sign-in started', 'Password verified; waiting for the authenticator code.');
    json_response([
        'success' => true,
        'message' => 'Enter the code from your authenticator app to finish signing in.',
        'mfa_required' => true,
        'redirect' => 'verify_mfa.html',
        'method' => $challenge['method'],
        'expires_in' => $challenge['expires_in'],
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
];
$_SESSION['last_activity'] = time();
$_SESSION['created_at'] = time();
$_SESSION['regenerated_at'] = time();

log_activity($user, 'auth', 'LOGIN', 'Successful login', 'User logged in.');

$redirect = (bool) ($user['must_change_password'] ?? false)
    ? 'change_password.html'
    : ($user['role'] === 'cashier' ? 'dashboard_cashier.html' : 'dashboard_manager.html');

json_response([
    'success' => true,
    'message' => 'Login successful.',
    'redirect' => $redirect,
    'user' => $_SESSION['user'],
]);
