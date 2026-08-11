<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/mailer.php';

const ACCOUNT_ACTIVATION_TTL_HOURS = 24;

function activation_application_url(): string
{
    $url = rtrim(config_value('FORGECAST_APP_URL', 'http://forgecast.local'), '/');

    if (!filter_var($url, FILTER_VALIDATE_URL) || !preg_match('/^https?:\/\//i', $url)) {
        throw new RuntimeException('FORGECAST_APP_URL must be a valid HTTP or HTTPS URL.');
    }

    return $url;
}

function create_account_activation_token(PDO $pdo, int $userId): string
{
    $token = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $token);

    $invalidate = $pdo->prepare(
        'UPDATE account_activation_tokens
         SET used_at = COALESCE(used_at, NOW())
         WHERE user_id = :user_id AND used_at IS NULL'
    );
    $invalidate->execute(['user_id' => $userId]);

    $insert = $pdo->prepare(
        'INSERT INTO account_activation_tokens (user_id, token_hash, expires_at)
         VALUES (:user_id, :token_hash, DATE_ADD(NOW(), INTERVAL ' . ACCOUNT_ACTIVATION_TTL_HOURS . ' HOUR))'
    );
    $insert->execute([
        'user_id' => $userId,
        'token_hash' => $tokenHash,
    ]);

    return $token;
}

function account_activation_link(string $token): string
{
    return activation_application_url() . '/activate_account.html#token=' . rawurlencode($token);
}

function send_account_activation_email(array $account, string $token): void
{
    if (!mail_is_configured()) {
        throw new RuntimeException('Gmail delivery is not configured.');
    }

    $email = trim((string) ($account['email'] ?? ''));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new RuntimeException('The account does not have a valid email address.');
    }

    $name = (string) ($account['full_name'] ?? 'User');
    $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $safeLink = htmlspecialchars(account_activation_link($token), ENT_QUOTES, 'UTF-8');
    $role = ucfirst((string) ($account['role'] ?? 'account'));

    $mail = configured_mailer();
    $mail->addAddress($email, $name);
    $mail->isHTML(true);
    $mail->Subject = 'Activate your FORGECAST account';
    $mail->Body = sprintf(
        '<p>Hello %s,</p><p>A %s account was created for you in FORGECAST.</p><p><a href="%s">Activate your account and set your password</a></p><p>This one-time link expires in %d hours. If you were not expecting this account, contact your administrator.</p>',
        $safeName,
        htmlspecialchars($role, ENT_QUOTES, 'UTF-8'),
        $safeLink,
        ACCOUNT_ACTIVATION_TTL_HOURS
    );
    $mail->AltBody = sprintf(
        "Hello %s, activate your FORGECAST account and set your password using this one-time link: %s . The link expires in %d hours.",
        $name,
        account_activation_link($token),
        ACCOUNT_ACTIVATION_TTL_HOURS
    );
    $mail->send();
}

function find_account_activation(PDO $pdo, string $token, bool $forUpdate = false): ?array
{
    if (!preg_match('/^[a-f0-9]{64}$/', $token)) {
        return null;
    }

    $statement = $pdo->prepare(
        'SELECT token.id AS token_id, token.user_id, token.expires_at, token.used_at,
                users.username, users.full_name, users.email, users.role,
                users.is_active, users.is_archived
         FROM account_activation_tokens token
         INNER JOIN users ON users.id = token.user_id
         WHERE token.token_hash = :token_hash
         LIMIT 1' . ($forUpdate ? ' FOR UPDATE' : '')
    );
    $statement->execute(['token_hash' => hash('sha256', $token)]);
    $activation = $statement->fetch();

    return $activation ?: null;
}

function account_activation_is_valid(?array $activation): bool
{
    if (!$activation || $activation['used_at'] !== null) {
        return false;
    }

    if (!(bool) $activation['is_active'] || (bool) $activation['is_archived']) {
        return false;
    }

    return strtotime((string) $activation['expires_at']) > time();
}

function mask_activation_email(string $email): string
{
    if (!str_contains($email, '@')) {
        return '';
    }

    [$local, $domain] = explode('@', $email, 2);
    $visible = substr($local, 0, min(2, strlen($local)));
    return $visible . str_repeat('*', max(3, strlen($local) - strlen($visible))) . '@' . $domain;
}
