<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../notifications/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();
$otp = trim((string) ($data['otp'] ?? ''));
$verification = $_SESSION['email_verification'] ?? null;

if (!$verification || !is_array($verification) || (int) ($verification['user_id'] ?? 0) !== (int) $user['id']) {
    json_response(['success' => false, 'message' => 'Please request a new verification OTP.'], 400);
}
if ((int) ($verification['expires_at'] ?? 0) < time()) {
    unset($_SESSION['email_verification']);
    json_response(['success' => false, 'message' => 'OTP expired. Please request a new one.'], 400);
}
if ((int) ($verification['attempts'] ?? 0) >= 5) {
    unset($_SESSION['email_verification']);
    json_response(['success' => false, 'message' => 'Too many OTP attempts. Please request a new one.'], 429);
}
if (!preg_match('/^\d{6}$/', $otp)) {
    json_response(['success' => false, 'message' => 'Please enter the 6-digit OTP.'], 422);
}

$_SESSION['email_verification']['attempts'] = (int) ($verification['attempts'] ?? 0) + 1;
if (!password_verify($otp, (string) $verification['otp_hash'])) {
    json_response(['success' => false, 'message' => 'Invalid OTP.'], 401);
}

$statement = db()->prepare('SELECT email FROM users WHERE id = :id LIMIT 1');
$statement->execute(['id' => (int) $user['id']]);
$account = $statement->fetch();
if (!$account || strtolower((string) $account['email']) !== (string) $verification['email']) {
    unset($_SESSION['email_verification']);
    json_response(['success' => false, 'message' => 'Gmail changed. Please request a new OTP.'], 409);
}

$update = db()->prepare('UPDATE users SET email_verified_at = NOW() WHERE id = :id');
$update->execute(['id' => (int) $user['id']]);
unset($_SESSION['email_verification']);
log_activity($user, 'settings', 'UPDATE', 'Verified sign-in email', 'The account Gmail address was verified.');
notification_attempt(static function () use ($user): void {
    notify_account_change($user, 'Gmail verified', 'Your sign-in Gmail was verified successfully.');
});

json_response(['success' => true, 'message' => 'Gmail verified successfully.']);
