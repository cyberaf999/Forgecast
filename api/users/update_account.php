<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/account_helpers.php';

require_method('POST');
$currentUser = require_auth('admin');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$fullName = trim((string) ($data['full_name'] ?? ''));
$role = strtolower(trim((string) ($data['role'] ?? 'cashier')));
$email = trim((string) ($data['email'] ?? ''));
$contactNumber = trim((string) ($data['contact_number'] ?? ''));

if ($id <= 0 || $fullName === '' || $email === '' || $contactNumber === '') {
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

$accountStatement = db()->prepare(
    'SELECT id, username, role, full_name, email, email_verified_at, contact_number, is_active, is_archived
     FROM users
     WHERE id = :id AND role IN ("admin", "cashier")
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

if ($account['role'] === 'admin' && $role !== 'admin') {
    guard_last_active_admin(db(), $account);
}

if (mb_strlen($fullName) > 100 || !preg_match('/\p{L}/u', $fullName) || !preg_match("/^[\\p{L}\\p{M} .'-]+$/u", $fullName)) {
    json_response([
        'success' => false,
        'message' => 'Name can only contain letters, spaces, apostrophes, periods, and hyphens.',
    ], 422);
}

$duplicateNameStatement = db()->prepare(
    'SELECT id
     FROM users
     WHERE LOWER(full_name) = LOWER(:full_name) AND id <> :id
     LIMIT 1'
);
$duplicateNameStatement->execute([
    'full_name' => $fullName,
    'id' => $id,
]);

if ($duplicateNameStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Full name already exists.',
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
     WHERE LOWER(email) = LOWER(:email) AND id <> :id
     LIMIT 1'
);
$duplicateEmailStatement->execute([
    'email' => $email,
    'id' => $id,
]);

if ($duplicateEmailStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Gmail already exists.',
    ], 409);
}

if (!preg_match('/^\d{11}$/', $contactNumber)) {
    json_response([
        'success' => false,
        'message' => 'Contact number must contain exactly 11 digits.',
    ], 422);
}

$emailChanged = strcasecmp($email, (string) $account['email']) !== 0;
$pdo = db();
$statement = $pdo->prepare(
    'UPDATE users
     SET full_name = :full_name,
         role = :role,
         email_verified_at = :email_verified_at,
         email = :email,
         contact_number = :contact_number
     WHERE id = :id AND role IN ("admin", "cashier")'
);

$pdo->beginTransaction();
try {
    $statement->execute([
        'full_name' => $fullName,
        'role' => $role,
        'email_verified_at' => $emailChanged ? null : $account['email_verified_at'] ?? null,
        'email' => $email,
        'contact_number' => $contactNumber,
        'id' => $id,
    ]);
    if ($emailChanged) {
        $invalidate = $pdo->prepare(
            'UPDATE account_activation_tokens
             SET used_at = COALESCE(used_at, NOW())
             WHERE user_id = :user_id AND used_at IS NULL'
        );
        $invalidate->execute(['user_id' => $id]);
    }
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
            'email' => strtolower($email),
            'email_verified_at' => $emailChanged ? null : $account['email_verified_at'],
            'contact_number' => $contactNumber,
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
