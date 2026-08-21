<?php

declare(strict_types=1);

date_default_timezone_set('Asia/Manila');
ini_set('display_errors', '0');

ini_set('session.use_strict_mode', '1');
ini_set('session.use_only_cookies', '1');
session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
    'httponly' => true,
    'samesite' => 'Strict',
]);
session_start();

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header('Permissions-Policy: camera=(), microphone=(), geolocation=()');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; font-src 'self' data:; form-action 'self'; base-uri 'self'; frame-ancestors 'none'");

require_once __DIR__ . '/config/database.php';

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
    if (!isset($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    setcookie('XSRF-TOKEN', $_SESSION['csrf_token'], [
        'expires' => 0,
        'path' => '/',
        'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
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
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => $message], 500);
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
    $user = current_user();

    if (!$user) {
        json_response([
            'success' => false,
            'message' => 'Authentication required.',
        ], 401);
    }

    $timeoutStatement = db()->query('SELECT session_timeout_minutes FROM store_settings WHERE id = 1 LIMIT 1');
    $sessionTimeoutSeconds = max(300, min(28800, (int) $timeoutStatement->fetchColumn() * 60));
    $lastActivity = (int) ($_SESSION['last_activity'] ?? time());
    if (time() - $lastActivity > $sessionTimeoutSeconds) {
        $_SESSION = [];
        session_destroy();
        json_response(['success' => false, 'message' => 'Your session expired due to inactivity.'], 401);
    }
    $_SESSION['last_activity'] = time();

    $statement = db()->prepare(
        'SELECT id, username, role, full_name, email, contact_number, is_active, is_archived, must_change_password, session_version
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
        json_response(['success' => false, 'message' => 'Your session is no longer active.'], 401);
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

    $role = $user['role'] ?? '';
    $hasRequiredRole = $requiredRole === null
        || ($requiredRole === 'admin' && $role === 'admin')
        || ($requiredRole !== 'admin' && $role === $requiredRole);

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
