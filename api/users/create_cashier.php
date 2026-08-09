<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
require_auth('admin');

$data = request_data();

$fullName = trim((string) ($data['full_name'] ?? ''));
$username = trim((string) ($data['username'] ?? ''));
$role = strtolower(trim((string) ($data['role'] ?? 'cashier')));
$email = trim((string) ($data['email'] ?? ''));
$contactNumber = trim((string) ($data['contact_number'] ?? ''));

if ($fullName === '' || $username === '' || $email === '' || $contactNumber === '') {
    json_response([
        'success' => false,
        'message' => 'Please complete all required fields.',
    ], 422);
}

if (!in_array($role, ['admin', 'cashier'], true)) {
    json_response([
        'success' => false,
        'message' => 'Please select a valid role.',
    ], 422);
}

if (preg_match('/\d/', $fullName)) {
    json_response([
        'success' => false,
        'message' => 'Full name cannot contain numbers.',
    ], 422);
}

if (!preg_match('/^[a-zA-Z0-9_]{3,50}$/', $username)) {
    json_response([
        'success' => false,
        'message' => 'Username must be 3-50 characters and use letters, numbers, or underscore only.',
    ], 422);
}

$duplicateNameStatement = db()->prepare(
    'SELECT id
     FROM users
     WHERE LOWER(full_name) = LOWER(:full_name)
     LIMIT 1'
);
$duplicateNameStatement->execute(['full_name' => $fullName]);

if ($duplicateNameStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Full name already exists.',
    ], 409);
}

$duplicateUsernameStatement = db()->prepare(
    'SELECT id
     FROM users
     WHERE LOWER(username) = LOWER(:username)
     LIMIT 1'
);
$duplicateUsernameStatement->execute(['username' => $username]);

if ($duplicateUsernameStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Username already exists.',
    ], 409);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || !str_ends_with(strtolower($email), '@gmail.com')) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid Gmail address.',
    ], 422);
}

$duplicateEmailStatement = db()->prepare(
    'SELECT id
     FROM users
     WHERE LOWER(email) = LOWER(:email)
     LIMIT 1'
);
$duplicateEmailStatement->execute(['email' => $email]);

if ($duplicateEmailStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Gmail already exists.',
    ], 409);
}

if (!preg_match('/^[0-9+()\\-\\s]{7,20}$/', $contactNumber)) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid contact number.',
    ], 422);
}

$temporaryPassword = 'Temp@' . bin2hex(random_bytes(4));

$statement = db()->prepare(
    'INSERT INTO users (username, password_hash, role, full_name, email, contact_number, is_active, must_change_password)
     VALUES (:username, :password_hash, :role, :full_name, :email, :contact_number, 1, 1)'
);

try {
    $statement->execute([
        'username' => $username,
        'password_hash' => password_hash($temporaryPassword, PASSWORD_DEFAULT),
        'role' => $role,
        'full_name' => $fullName,
        'email' => $email,
        'contact_number' => $contactNumber,
    ]);
} catch (PDOException $exception) {
    $errorMessage = strtolower($exception->getMessage());

    $message = str_contains($errorMessage, 'duplicate')
        ? 'Username or Gmail already exists.'
        : 'Failed to create account.';

    json_response([
        'success' => false,
        'message' => $message,
    ], 409);
}

json_response([
    'success' => true,
    'message' => ucfirst($role) . ' account created successfully.',
    'user_id' => (int) db()->lastInsertId(),
    'temporary_password' => $temporaryPassword,
]);
