<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');

$data = request_data();
$otp = trim((string) ($data['otp'] ?? ''));
$reset = $_SESSION['password_reset'] ?? null;

if (!$reset || !is_array($reset)) {
    json_response([
        'success' => false,
        'message' => 'Please request a new OTP.',
    ], 400);
}

if (($reset['expires_at'] ?? 0) < time()) {
    unset($_SESSION['password_reset']);

    json_response([
        'success' => false,
        'message' => 'OTP expired. Please request a new OTP.',
    ], 400);
}

if (($reset['attempts'] ?? 0) >= 5) {
    unset($_SESSION['password_reset']);

    json_response([
        'success' => false,
        'message' => 'Too many OTP attempts. Please request a new OTP.',
    ], 429);
}

if (!preg_match('/^\d{6}$/', $otp)) {
    json_response([
        'success' => false,
        'message' => 'Please enter the 6-digit OTP.',
    ], 422);
}

$_SESSION['password_reset']['attempts'] = (int) ($_SESSION['password_reset']['attempts'] ?? 0) + 1;

if (!password_verify($otp, (string) $reset['otp_hash'])) {
    json_response([
        'success' => false,
        'message' => 'Invalid OTP.',
    ], 401);
}

$_SESSION['password_reset']['verified'] = true;

json_response([
    'success' => true,
    'message' => 'OTP verified. You can now reset your password.',
]);
