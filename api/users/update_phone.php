<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/reauth_helpers.php';

require_method('POST');
$user = require_auth();
$data = request_data();
$contactNumber = trim((string) ($data['contact_number'] ?? ''));
$currentPassword = (string) ($data['current_password'] ?? '');

if (!preg_match('/^\d{11}$/', $contactNumber)) {
    json_response(['success' => false, 'message' => 'Phone number must contain exactly 11 digits.'], 422);
}

$account = reauth_require_password((int) $user['id'], $currentPassword, 'Current password is incorrect.', 401);

$update = db()->prepare('UPDATE users SET contact_number = :contact_number WHERE id = :id');
$update->execute(['contact_number' => $contactNumber, 'id' => (int) $user['id']]);
$_SESSION['user']['contact_number'] = $contactNumber;

log_activity($user, 'settings', 'UPDATE', 'Updated phone number', 'The account contact number was changed.', json_encode(['contact_number' => $account['contact_number']]), json_encode(['contact_number' => $contactNumber]));
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Contact number updated', 'Your account contact number was updated.');
});

json_response(['success' => true, 'message' => 'Phone number updated successfully.']);
