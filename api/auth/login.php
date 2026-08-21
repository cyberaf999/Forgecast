<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../settings/helpers.php';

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
    'SELECT id, username, password_hash, role, full_name, email, contact_number, is_active, is_archived, must_change_password, session_version
     FROM users
     WHERE username = :username
     LIMIT 1'
);
$statement->execute(['username' => $username]);
$user = $statement->fetch();

if (!$user) {
    record_failed_login($username, $ipAddress);
    log_activity([
        'username' => $username ?: 'unknown',
        'full_name' => $username ?: 'Unknown user',
        'role' => 'unknown',
    ], 'auth', 'FAILED_LOGIN', 'Failed login', 'Username not found.');
    notification_attempt(static function () use ($username, $ipAddress): void {
        notify_failed_login_attempt($username, 'Username not found.', $ipAddress);
    });

    json_response([
        'success' => false,
        'message' => 'Invalid username or password.',
    ], 401);
}

$cooldown = active_login_cooldown($username, $ipAddress);

if ($cooldown) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Login blocked by cooldown', 'Too many failed attempts.');
    notification_attempt(static function () use ($username, $ipAddress): void {
        notify_failed_login_attempt($username, 'Login blocked by cooldown.', $ipAddress);
    });

    json_response([
        'success' => false,
        'message' => cooldown_message($cooldown['seconds_remaining']),
        'cooldown_seconds' => $cooldown['seconds_remaining'],
    ], 429);
}

if ((bool) ($user['is_archived'] ?? false)) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Archived account login blocked', 'Archived account attempted to sign in.');
    notification_attempt(static function () use ($username, $ipAddress): void {
        notify_failed_login_attempt($username, 'Archived account attempted to sign in.', $ipAddress);
    });

    json_response([
        'success' => false,
        'message' => 'This account has been archived. Please contact the admin.',
        'account_status' => 'archived',
    ], 403);
}

if (!(bool) $user['is_active']) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Disabled account login blocked', 'Disabled account attempted to sign in.');
    notification_attempt(static function () use ($username, $ipAddress): void {
        notify_failed_login_attempt($username, 'Disabled account attempted to sign in.', $ipAddress);
    });

    json_response([
        'success' => false,
        'message' => 'This account is disabled. Please contact the admin.',
        'account_status' => 'disabled',
    ], 403);
}

if (!password_verify($password, $user['password_hash'])) {
    $cooldown = record_failed_login($username, $ipAddress);
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Failed login', 'Incorrect password.');
    notification_attempt(static function () use ($username, $ipAddress): void {
        notify_failed_login_attempt($username, 'Incorrect password.', $ipAddress);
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

clear_login_attempts($username, $ipAddress);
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
];
$_SESSION['last_activity'] = time();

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
