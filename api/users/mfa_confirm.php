<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';

require_method('POST');
$user = require_auth('admin');
$data = request_data();
$otp = trim((string) ($data['otp'] ?? ''));

try {
    $challenge = mfa_verify_challenge('mfa_settings_challenge', (int) $user['id'], 'setup', $otp);
} catch (DomainException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 400);
} catch (OverflowException $exception) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'MFA settings locked', 'Too many invalid MFA OTP attempts.');
    json_response(['success' => false, 'message' => $exception->getMessage()], 429);
} catch (UnexpectedValueException $exception) {
    log_activity($user, 'auth', 'FAILED_LOGIN', 'Invalid MFA settings OTP', 'An invalid one-time code was entered.');
    json_response(['success' => false, 'message' => $exception->getMessage()], 401);
}

$method = (string) $challenge['method'];
$destination = trim((string) ($challenge['destination'] ?? ''));
if ($destination === '') {
    json_response(['success' => false, 'message' => 'The MFA destination is missing. Start again.'], 400);
}
$pdo = db();
$update = $pdo->prepare(
    'UPDATE users
     SET mfa_enabled = 1, mfa_method = :method, mfa_destination = :destination,
         mfa_enabled_at = NOW(), session_version = session_version + 1
     WHERE id = :id'
);
$update->execute(['method' => $method, 'destination' => $destination, 'id' => (int) $user['id']]);
$message = 'Multi-factor authentication enabled using ' . ($method === 'email' ? 'Gmail' : 'contact number') . '.';

$_SESSION['user']['session_version'] = (int) ($_SESSION['user']['session_version'] ?? 0) + 1;
session_regenerate_id(true);
$_SESSION['regenerated_at'] = time();
log_activity($user, 'auth', 'UPDATE', 'Enabled multi-factor authentication', $message);
notification_attempt(static function () use ($user, $message): void {
    notify_account_change($user, 'MFA enabled', $message);
});

json_response(['success' => true, 'message' => $message]);
