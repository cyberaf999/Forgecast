<?php

declare(strict_types=1);

/**
 * Authenticator-app codes (TOTP, RFC 6238: HMAC-SHA1, 6 digits, 30 seconds)
 * and the pieces around them. Nothing here talks to the network, so MFA works
 * on a LAN with no internet: the phone app and the server only need clocks that
 * roughly agree (one 30-second step either way is accepted).
 *
 * Pure functions only, apart from the encryption key, so scripts can test them
 * without a database.
 */

const TOTP_PERIOD_SECONDS = 30;
const TOTP_DIGITS = 6;
const TOTP_ISSUER = 'Forgecast';
const MFA_BACKUP_CODE_COUNT = 10;
const MFA_BACKUP_CODE_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

function base32_encode(string $bytes): string
{
    $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $bits = '';
    foreach (str_split($bytes) as $byte) {
        $bits .= str_pad(decbin(ord($byte)), 8, '0', STR_PAD_LEFT);
    }
    $output = '';
    foreach (str_split($bits, 5) as $chunk) {
        $output .= $alphabet[bindec(str_pad($chunk, 5, '0'))];
    }

    return $output;
}

function base32_decode(string $text): string
{
    $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $text = strtoupper(preg_replace('/[\s=-]+/', '', $text) ?? '');
    $bits = '';
    foreach (str_split($text) as $character) {
        $index = strpos($alphabet, $character);
        if ($index === false) {
            throw new InvalidArgumentException('Invalid base32 text.');
        }
        $bits .= str_pad(decbin($index), 5, '0', STR_PAD_LEFT);
    }
    $output = '';
    foreach (str_split($bits, 8) as $chunk) {
        if (strlen($chunk) === 8) {
            $output .= chr(bindec($chunk));
        }
    }

    return $output;
}

function totp_new_secret(): string
{
    return base32_encode(random_bytes(20));
}

function totp_code(string $secretBytes, int $step): string
{
    $hash = hash_hmac('sha1', pack('J', $step), $secretBytes, true);
    $offset = ord($hash[19]) & 0x0F;
    $binary = ((ord($hash[$offset]) & 0x7F) << 24)
        | (ord($hash[$offset + 1]) << 16)
        | (ord($hash[$offset + 2]) << 8)
        | ord($hash[$offset + 3]);

    return str_pad((string) ($binary % (10 ** TOTP_DIGITS)), TOTP_DIGITS, '0', STR_PAD_LEFT);
}

/**
 * The time step the code belongs to, or null. Accepts the current step and one
 * either side for clock drift, and never a step at or before $lastUsedStep, so
 * a code seen over someone's shoulder cannot be used a second time.
 */
function totp_match(string $secretBytes, string $code, ?int $lastUsedStep = null, ?int $now = null): ?int
{
    if (!preg_match('/^\d{6}$/', $code)) {
        return null;
    }
    $current = intdiv($now ?? time(), TOTP_PERIOD_SECONDS);
    foreach ([0, -1, 1] as $drift) {
        $step = $current + $drift;
        if ($lastUsedStep !== null && $step <= $lastUsedStep) {
            continue;
        }
        if (hash_equals(totp_code($secretBytes, $step), $code)) {
            return $step;
        }
    }

    return null;
}

function totp_uri(string $secretBase32, string $accountName): string
{
    $label = rawurlencode(TOTP_ISSUER . ':' . $accountName);

    return "otpauth://totp/{$label}?secret={$secretBase32}&issuer=" . rawurlencode(TOTP_ISSUER)
        . '&algorithm=SHA1&digits=' . TOTP_DIGITS . '&period=' . TOTP_PERIOD_SECONDS;
}

function totp_format_secret(string $secretBase32): string
{
    return trim(chunk_split($secretBase32, 4, ' '));
}

/* ------------------------------------------------------------------ secrets at rest */

function mfa_key_path(): string
{
    return dirname(__DIR__, 2) . '/storage/mfa.key';
}

/**
 * 32-byte key for the stored authenticator secrets: FORGECAST_MFA_KEY in .env
 * (base64) when set, otherwise storage/mfa.key, created on first use. The
 * storage folder is closed to the web. Losing the key means every authenticator
 * has to be set up again (scripts/reset_account.php turns MFA off for one user).
 */
function mfa_encryption_key(): string
{
    static $key = null;
    if ($key !== null) {
        return $key;
    }

    $configured = function_exists('config_value') ? config_value('FORGECAST_MFA_KEY') : '';
    if ($configured !== '') {
        $raw = base64_decode($configured, true);
        if ($raw === false || strlen($raw) !== 32) {
            throw new RuntimeException('FORGECAST_MFA_KEY must be 32 bytes, base64-encoded.');
        }
        return $key = $raw;
    }

    $path = mfa_key_path();
    if (!is_file($path)) {
        $handle = @fopen($path, 'x');
        if ($handle !== false) {
            fwrite($handle, base64_encode(random_bytes(32)));
            fclose($handle);
        }
    }
    $raw = base64_decode(trim((string) @file_get_contents($path)), true);
    if ($raw === false || strlen($raw) !== 32) {
        throw new RuntimeException('The MFA key file storage/mfa.key is missing or damaged.');
    }

    return $key = $raw;
}

function mfa_encrypt_secret(string $secretBase32): string
{
    $iv = random_bytes(12);
    $tag = '';
    $cipher = openssl_encrypt($secretBase32, 'aes-256-gcm', mfa_encryption_key(), OPENSSL_RAW_DATA, $iv, $tag);
    if ($cipher === false) {
        throw new RuntimeException('Unable to encrypt the authenticator secret.');
    }

    return 'v1:' . base64_encode($iv . $tag . $cipher);
}

function mfa_decrypt_secret(string $stored): string
{
    if (!str_starts_with($stored, 'v1:')) {
        throw new RuntimeException('Unknown authenticator secret format.');
    }
    $raw = base64_decode(substr($stored, 3), true);
    if ($raw === false || strlen($raw) < 29) {
        throw new RuntimeException('The stored authenticator secret is damaged.');
    }
    $plain = openssl_decrypt(substr($raw, 28), 'aes-256-gcm', mfa_encryption_key(), OPENSSL_RAW_DATA, substr($raw, 0, 12), substr($raw, 12, 16));
    if ($plain === false) {
        throw new RuntimeException('The authenticator secret could not be read with this server\'s MFA key.');
    }

    return $plain;
}

/* ------------------------------------------------------------------ backup codes */

function mfa_new_backup_code(): string
{
    $alphabet = MFA_BACKUP_CODE_ALPHABET;
    $code = '';
    for ($i = 0; $i < 8; $i++) {
        $code .= $alphabet[random_int(0, strlen($alphabet) - 1)];
    }

    return substr($code, 0, 4) . '-' . substr($code, 4);
}

/** Lower case, letters and digits only: "ABCD-2345", "abcd 2345" and "abcd2345" are the same code. */
function mfa_normalize_backup_code(string $input): string
{
    return strtolower(preg_replace('/[^A-Za-z0-9]/', '', $input) ?? '');
}

function mfa_looks_like_backup_code(string $input): bool
{
    return (bool) preg_match('/^[' . MFA_BACKUP_CODE_ALPHABET . ']{8}$/', mfa_normalize_backup_code($input));
}
