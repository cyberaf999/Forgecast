<?php

declare(strict_types=1);

/**
 * Asking a signed-in user for their password again before a sensitive change
 * (email, phone, password, MFA). Wrong answers are counted per session: five
 * within 15 minutes and the check refuses until the window passes, so an open,
 * unattended session cannot be used to guess the password.
 */

const REAUTH_MAX_FAILURES = 5;
const REAUTH_WINDOW_SECONDS = 900;

/**
 * Ends the request with an error unless $password is the user's password.
 * Returns the users row (password_hash included) on success.
 */
function reauth_require_password(int $userId, string $password, string $wrongMessage = 'Password is incorrect.', int $wrongStatus = 403): array
{
    $now = time();
    $failures = array_values(array_filter(
        (array) ($_SESSION['reauth_failures'] ?? []),
        static fn ($time): bool => is_int($time) && $time > $now - REAUTH_WINDOW_SECONDS
    ));

    if (count($failures) >= REAUTH_MAX_FAILURES) {
        $minutes = max(1, (int) ceil(($failures[0] + REAUTH_WINDOW_SECONDS - $now) / 60));
        json_response([
            'success' => false,
            'message' => "Too many incorrect password attempts. Try again in {$minutes} " . ($minutes === 1 ? 'minute.' : 'minutes.'),
        ], 429);
    }

    if ($password === '') {
        json_response(['success' => false, 'message' => 'Password is required.'], 422);
    }

    $statement = db()->prepare('SELECT * FROM users WHERE id = :id LIMIT 1');
    $statement->execute(['id' => $userId]);
    $account = $statement->fetch();

    if (!$account || !password_verify($password, (string) $account['password_hash'])) {
        $failures[] = $now;
        $_SESSION['reauth_failures'] = $failures;
        json_response(['success' => false, 'message' => $wrongMessage], $wrongStatus);
    }

    $_SESSION['reauth_failures'] = [];

    return $account;
}
