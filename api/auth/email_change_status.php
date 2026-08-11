<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/email_change_helpers.php';

require_method('POST');
$token = trim((string) (request_data()['token'] ?? ''));
$change = find_email_change(db(), $token);

if (!email_change_is_valid($change)) {
    json_response([
        'success' => false,
        'message' => 'This Gmail confirmation link is invalid, expired, or already used.',
    ], 410);
}

json_response([
    'success' => true,
    'change' => [
        'full_name' => $change['full_name'],
        'new_email' => mask_activation_email((string) $change['new_email']),
        'expires_at' => $change['expires_at'],
    ],
]);
