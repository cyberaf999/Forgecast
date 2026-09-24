<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../auth/reauth_helpers.php';

$user = require_auth();
require_method('POST');

$data = request_data();
$password = (string) ($data['current_password'] ?? '');

reauth_require_password((int) ($user['id'] ?? 0), $password);

json_response([
    'success' => true,
    'message' => 'Password verified.',
]);
