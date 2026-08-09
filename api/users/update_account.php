<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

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
    'SELECT id, role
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

if (preg_match('/\d/', $fullName)) {
    json_response([
        'success' => false,
        'message' => 'Full name cannot contain numbers.',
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

if (!preg_match('/^[0-9+()\-\s]{7,20}$/', $contactNumber)) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid contact number.',
    ], 422);
}

$statement = db()->prepare(
    'UPDATE users
     SET full_name = :full_name,
         role = :role,
         email = :email,
         contact_number = :contact_number
     WHERE id = :id AND role IN ("admin", "cashier")'
);

$statement->execute([
    'full_name' => $fullName,
    'role' => $role,
    'email' => $email,
    'contact_number' => $contactNumber,
    'id' => $id,
]);

json_response([
    'success' => true,
    'message' => 'Account updated successfully.',
]);
