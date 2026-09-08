<?php

declare(strict_types=1);

require_once __DIR__ . '/../api/auth/mfa_helpers.php';

function mfa_test_assert(bool $condition, string $message): void
{
    if (!$condition) {
        fwrite(STDERR, "MFA security test failed: {$message}\n");
        exit(1);
    }
}

$_SESSION = [];
mfa_test_assert(MFA_OTP_TTL_SECONDS === 300, 'OTP lifetime must remain five minutes');
mfa_test_assert(MFA_MAX_ATTEMPTS === 5, 'OTP attempts must remain limited');
mfa_test_assert(!str_contains(mfa_mask_email('administrator@gmail.com'), 'administrator'), 'email must be masked');
mfa_test_assert(str_ends_with(mfa_mask_phone('09171234567'), '4567'), 'phone hint must expose only the last four digits');

$_SESSION['valid_mfa'] = [
    'user_id' => 7,
    'purpose' => 'login',
    'method' => 'email',
    'otp_hash' => password_hash('482915', PASSWORD_DEFAULT),
    'expires_at' => time() + 60,
    'attempts' => 0,
];
$challenge = mfa_verify_challenge('valid_mfa', 7, 'login', '482915');
mfa_test_assert($challenge['method'] === 'email', 'valid OTP must return its challenge');
mfa_test_assert(!isset($_SESSION['valid_mfa']), 'verified OTP must be single use');

$_SESSION['invalid_mfa'] = [
    'user_id' => 8,
    'purpose' => 'setup',
    'method' => 'sms',
    'otp_hash' => password_hash('135790', PASSWORD_DEFAULT),
    'expires_at' => time() + 60,
    'attempts' => 0,
];
try {
    mfa_verify_challenge('invalid_mfa', 8, 'setup', '000000');
    mfa_test_assert(false, 'invalid OTP must be rejected');
} catch (UnexpectedValueException) {
    mfa_test_assert($_SESSION['invalid_mfa']['attempts'] === 1, 'invalid OTP must increment attempts');
}

fwrite(STDOUT, "MFA security tests passed.\n");

