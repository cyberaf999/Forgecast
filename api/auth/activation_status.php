<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/activation_helpers.php';

require_method('POST');
$data = request_data();
$token = trim((string) ($data['token'] ?? ''));
$activation = find_account_activation(db(), $token);

if (!account_activation_is_valid($activation)) {
    json_response([
        'success' => false,
        'message' => 'This activation link is invalid, expired, or already used.',
    ], 410);
}

json_response([
    'success' => true,
    'account' => [
        'full_name' => $activation['full_name'],
        'username' => $activation['username'],
        'email' => mask_activation_email((string) $activation['email']),
        'role' => $activation['role'],
    ],
]);
