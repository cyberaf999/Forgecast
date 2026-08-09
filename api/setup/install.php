<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');

$pdo = db();
$schema = file_get_contents(__DIR__ . '/../../database/schema.sql');

if ($schema === false) {
    json_response([
        'success' => false,
        'message' => 'Schema file not found.',
    ], 500);
}

$pdo->exec($schema);

$users = [
    ['username' => 'admin', 'password' => '1234', 'role' => 'admin', 'full_name' => 'Administrator'],
    ['username' => 'cashier', 'password' => '1234', 'role' => 'cashier', 'full_name' => 'Cashier User'],
];

$statement = $pdo->prepare(
    'INSERT INTO users (username, password_hash, role, full_name)
     VALUES (:username, :password_hash, :role, :full_name)
     ON DUPLICATE KEY UPDATE
        password_hash = VALUES(password_hash),
        role = VALUES(role),
        full_name = VALUES(full_name),
        is_active = 1'
);

foreach ($users as $user) {
    $statement->execute([
        'username' => $user['username'],
        'password_hash' => password_hash($user['password'], PASSWORD_DEFAULT),
        'role' => $user['role'],
        'full_name' => $user['full_name'],
    ]);
}

json_response([
    'success' => true,
    'message' => 'Database tables and default users were created successfully.',
]);
