<?php

declare(strict_types=1);

/**
 * Multi-factor sign-in with an authenticator app (see totp.php) and one-use
 * backup codes. Gmail and SMS codes were removed: the store runs on a LAN and
 * those needed the internet to arrive, so a dropped connection locked an
 * administrator out.
 */

require_once __DIR__ . '/totp.php';

const MFA_MAX_ATTEMPTS = 5;
const MFA_LOGIN_TTL_SECONDS = 300;
const MFA_SETUP_TTL_SECONDS = 600;

function mfa_is_active(array $account): bool
{
    return (bool) ($account['mfa_enabled'] ?? false)
        && (string) ($account['mfa_method'] ?? '') === 'totp'
        && (string) ($account['mfa_secret'] ?? '') !== '';
}

/** Password was right; the sign-in waits for an authenticator or backup code. */
function mfa_start_login_challenge(array $account): array
{
    $_SESSION['mfa_login_challenge'] = [
        'user_id' => (int) $account['id'],
        'purpose' => 'login',
        'method' => 'totp',
        'expires_at' => time() + MFA_LOGIN_TTL_SECONDS,
        'attempts' => 0,
    ];

    return ['method' => 'totp', 'expires_in' => MFA_LOGIN_TTL_SECONDS];
}

/**
 * Checks a sign-in code: 6 digits from the app, or a backup code. Returns
 * ['via' => 'totp'|'backup', 'backup_remaining' => int|null].
 *
 * @throws DomainException          the request expired or the input is not a code
 * @throws OverflowException        too many wrong codes; sign in again
 * @throws UnexpectedValueException wrong code
 */
function mfa_verify_login_code(array $account, string $input): array
{
    $challenge = $_SESSION['mfa_login_challenge'] ?? null;
    $userId = (int) ($account['id'] ?? 0);
    if (!is_array($challenge) || (int) ($challenge['user_id'] ?? 0) !== $userId || ($challenge['purpose'] ?? '') !== 'login') {
        throw new DomainException('Your sign-in request expired. Sign in again.');
    }
    if ((int) ($challenge['expires_at'] ?? 0) < time()) {
        unset($_SESSION['mfa_login_challenge']);
        throw new DomainException('Your sign-in request expired. Sign in again.');
    }

    $input = trim($input);
    $digits = preg_replace('/\s+/', '', $input) ?? '';
    $isAppCode = (bool) preg_match('/^\d{6}$/', $digits);
    if (!$isAppCode && !mfa_looks_like_backup_code($input)) {
        throw new DomainException('Enter the 6-digit code from your authenticator app, or one of your backup codes.');
    }

    $attempts = (int) ($challenge['attempts'] ?? 0) + 1;
    $_SESSION['mfa_login_challenge']['attempts'] = $attempts;

    if ($isAppCode) {
        $step = totp_match(base32_decode(mfa_decrypt_secret((string) $account['mfa_secret'])), $digits, isset($account['mfa_last_step']) ? (int) $account['mfa_last_step'] : null);
        if ($step !== null && mfa_claim_step($userId, $step)) {
            unset($_SESSION['mfa_login_challenge']);
            return ['via' => 'totp', 'backup_remaining' => null];
        }
    } elseif (mfa_use_backup_code($userId, $input)) {
        unset($_SESSION['mfa_login_challenge']);
        return ['via' => 'backup', 'backup_remaining' => mfa_backup_codes_remaining($userId)];
    }

    if ($attempts >= MFA_MAX_ATTEMPTS) {
        unset($_SESSION['mfa_login_challenge']);
        throw new OverflowException('Too many incorrect codes. Sign in again.');
    }
    throw new UnexpectedValueException($isAppCode
        ? 'That code is not correct. Check that you are using the Forgecast entry in your app and try the newest code.'
        : 'That backup code is not correct or was already used.');
}

/** Records the step a code was accepted at; false when that step (or a later one) was already used. */
function mfa_claim_step(int $userId, int $step): bool
{
    $statement = db()->prepare(
        'UPDATE users SET mfa_last_step = :step
         WHERE id = :id AND (mfa_last_step IS NULL OR mfa_last_step < :step_again)'
    );
    $statement->execute(['step' => $step, 'step_again' => $step, 'id' => $userId]);

    return $statement->rowCount() === 1;
}

/** Replaces the user's backup codes and returns the new ones; they are only ever shown this once. */
function mfa_generate_backup_codes(int $userId): array
{
    $codes = [];
    while (count($codes) < MFA_BACKUP_CODE_COUNT) {
        $codes[mfa_new_backup_code()] = true;
    }
    $codes = array_keys($codes);

    db()->prepare('DELETE FROM mfa_backup_codes WHERE user_id = :user_id')->execute(['user_id' => $userId]);
    $insert = db()->prepare('INSERT INTO mfa_backup_codes (user_id, code_hash) VALUES (:user_id, :code_hash)');
    foreach ($codes as $code) {
        $insert->execute([
            'user_id' => $userId,
            'code_hash' => password_hash(mfa_normalize_backup_code($code), PASSWORD_DEFAULT),
        ]);
    }

    return $codes;
}

function mfa_use_backup_code(int $userId, string $input): bool
{
    $normalized = mfa_normalize_backup_code($input);
    $statement = db()->prepare('SELECT id, code_hash FROM mfa_backup_codes WHERE user_id = :user_id AND used_at IS NULL');
    $statement->execute(['user_id' => $userId]);
    foreach ($statement->fetchAll() as $row) {
        if (password_verify($normalized, (string) $row['code_hash'])) {
            $use = db()->prepare('UPDATE mfa_backup_codes SET used_at = NOW() WHERE id = :id AND used_at IS NULL');
            $use->execute(['id' => (int) $row['id']]);
            return $use->rowCount() === 1;
        }
    }

    return false;
}

function mfa_backup_codes_remaining(int $userId): int
{
    $statement = db()->prepare('SELECT COUNT(*) FROM mfa_backup_codes WHERE user_id = :user_id AND used_at IS NULL');
    $statement->execute(['user_id' => $userId]);

    return (int) $statement->fetchColumn();
}

/** Turns MFA off for one user. The caller bumps session_version when sessions should end. */
function mfa_clear(int $userId): void
{
    db()->prepare(
        'UPDATE users
         SET mfa_enabled = 0, mfa_method = NULL, mfa_destination = NULL, mfa_secret = NULL,
             mfa_last_step = NULL, mfa_enabled_at = NULL
         WHERE id = :id'
    )->execute(['id' => $userId]);
    db()->prepare('DELETE FROM mfa_backup_codes WHERE user_id = :user_id')->execute(['user_id' => $userId]);
}
