<?php

declare(strict_types=1);

const ACCOUNT_PASSWORD_MIN_LENGTH = 15;
const ACCOUNT_PASSWORD_MAX_LENGTH = 128;

function account_password_algorithm(): string|int
{
    return defined('PASSWORD_ARGON2ID') ? PASSWORD_ARGON2ID : PASSWORD_DEFAULT;
}

function account_password_options(): array
{
    if (defined('PASSWORD_ARGON2ID')) {
        return [
            'memory_cost' => 19456,
            'time_cost' => 2,
            'threads' => 1,
        ];
    }

    return [];
}

function hash_account_password(string $password): string
{
    return password_hash($password, account_password_algorithm(), account_password_options());
}

function account_password_needs_rehash(string $hash): bool
{
    return password_needs_rehash($hash, account_password_algorithm(), account_password_options());
}

function dummy_account_password_hash(): string
{
    return defined('PASSWORD_ARGON2ID')
        ? '$argon2id$v=19$m=19456,t=2,p=1$NnVjT2FKNnU1MTF4NjA0bQ$RQX9NHwyKaSiyM64wiL5lksQ7aPT3tiULgHBvxpDYGQ'
        : '$2y$10$C/YtOv7MqwIyDCern1h9gutD1jzB75.SvMNfeU/SR5rO1KNhPSE0K';
}

function password_policy_error(string $password): ?string
{
    if (!mb_check_encoding($password, 'UTF-8')) {
        return 'Password contains invalid characters.';
    }

    $length = mb_strlen($password, 'UTF-8');
    if ($length < ACCOUNT_PASSWORD_MIN_LENGTH) {
        return 'Password must be at least 15 characters. A memorable passphrase is recommended.';
    }

    if ($length > ACCOUNT_PASSWORD_MAX_LENGTH) {
        return 'Password must not exceed 128 characters.';
    }

    $commonPasswords = [
        '123456789012345',
        'admin1234567890',
        'administrator123',
        'password123456',
        'password123456789',
        'qwerty123456789',
        'letmein123456789',
        'forgecast123456',
        'napao1234567890',
    ];
    if (in_array(mb_strtolower(trim($password), 'UTF-8'), $commonPasswords, true)) {
        return 'This password is too common. Choose a less predictable passphrase.';
    }

    return null;
}
