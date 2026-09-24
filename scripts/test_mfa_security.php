<?php

declare(strict_types=1);

// Authenticator-app MFA: code generation against the RFC 6238 test vectors,
// clock drift and replay rules, secret encryption, and backup-code handling.
// Needs no database.

putenv('FORGECAST_MFA_KEY=' . base64_encode(str_repeat("\x42", 32)));
require_once __DIR__ . '/../api/config/database.php';
require_once __DIR__ . '/../api/auth/mfa_helpers.php';

function mfa_test_assert(bool $condition, string $message): void
{
    if (!$condition) {
        fwrite(STDERR, "MFA security test failed: {$message}\n");
        exit(1);
    }
}

// RFC 6238 appendix B, SHA-1, the last six digits of the eight-digit values
$rfcSecret = '12345678901234567890';
$vectors = [59 => '287082', 1111111109 => '081804', 1111111111 => '050471', 1234567890 => '005924', 2000000000 => '279037', 20000000000 => '353130'];
foreach ($vectors as $time => $expected) {
    mfa_test_assert(totp_code($rfcSecret, intdiv($time, 30)) === $expected, "RFC 6238 vector at T={$time} must be {$expected}");
}

mfa_test_assert(base32_encode($rfcSecret) === 'GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', 'base32 must match RFC 4648');
mfa_test_assert(base32_decode('gezd gnbv-gy3t qojq gezd gnbv gy3t qojq') === $rfcSecret, 'base32 decoding must ignore case, spaces and dashes');
$secret = totp_new_secret();
mfa_test_assert(strlen($secret) === 32 && strlen(base32_decode($secret)) === 20, 'new secrets must be 160 bits');

// drift: one step either side is accepted, two is not
$now = 1_800_000_000;
$bytes = base32_decode($secret);
$step = intdiv($now, 30);
mfa_test_assert(totp_match($bytes, totp_code($bytes, $step), null, $now) === $step, 'current code must match');
mfa_test_assert(totp_match($bytes, totp_code($bytes, $step - 1), null, $now) === $step - 1, 'previous step must match (clock drift)');
mfa_test_assert(totp_match($bytes, totp_code($bytes, $step + 1), null, $now) === $step + 1, 'next step must match (clock drift)');
mfa_test_assert(totp_match($bytes, totp_code($bytes, $step - 2), null, $now) === null, 'two steps back must be refused');
mfa_test_assert(totp_match($bytes, '12345', null, $now) === null && totp_match($bytes, 'abcdef', null, $now) === null, 'malformed codes must be refused');

// replay: a code at or before the last accepted step is refused
mfa_test_assert(totp_match($bytes, totp_code($bytes, $step), $step, $now) === null, 'a code already used must be refused');
mfa_test_assert(totp_match($bytes, totp_code($bytes, $step - 1), $step - 1, $now) === null, 'an older step than the last used must be refused');
mfa_test_assert(totp_match($bytes, totp_code($bytes, $step), $step - 1, $now) === $step, 'the next unused step must still work');

// the otpauth URI the QR code carries
$uri = totp_uri($secret, 'rafael');
mfa_test_assert(str_starts_with($uri, 'otpauth://totp/Forgecast%3Arafael?secret=' . $secret), 'URI must name the issuer, account and secret');
mfa_test_assert(str_contains($uri, 'digits=6') && str_contains($uri, 'period=30'), 'URI must state 6 digits every 30 seconds');

// secrets at rest
$stored = mfa_encrypt_secret($secret);
mfa_test_assert(str_starts_with($stored, 'v1:') && !str_contains($stored, $secret), 'stored secret must be encrypted');
mfa_test_assert(mfa_decrypt_secret($stored) === $secret, 'encrypted secret must decrypt');
mfa_test_assert(mfa_encrypt_secret($secret) !== $stored, 'each encryption must use a fresh nonce');
$tampered = 'v1:' . base64_encode(substr_replace(base64_decode(substr($stored, 3)), 'X', -1));
try {
    mfa_decrypt_secret($tampered);
    mfa_test_assert(false, 'a tampered secret must not decrypt');
} catch (RuntimeException) {
}

// backup codes
$code = mfa_new_backup_code();
mfa_test_assert((bool) preg_match('/^[a-z2-9]{4}-[a-z2-9]{4}$/', $code), 'backup codes look like abcd-2345');
mfa_test_assert(!preg_match('/[01ilo]/', str_replace('-', '', $code)), 'backup codes avoid characters that are easy to misread');
mfa_test_assert(mfa_normalize_backup_code(strtoupper($code)) === mfa_normalize_backup_code(str_replace('-', ' ', $code)), 'backup codes ignore case and separators');
mfa_test_assert(mfa_looks_like_backup_code($code) && !mfa_looks_like_backup_code('123456'), 'a 6-digit app code is not a backup code');

mfa_test_assert(MFA_MAX_ATTEMPTS === 5, 'sign-in codes must stay limited to five tries');

fwrite(STDOUT, "MFA security tests passed.\n");
