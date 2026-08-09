<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../notifications/helpers.php';

$user = require_auth();
$userId = (int) ($user['id'] ?? 0);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $statement = db()->prepare(
        'SELECT id, username, role, full_name, email, email_verified_at, contact_number,
                COALESCE(password_changed_at, created_at) AS password_changed_at
         FROM users
         WHERE id = :id
         LIMIT 1'
    );
    $statement->execute(['id' => $userId]);
    $profile = $statement->fetch();

    if (!$profile) {
        json_response([
            'success' => true,
            'profile' => $user,
        ]);
    }

    json_response([
        'success' => true,
        'profile' => [
            'id' => (int) $profile['id'],
            'username' => $profile['username'],
            'role' => $profile['role'],
            'full_name' => $profile['full_name'],
            'email' => $profile['email'],
            'email_verified_at' => $profile['email_verified_at'],
            'email_verified' => $profile['email_verified_at'] !== null,
            'contact_number' => $profile['contact_number'],
            'password_changed_at' => $profile['password_changed_at'],
        ],
    ]);
}

require_method('POST');

$data = request_data();
$fullName = trim((string) ($data['full_name'] ?? ''));
$currentPassword = (string) ($data['current_password'] ?? '');

if ($fullName === '') {
    json_response([
        'success' => false,
        'message' => 'Name is required.',
    ], 422);
}

if (preg_match('/\d/', $fullName)) {
    json_response([
        'success' => false,
        'message' => 'Name cannot contain numbers.',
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
    'id' => $userId,
]);

if ($duplicateNameStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Name already exists.',
    ], 409);
}

$currentStatement = db()->prepare(
    'SELECT email, email_verified_at, contact_number, password_hash,
            COALESCE(password_changed_at, created_at) AS password_changed_at
     FROM users
     WHERE id = :id
     LIMIT 1'
);
$currentStatement->execute(['id' => $userId]);
$currentProfile = $currentStatement->fetch();

if (!$currentProfile) {
    json_response([
        'success' => false,
        'message' => 'Profile not found.',
    ], 404);
}

$email = array_key_exists('email', $data)
    ? trim((string) $data['email'])
    : (string) ($currentProfile['email'] ?? '');
$contactNumber = array_key_exists('contact_number', $data)
    ? trim((string) $data['contact_number'])
    : (string) ($currentProfile['contact_number'] ?? '');

$emailChanged = strcasecmp($email, (string) ($currentProfile['email'] ?? '')) !== 0;
$contactChanged = $contactNumber !== (string) ($currentProfile['contact_number'] ?? '');

if ($emailChanged || $contactChanged) {
    if ($currentPassword === '') {
        json_response([
            'success' => false,
            'message' => 'Password is required to change Gmail or contact.',
        ], 403);
    }

    if (!password_verify($currentPassword, (string) $currentProfile['password_hash'])) {
        json_response([
            'success' => false,
            'message' => 'Password is incorrect.',
        ], 403);
    }
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !str_ends_with(strtolower($email), '@gmail.com')) {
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
    'id' => $userId,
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
         email = :email,
         email_verified_at = :email_verified_at,
         contact_number = :contact_number
     WHERE id = :id'
);
$statement->execute([
    'full_name' => $fullName,
    'email' => $email,
    'email_verified_at' => $emailChanged ? null : $currentProfile['email_verified_at'],
    'contact_number' => $contactNumber,
    'id' => $userId,
]);

$_SESSION['user']['full_name'] = $fullName;
$_SESSION['user']['email'] = $email;
$_SESSION['user']['contact_number'] = $contactNumber;
if ($emailChanged) {
    unset($_SESSION['email_verification']);
}

if ($emailChanged) {
    notification_attempt(static function () use ($user): void {
        notify_account_change($user, 'Sign-in email changed', 'Your sign-in email was updated and now requires verification.');
    });
}
if ($contactChanged) {
    notification_attempt(static function () use ($user): void {
        notify_account_change($user, 'Phone number changed', 'Your account phone number was updated.');
    });
}

json_response([
    'success' => true,
    'message' => 'Profile updated successfully.',
    'profile' => [
        'id' => $userId,
        'username' => $_SESSION['user']['username'] ?? '',
        'role' => $_SESSION['user']['role'] ?? 'cashier',
        'full_name' => $fullName,
        'email' => $email,
        'email_verified_at' => $emailChanged ? null : $currentProfile['email_verified_at'],
        'email_verified' => !$emailChanged && $currentProfile['email_verified_at'] !== null,
        'contact_number' => $contactNumber,
        'password_changed_at' => $currentProfile['password_changed_at'],
    ],
]);
