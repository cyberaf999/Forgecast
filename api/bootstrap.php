<?php

declare(strict_types=1);

date_default_timezone_set('Asia/Manila');
ini_set('display_errors', '0');

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/logger.php';

$requestIsHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
$forceHttps = filter_var(config_value('FORGECAST_FORCE_HTTPS', '0'), FILTER_VALIDATE_BOOLEAN);
if (PHP_SAPI !== 'cli' && $forceHttps && !$requestIsHttps) {
    $host = (string) ($_SERVER['HTTP_HOST'] ?? '');
    $requestUri = (string) ($_SERVER['REQUEST_URI'] ?? '/');
    if (!preg_match('/^[A-Za-z0-9.-]+(?::\d+)?$/', $host)) {
        http_response_code(400);
        exit('Invalid request host.');
    }
    header('Location: https://' . $host . $requestUri, true, 308);
    exit;
}

$absoluteSessionMinutes = max(30, min(1440, (int) config_value('FORGECAST_SESSION_ABSOLUTE_MINUTES', '480')));
$absoluteSessionSeconds = $absoluteSessionMinutes * 60;

ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
ini_set('session.gc_maxlifetime', (string) $absoluteSessionSeconds);
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => $requestIsHttps,
    'httponly' => true,
    'samesite' => 'Strict',
]);
session_start();

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; font-src 'self' data:; form-action 'self'; base-uri 'self'; frame-ancestors 'none'");
if ($requestIsHttps) {
    header('Strict-Transport-Security: max-age=31536000');
}

function json_response(array $payload, int $statusCode = 200): void
{
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($payload);
    exit;
}

