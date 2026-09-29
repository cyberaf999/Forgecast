<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/account_helpers.php';

require_method('POST');
$currentUser = require_auth('manager');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$fullName = trim((string) ($data['full_name'] ?? ''));
$role = strtolower(trim((string) ($data['role'] ?? 'cashier')));
$email = trim((string) ($data['email'] ?? ''));
$contactNumber = trim((string) ($data['contact_number'] ?? ''));

// Email and contact number are optional for cashiers; managers keep an email.
if ($id <= 0 || $fullName === '' || ($role === 'manager' && $email === '')) {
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

$accountStatement = db()->prepare(
    'SELECT id, username, role, full_name, email, email_verified_at, contact_number, is_active, is_archived
     FROM users
     WHERE id = :id AND role IN ("manager", "cashier")
     LIMIT 1'
);
$accountStatement->execute([
    'id' => $id,
]);

$account = $accountStatement->fetch();

if (!$account) {
    json_response([
        'success' => false,
        'message' => 'Account not found.',
    ], 404);
}

if ($id === (int) ($currentUser['id'] ?? 0) && $role !== (string) $account['role']) {
    json_response([
        'success' => false,
        'message' => 'You cannot change your own role.',
    ], 403);
}

if ($account['role'] === 'manager' && $role !== 'manager') {
    guard_last_active_manager(db(), $account);
}

if (mb_strlen($fullName) > 100 || !preg_match('/\p{L}/u', $fullName) || !preg_match("/^[\\p{L}\\p{M} .'-]+$/u", $fullName)) {
    json_response([
        'success' => false,
        'message' => 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.',
    ], 422);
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
     WHERE LOWER(email) = LOWER(:email) AND id <> :id
     LIMIT 1'
);
$duplicateEmailStatement->execute([
    'email' => $email,
    'id' => $id,
]);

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

$emailChanged = strcasecmp($email, (string) $account['email']) !== 0;
$storedEmail = $email !== '' ? strtolower($email) : null;
$storedContact = $contactNumber !== '' ? $contactNumber : null;
$pdo = db();
$statement = $pdo->prepare(
    'UPDATE users
     SET full_name = :full_name,
         role = :role,
         email_verified_at = :email_verified_at,
         email = :email,
         contact_number = :contact_number
     WHERE id = :id AND role IN ("manager", "cashier")'
);

$pdo->beginTransaction();
try {
    $statement->execute([
        'full_name' => $fullName,
        'role' => $role,
        'email_verified_at' => $emailChanged ? null : $account['email_verified_at'] ?? null,
        'email' => $storedEmail,
        'contact_number' => $storedContact,
        'id' => $id,
    ]);
    log_activity(
        $currentUser,
        'accounts',
        'UPDATE',
        'Updated account',
        $fullName,
        json_encode($account, JSON_UNESCAPED_UNICODE),
        json_encode([
            'id' => $id,
            'username' => $account['username'],
            'role' => $role,
            'full_name' => $fullName,
            'email' => $storedEmail,
            'email_verified_at' => $emailChanged ? null : $account['email_verified_at'],
            'contact_number' => $storedContact,
        ], JSON_UNESCAPED_UNICODE)
    );
    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

json_response([
    'success' => true,
    'message' => 'Account updated successfully.',
]);
