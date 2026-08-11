<?php

declare(strict_types=1);

function password_policy_error(string $password): ?string
{
    if (strlen($password) < 8
        || !preg_match('/[a-z]/', $password)
        || !preg_match('/[A-Z]/', $password)
        || !preg_match('/[0-9]/', $password)
        || !preg_match('/[^A-Za-z0-9]/', $password)) {
        return 'Password must be at least 8 characters with uppercase, lowercase, number, and special character.';
    }

    return null;
}
