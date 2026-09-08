<?php

declare(strict_types=1);

require_once __DIR__ . '/../api/auth/password_policy.php';

function auth_security_assert(bool $condition, string $message): void
{
    if (!$condition) {
        fwrite(STDERR, "Auth security test failed: {$message}\n");
        exit(1);
    }
}

$validPassword = 'correct horse battery staple';

auth_security_assert(password_policy_error('Short password') !== null, 'short passwords must be rejected');
auth_security_assert(password_policy_error(str_repeat('a', 129)) !== null, 'passwords over 128 characters must be rejected');
auth_security_assert(password_policy_error('password123456789') !== null, 'common passwords must be rejected');
auth_security_assert(password_policy_error($validPassword) === null, 'long passphrases must be accepted');

$hash = hash_account_password($validPassword);
auth_security_assert(password_verify($validPassword, $hash), 'generated account hashes must verify');
auth_security_assert(!account_password_needs_rehash($hash), 'new account hashes must use current settings');
auth_security_assert(!password_verify($validPassword, dummy_account_password_hash()), 'dummy login hash must never authenticate');

if (defined('PASSWORD_ARGON2ID')) {
    auth_security_assert(password_get_info($hash)['algoName'] === 'argon2id', 'Argon2id must be used when available');
}

fwrite(STDOUT, "Auth security tests passed.\n");
