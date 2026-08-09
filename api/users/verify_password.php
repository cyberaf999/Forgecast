<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

$user = require_auth();
require_method('POST');

$data = request_data();
$password = (string) ($data['current_password'] ?? '');

if ($password === '') {
    json_response([
        'success' => false,
        'message' => 'Password is required.',
    ], 422);
}

$statement = db()->prepare(
    'SELECT password_hash
     FROM users
     WHERE id = :id
     LIMIT 1'
);
$statement->execute(['id' => (int) ($user['id'] ?? 0)]);
$profile = $statement->fetch();

if (!$profile || !password_verify($password, (string) $profile['password_hash'])) {
    json_response([
        'success' => false,
        'message' => 'Password is incorrect.',
    ], 403);
}

json_response([
    'success' => true,
    'message' => 'Password verified.',
]);
