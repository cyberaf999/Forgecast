<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../auth/password_policy.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$currentUser = require_auth('manager');

$data = request_data();

$fullName = trim((string) ($data['full_name'] ?? ''));
$username = trim((string) ($data['username'] ?? ''));
$role = strtolower(trim((string) ($data['role'] ?? 'cashier')));
$email = trim((string) ($data['email'] ?? ''));
$contactNumber = trim((string) ($data['contact_number'] ?? ''));

// Email and contact number are optional for cashiers on a LAN-only system;
// the manager keeps an email for the forgotten-password code.
if ($fullName === '' || $username === '' || ($role === 'manager' && $email === '')) {
    json_response([
        'success' => false,
        'message' => 'Please complete all required fields.',
    ], 422);
}

if (!in_array($role, ['manager', 'cashier'], true)) {
    json_response([
        'success' => false,
        'message' => 'Please select a valid role.',
    ], 422);
}

if (mb_strlen($fullName) > 100 || !preg_match('/\p{L}/u', $fullName) || !preg_match("/^[\\p{L}\\p{M} .'-]+$/u", $fullName)) {
    json_response([
        'success' => false,
        'message' => 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.',
    ], 422);
}

if (!preg_match('/^[a-zA-Z0-9_]{3,50}$/', $username)) {
    json_response([
        'success' => false,
        'message' => 'Username must be 3-50 characters and use letters, numbers, or underscore only.',
    ], 422);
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

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid email address.',
    ], 422);
}

$duplicateEmailStatement = db()->prepare(
    'SELECT id
     FROM users
     WHERE LOWER(email) = LOWER(:email)
     LIMIT 1'
);
$duplicateEmailStatement->execute(['email' => $email]);

if ($email !== '' && $duplicateEmailStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'That email address is already used by another account.',
    ], 409);
}

if ($contactNumber !== '' && !preg_match('/^\d{11}$/', $contactNumber)) {
    json_response([
        'success' => false,
        'message' => 'Contact number must contain exactly 11 digits.',
    ], 422);
}

$temporaryPassword = 'Temp@' . bin2hex(random_bytes(4));

$pdo = db();
$statement = $pdo->prepare(
    'INSERT INTO users (username, password_hash, role, full_name, email, contact_number, is_active, must_change_password, temp_password_expires_at)
     VALUES (:username, :password_hash, :role, :full_name, :email, :contact_number, 1, 1, DATE_ADD(NOW(), INTERVAL 24 HOUR))'
);

try {
    $pdo->beginTransaction();
    $statement->execute([
        'username' => $username,
        'password_hash' => hash_account_password($temporaryPassword),
        'role' => $role,
        'full_name' => $fullName,
        'email' => $email !== '' ? strtolower($email) : null,
        'contact_number' => $contactNumber !== '' ? $contactNumber : null,
    ]);
    $userId = (int) $pdo->lastInsertId();
    log_activity(
        $currentUser,
        'accounts',
        'CREATE',
        'Added account',
        $fullName,
        null,
        json_encode([
            'id' => $userId,
            'username' => $username,
            'role' => $role,
            'full_name' => $fullName,
            'email' => $email !== '' ? strtolower($email) : null,
            'contact_number' => $contactNumber !== '' ? $contactNumber : null,
        ], JSON_UNESCAPED_UNICODE)
    );
    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    $errorMessage = strtolower($exception->getMessage());

    $message = str_contains($errorMessage, 'duplicate')
        ? 'Username or email already exists.'
        : 'Failed to create account.';

    json_response([
        'success' => false,
        'message' => $message,
    ], 409);
}

json_response([
    'success' => true,
    'message' => ucfirst($role) . ' account created. Give the temporary password to the user securely; it works for 24 hours.',
    'user_id' => $userId,
    'activation_sent' => false,
    'temporary_password' => $temporaryPassword,
]);
