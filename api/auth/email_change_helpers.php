<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/mailer.php';

const EMAIL_CHANGE_TTL_MINUTES = 60;
const EMAIL_CHANGE_RESEND_COOLDOWN_SECONDS = 60;

/**
 * Public base URL for links sent by email.
 *
 * Was activation_application_url() in activation_helpers.php, removed with
 * the unreachable account-activation flow. Neither this nor mask_email() was
 * ever specific to activation.
 */
function app_base_url(): string
{
    $url = rtrim(config_value('FORGECAST_APP_URL', 'http://forgecast.local'), '/');

    if (!filter_var($url, FILTER_VALIDATE_URL) || !preg_match('/^https?:\/\//i', $url)) {
        throw new RuntimeException('FORGECAST_APP_URL must be a valid HTTP or HTTPS URL.');
    }

    return $url;
}

/**
 * Show enough of an address to be recognisable without disclosing it.
 */
function mask_email(string $email): string
{
    if (!str_contains($email, '@')) {
        return '';
    }

    [$local, $domain] = explode('@', $email, 2);
    $visible = substr($local, 0, min(2, strlen($local)));
    return $visible . str_repeat('*', max(3, strlen($local) - strlen($visible))) . '@' . $domain;
}

function email_change_cooldown_seconds(PDO $pdo, int $userId): int
{
    $statement = $pdo->prepare(
        'SELECT created_at
         FROM email_change_tokens
         WHERE user_id = :user_id AND used_at IS NULL AND expires_at > NOW()
         ORDER BY created_at DESC
         LIMIT 1'
    );
    $statement->execute(['user_id' => $userId]);
    $createdAt = $statement->fetchColumn();
    if (!$createdAt) {
        return 0;
    }

    return max(0, EMAIL_CHANGE_RESEND_COOLDOWN_SECONDS - (time() - strtotime((string) $createdAt)));
}

function create_email_change_token(PDO $pdo, int $userId, string $newEmail): string
{
    $token = bin2hex(random_bytes(32));

    $invalidate = $pdo->prepare(
        'UPDATE email_change_tokens
         SET used_at = COALESCE(used_at, NOW())
         WHERE user_id = :user_id AND used_at IS NULL'
    );
    $invalidate->execute(['user_id' => $userId]);

    $insert = $pdo->prepare(
        'INSERT INTO email_change_tokens (user_id, new_email, token_hash, expires_at)
         VALUES (:user_id, :new_email, :token_hash, DATE_ADD(NOW(), INTERVAL ' . EMAIL_CHANGE_TTL_MINUTES . ' MINUTE))'
    );
    $insert->execute([
        'user_id' => $userId,
        'new_email' => strtolower($newEmail),
        'token_hash' => hash('sha256', $token),
    ]);

    return $token;
}

function email_change_link(string $token): string
{
    return app_base_url() . '/confirm_email_change.html#token=' . rawurlencode($token);
}

function send_email_change_confirmation(array $account, string $newEmail, string $token): void
{
    if (!mail_is_configured()) {
        throw new RuntimeException('Gmail delivery is not configured.');
    }

    $name = (string) ($account['full_name'] ?? 'User');
    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $safeLink = htmlspecialchars(email_change_link($token), ENT_QUOTES, 'UTF-8');

    $mail = configured_mailer();
    $mail->addAddress($newEmail, $name);
    $mail->isHTML(true);
    $mail->Subject = 'Confirm your new FORGECAST Gmail';
    $mail->Body = sprintf(
        '<p>Hello %s,</p><p>This Gmail address was requested as the new sign-in and recovery address for a FORGECAST account.</p><p><a href="%s">Review and confirm the new Gmail</a></p><p>This one-time link expires in %d minutes. If you did not request this change, do not confirm it.</p>',
        $safeName,
        $safeLink,
        EMAIL_CHANGE_TTL_MINUTES
    );
    $mail->AltBody = sprintf(
        'Hello %s, confirm this Gmail as your new FORGECAST sign-in and recovery address: %s . The link expires in %d minutes.',
        $name,
        email_change_link($token),
        EMAIL_CHANGE_TTL_MINUTES
    );
    $mail->send();
}

function send_email_change_security_notice(array $account, string $oldEmail, string $newEmail): void
{
    if (!mail_is_configured() || !filter_var($oldEmail, FILTER_VALIDATE_EMAIL)) {
        return;
    }

    $name = (string) ($account['full_name'] ?? 'User');
    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $safeEmail = htmlspecialchars($newEmail, ENT_QUOTES, 'UTF-8');

    $mail = configured_mailer();
    $mail->addAddress($oldEmail, $name);
    $mail->isHTML(true);
    $mail->Subject = 'Your FORGECAST Gmail was changed';
    $mail->Body = sprintf(
        '<p>Hello %s,</p><p>Your FORGECAST sign-in and recovery Gmail was changed to <strong>%s</strong>.</p><p>If you did not make this change, contact your administrator immediately.</p>',
        $safeName,
        $safeEmail
    );
    $mail->AltBody = sprintf(
        'Hello %s, your FORGECAST sign-in and recovery Gmail was changed to %s. If you did not make this change, contact your administrator immediately.',
        $name,
        $newEmail
    );
    $mail->send();
}

function find_email_change(PDO $pdo, string $token, bool $forUpdate = false): ?array
{
    if (!preg_match('/^[a-f0-9]{64}$/', $token)) {
        return null;
    }

    $statement = $pdo->prepare(
        'SELECT change_token.id AS token_id, change_token.user_id, change_token.new_email,
                change_token.expires_at, change_token.used_at,
                users.username, users.full_name, users.email AS old_email, users.role,
                users.is_active, users.is_archived
         FROM email_change_tokens change_token
         INNER JOIN users ON users.id = change_token.user_id
         WHERE change_token.token_hash = :token_hash
         LIMIT 1' . ($forUpdate ? ' FOR UPDATE' : '')
    );
    $statement->execute(['token_hash' => hash('sha256', $token)]);
    $change = $statement->fetch();

    return $change ?: null;
}

function email_change_is_valid(?array $change): bool
{
    if (!$change || $change['used_at'] !== null) {
        return false;
    }
    if (!(bool) $change['is_active'] || (bool) $change['is_archived']) {
        return false;
    }
    if (strcasecmp((string) $change['old_email'], (string) $change['new_email']) === 0) {
        return false;
    }

    return strtotime((string) $change['expires_at']) > time();
}
