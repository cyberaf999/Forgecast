<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');

$user = current_user();
if ($user) {
    log_activity($user, 'auth', 'LOGOUT', 'Logout', 'User logged out.');
}

$_SESSION = [];

if (ini_get('session.use_cookies')) {
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
}

session_destroy();
setcookie('XSRF-TOKEN', '', ['expires' => time() - 42000, 'path' => '/', 'samesite' => 'Strict']);

json_response([
    'success' => true,
    'message' => 'Logged out successfully.',
]);
