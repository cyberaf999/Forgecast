<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/mfa_helpers.php';

require_method('GET');

$pending = $_SESSION['mfa_login_challenge'] ?? null;
$validPurpose = is_array($pending) && (string) ($pending['purpose'] ?? '') === 'login';
$validUser = $validPurpose && (int) ($pending['user_id'] ?? 0) > 0;
$expiresAt = $validUser ? (int) ($pending['expires_at'] ?? 0) : 0;

if (!$validUser || $expiresAt <= time()) {
    unset($_SESSION['mfa_login_challenge']);
    json_response([
        'success' => true,
        'pending' => false,
    ]);
}

$method = (string) ($pending['method'] ?? '');
$destination = trim((string) ($pending['destination'] ?? ''));
if (!in_array($method, ['email', 'sms'], true) || $destination === '') {
    unset($_SESSION['mfa_login_challenge']);
    json_response([
        'success' => true,
        'pending' => false,
    ]);
}

$sentAt = (int) ($pending['sent_at'] ?? time());
$resendAfter = max(0, MFA_RESEND_COOLDOWN_SECONDS - (time() - $sentAt));
$deliveryHint = $method === 'sms'
    ? mfa_mask_phone($destination)
    : mfa_mask_email($destination);

json_response([
    'success' => true,
    'pending' => true,
    'method' => $method,
    'delivery_hint' => $deliveryHint,
    'expires_in' => max(1, $expiresAt - time()),
    'resend_after' => $resendAfter,
]);
