<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/email_change_helpers.php';
require_once __DIR__ . '/../config/mail.php';
require_once __DIR__ . '/../config/sms.php';

$user = require_auth();
$userId = (int) ($user['id'] ?? 0);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $statement = db()->prepare(
        'SELECT id, username, role, full_name, email, email_verified_at, contact_number,
                mfa_enabled, mfa_method, mfa_destination, mfa_enabled_at,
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

    $pendingStatement = db()->prepare(
        'SELECT new_email, expires_at
         FROM email_change_tokens
         WHERE user_id = :user_id AND used_at IS NULL AND expires_at > NOW()
         ORDER BY created_at DESC
         LIMIT 1'
    );
    $pendingStatement->execute(['user_id' => $userId]);
    $pendingEmail = $pendingStatement->fetch();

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
            'mfa_enabled' => (bool) $profile['mfa_enabled'],
            'mfa_method' => $profile['mfa_method'],
            'mfa_destination' => $profile['mfa_destination'],
            'mfa_enabled_at' => $profile['mfa_enabled_at'],
            'mfa_email_available' => mail_is_configured(),
            'mfa_sms_available' => sms_is_configured(),
            'password_changed_at' => $profile['password_changed_at'],
            'pending_email' => $pendingEmail['new_email'] ?? null,
            'pending_email_expires_at' => $pendingEmail['expires_at'] ?? null,
        ],
    ]);
}

require_method('POST');

$data = request_data();
$fullName = trim((string) ($data['full_name'] ?? ''));
$currentPassword = (string) ($data['current_password'] ?? '');

if ($fullName === '' || mb_strlen($fullName) > 100
    || !preg_match('/\p{L}/u', $fullName)
    || !preg_match("/^[\\p{L}\\p{M} .'-]+$/u", $fullName)) {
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

if ($emailChanged) {
    $cooldownSeconds = email_change_cooldown_seconds(db(), $userId);
    if ($cooldownSeconds > 0) {
        json_response([
            'success' => false,
            'message' => "Please wait {$cooldownSeconds} seconds before requesting another Gmail confirmation link.",
            'cooldown_seconds' => $cooldownSeconds,
        ], 429);
    }

    $pendingDuplicate = db()->prepare(
        'SELECT id
         FROM email_change_tokens
         WHERE LOWER(new_email) = LOWER(:email)
           AND user_id <> :id
           AND used_at IS NULL
           AND expires_at > NOW()
         LIMIT 1'
    );
    $pendingDuplicate->execute([
        'email' => $email,
        'id' => $userId,
    ]);
    if ($pendingDuplicate->fetch()) {
        json_response([
            'success' => false,
            'message' => 'This Gmail address already has a pending confirmation request.',
        ], 409);
    }
}

if (!preg_match('/^\d{11}$/', $contactNumber)) {
    json_response([
        'success' => false,
        'message' => 'Contact number must contain exactly 11 digits.',
    ], 422);
}

$pdo = db();
$pdo->beginTransaction();
try {
    $statement = $pdo->prepare(
        'UPDATE users
         SET full_name = :full_name,
             contact_number = :contact_number
         WHERE id = :id'
    );
    $statement->execute([
        'full_name' => $fullName,
        'contact_number' => $contactNumber,
        'id' => $userId,
    ]);

    if ($emailChanged) {
        $emailChangeToken = create_email_change_token($pdo, $userId, $email);
        send_email_change_confirmation([
            ...$user,
            'full_name' => $fullName,
        ], $email, $emailChangeToken);
    }

    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

$_SESSION['user']['full_name'] = $fullName;
$_SESSION['user']['contact_number'] = $contactNumber;

if ($emailChanged) {
    log_activity(
        $user,
        'settings',
        'CREATE',
        'Requested sign-in email change',
        'A confirmation link was sent to the pending Gmail address.',
        json_encode(['email' => $currentProfile['email']]),
        json_encode(['pending_email' => strtolower($email)])
    );
    notification_attempt(static function () use ($user): void {
        notify_account_change($user, 'Gmail change requested', 'Your current Gmail remains active until the new address is confirmed.');
    });
}
if ($contactChanged) {
    notification_attempt(static function () use ($user): void {
        notify_account_change($user, 'Contact number updated', 'Your account contact number was updated.');
    });
}

json_response([
    'success' => true,
    'message' => $emailChanged
        ? 'Confirmation link sent. Your current Gmail remains active until the new Gmail is confirmed.'
        : 'Profile updated successfully.',
    'email_change_pending' => $emailChanged,
    'profile' => [
        'id' => $userId,
        'username' => $_SESSION['user']['username'] ?? '',
        'role' => $_SESSION['user']['role'] ?? 'cashier',
        'full_name' => $fullName,
        'email' => $currentProfile['email'],
        'email_verified_at' => $currentProfile['email_verified_at'],
        'email_verified' => $currentProfile['email_verified_at'] !== null,
        'pending_email' => $emailChanged ? strtolower($email) : null,
        'pending_email_expires_at' => null,
        'contact_number' => $contactNumber,
        'password_changed_at' => $currentProfile['password_changed_at'],
    ],
]);