function csrf_token(): string
{
    global $requestIsHttps;

    if (!isset($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    setcookie('XSRF-TOKEN', $_SESSION['csrf_token'], [
        'expires' => 0,
        'path' => '/',
        'secure' => $requestIsHttps,
        'httponly' => false,
        'samesite' => 'Strict',
    ]);

    return $_SESSION['csrf_token'];
}

function require_same_origin(): void
{
    $origin = trim((string) ($_SERVER['HTTP_ORIGIN'] ?? ''));
    if ($origin === '') {
        return;
    }

    $host = (string) ($_SERVER['HTTP_HOST'] ?? '');
    $originHost = (string) (parse_url($origin, PHP_URL_HOST) ?? '');
    $originPort = parse_url($origin, PHP_URL_PORT);
    $expectedHost = $originPort ? $originHost . ':' . $originPort : $originHost;

    if ($host === '' || !hash_equals(strtolower($host), strtolower($expectedHost))) {
        json_response(['success' => false, 'message' => 'Invalid request origin.'], 403);
    }
}

function require_csrf_token(): void
{
    $expected = csrf_token();
    $provided = (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    if ($provided === '' || !hash_equals($expected, $provided)) {
        json_response(['success' => false, 'message' => 'Invalid or expired security token. Refresh and try again.'], 403);
    }
}

function server_error(Throwable $exception, string $message = 'Unexpected server error.'): void
{
    forgecast_log('unhandled server error', $exception);
    json_response(['success' => false, 'message' => $message], 500);
}

/**
 * Request-scoped store settings cache.
 *
 * store_settings is a single fixed row read on nearly every authenticated
 * request (and again by feature endpoints). Caching it for the lifetime of one
 * request removes the repeated round-trips without risking stale data across
 * requests.
 *
 * @return array<string,mixed>
 */
function store_settings_cached(bool $refresh = false): array
{
    static $cache = null;
    if ($cache === null || $refresh) {
        $cache = db()->query('SELECT * FROM store_settings WHERE id = 1 LIMIT 1')->fetch() ?: [];
    }

    return $cache;
}

/**
 * Drop the request-scoped store settings cache after a write so later reads in
 * the same request (activity-log snapshots, API responses) see fresh values.
 */
function store_settings_forget(): void
{
    store_settings_cached(true);
}

/**
 * Insert a row whose unique document number (receipt/return/PO number, etc.)
 * is generated at insert time, retrying with a freshly generated number if a
 * duplicate-key collision occurs instead of failing the whole request.
 *
 * Document numbers are timestamp + random suffixes, so a collision only
 * happens when two inserts land in the same second and roll the same random
 * value — rare, but real under concurrent cashiers, and previously surfaced
 * as a generic "failed to complete sale" that discarded the whole cart.
 *
 * @param callable():string        $generateNumber Produces one candidate number per attempt.
 * @param callable(string):void    $attemptInsert  Executes the insert for that candidate; must let a duplicate-key failure propagate as PDOException.
 */
function insert_with_unique_number(callable $generateNumber, callable $attemptInsert, int $maxAttempts = 5): string
{
    $lastException = null;

    for ($attempt = 1; $attempt <= $maxAttempts; $attempt++) {
        $candidate = $generateNumber();
        try {
            $attemptInsert($candidate);
            return $candidate;
        } catch (PDOException $exception) {
            if ($exception->getCode() !== '23000') {
                throw $exception;
            }
            $lastException = $exception;
        }
    }

    throw $lastException;
}

function request_data(): array
{
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';

    if (stripos($contentType, 'application/json') !== false) {
        $rawInput = file_get_contents('php://input');
        $decoded = json_decode($rawInput ?: '[]', true);

        return is_array($decoded) ? $decoded : [];
    }

    return $_POST;
}

function require_method(string $method): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== strtoupper($method)) {
        json_response([
            'success' => false,
            'message' => 'Method not allowed.',
        ], 405);
    }

    if (!in_array(strtoupper($method), ['GET', 'HEAD', 'OPTIONS'], true)) {
        require_same_origin();
        require_csrf_token();
    }
}

function current_user(): ?array
{
    return $_SESSION['user'] ?? null;
}

function require_auth(?string $requiredRole = null): array
{
    global $absoluteSessionSeconds;

    $user = current_user();

    if (!$user) {
        json_response([
            'success' => false,
            'message' => 'Authentication required.',
            'code' => 'AUTH_SESSION_INVALID',
        ], 401);
    }

    $now = time();
    $sessionCreatedAt = (int) ($_SESSION['created_at'] ?? $now);
    $_SESSION['created_at'] = $sessionCreatedAt;
    if ($now - $sessionCreatedAt > $absoluteSessionSeconds) {
        $_SESSION = [];
        session_destroy();
        json_response([
            'success' => false,
            'message' => 'Your session expired. Please sign in again.',
            'code' => 'AUTH_SESSION_INVALID',
        ], 401);
    }

    $sessionTimeoutMinutes = (int) (store_settings_cached()['session_timeout_minutes'] ?? 0);
    $sessionTimeoutSeconds = max(300, min(28800, $sessionTimeoutMinutes * 60));
    $lastActivity = (int) ($_SESSION['last_activity'] ?? $now);
    if ($now - $lastActivity > $sessionTimeoutSeconds) {
        $_SESSION = [];
        session_destroy();
        json_response([
            'success' => false,
            'message' => 'Your session expired due to inactivity.',
            'code' => 'AUTH_SESSION_INVALID',
        ], 401);
    }
    $_SESSION['last_activity'] = $now;

    $lastRegeneration = (int) ($_SESSION['regenerated_at'] ?? $sessionCreatedAt);
    if ($now - $lastRegeneration >= 1800) {
        session_regenerate_id(true);
        $_SESSION['regenerated_at'] = $now;
    }

    $statement = db()->prepare(
        'SELECT id, username, role, full_name, email, contact_number, is_active, is_archived,
                must_change_password, session_version, mfa_enabled, mfa_method
         FROM users WHERE id = :id LIMIT 1'
    );
    $statement->execute(['id' => (int) ($user['id'] ?? 0)]);
    $freshUser = $statement->fetch();

    if (!$freshUser
        || !(bool) $freshUser['is_active']
        || (bool) $freshUser['is_archived']
        || (int) ($user['session_version'] ?? 0) !== (int) $freshUser['session_version']) {
        $_SESSION = [];
        session_destroy();
        json_response([
            'success' => false,
            'message' => 'Your session is no longer active.',
            'code' => 'AUTH_SESSION_INVALID',
        ], 401);
    }

    $_SESSION['user'] = [
        'id' => (int) $freshUser['id'],
        'username' => $freshUser['username'],
        'role' => $freshUser['role'],
        'full_name' => $freshUser['full_name'],
        'email' => $freshUser['email'],
        'contact_number' => $freshUser['contact_number'],
        'must_change_password' => (bool) $freshUser['must_change_password'],
        'session_version' => (int) $freshUser['session_version'],
        'mfa_enabled' => (bool) $freshUser['mfa_enabled'],
        'mfa_method' => $freshUser['mfa_method'],
    ];
    $user = $_SESSION['user'];

    $script = str_replace('\\', '/', (string) ($_SERVER['SCRIPT_NAME'] ?? ''));
    $passwordChangeAllowed = str_ends_with($script, '/auth/change_initial_password.php')
        || str_ends_with($script, '/auth/logout.php')
        || str_ends_with($script, '/auth/session.php');
    if ($user['must_change_password'] && !$passwordChangeAllowed) {
        json_response([
            'success' => false,
            'message' => 'You must change your temporary password first.',
            'must_change_password' => true,
        ], 403);
    }

    // Both branches of the old two-case test reduced to the same comparison. It
    // was left over from a super_admin role that satisfied an manager requirement;
    // with that role gone, a required role is simply the role you must hold.
    $role = $user['role'] ?? '';
    $hasRequiredRole = $requiredRole === null || $role === $requiredRole;

    if (!$hasRequiredRole) {
        json_response([
            'success' => false,
            'message' => 'You do not have permission for this action.',
        ], 403);
    }

    return $user;
}

set_exception_handler(static function (Throwable $exception): void {
    server_error($exception);
});

csrf_token();
