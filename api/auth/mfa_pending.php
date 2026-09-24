<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/mfa_helpers.php';

require_method('GET');

$pending = $_SESSION['mfa_login_challenge'] ?? null;
$valid = is_array($pending)
    && (string) ($pending['purpose'] ?? '') === 'login'
    && (int) ($pending['user_id'] ?? 0) > 0
    && (int) ($pending['expires_at'] ?? 0) > time();

if (!$valid) {
    unset($_SESSION['mfa_login_challenge']);
    json_response(['success' => true, 'pending' => false]);
}

json_response([
    'success' => true,
    'pending' => true,
    'method' => 'totp',
    'expires_in' => max(1, (int) $pending['expires_at'] - time()),
    'attempts_left' => max(0, MFA_MAX_ATTEMPTS - (int) ($pending['attempts'] ?? 0)),
]);
