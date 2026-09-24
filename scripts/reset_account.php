<?php

declare(strict_types=1);

/**
 * Last-resort account recovery, run on the server PC itself:
 *
 *   C:\xampp\php\php.exe scripts\reset_account.php <username>
 *
 * For when the only administrator forgot the password or lost the phone with
 * the authenticator app and the backup codes, and there is no internet for the
 * emailed code. It gives the account a new temporary password (24 hours, must
 * be changed at sign-in), turns the authenticator app off, re-enables the
 * account if it was disabled, and signs out its open sessions.
 *
 * It only runs from the command line: whoever can open a terminal on the
 * server already controls the database, so this adds no new way in. The web
 * cannot reach it (scripts/.htaccess, and the check below).
 */

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

require_once __DIR__ . '/../api/config/database.php';
require_once __DIR__ . '/../api/auth/password_policy.php';
require_once __DIR__ . '/../api/auth/mfa_helpers.php';

date_default_timezone_set('Asia/Manila');

$username = trim((string) ($argv[1] ?? ''));
if ($username === '' || in_array($username, ['-h', '--help'], true)) {
    fwrite(STDOUT, "Usage: php scripts/reset_account.php <username>\n");
    fwrite(STDOUT, "Gives the account a 24-hour temporary password and turns its authenticator app off.\n");
    exit($username === '' ? 1 : 0);
}

$statement = db()->prepare('SELECT id, username, full_name, role, is_archived, is_active, mfa_enabled FROM users WHERE username = :username LIMIT 1');
$statement->execute(['username' => $username]);
$account = $statement->fetch();

if (!$account) {
    fwrite(STDERR, "No account with the username \"{$username}\".\n");
    $list = db()->query("SELECT username, role FROM users WHERE is_archived = 0 ORDER BY role, username")->fetchAll();
    fwrite(STDERR, "Accounts: " . implode(', ', array_map(static fn ($row) => "{$row['username']} ({$row['role']})", $list)) . "\n");
    exit(1);
}

if ((bool) $account['is_archived']) {
    fwrite(STDERR, "\"{$username}\" is archived. Restore it in User Accounts from another administrator account first.\n");
    exit(1);
}

$temporaryPassword = 'Temp@' . bin2hex(random_bytes(4));
$pdo = db();
$pdo->beginTransaction();
try {
    $pdo->prepare(
        'UPDATE users
         SET password_hash = :password_hash,
             must_change_password = 1,
             temp_password_expires_at = DATE_ADD(NOW(), INTERVAL 24 HOUR),
             password_changed_at = NOW(),
             is_active = 1,
             disabled_at = NULL,
             session_version = session_version + 1
         WHERE id = :id'
    )->execute(['password_hash' => hash_account_password($temporaryPassword), 'id' => (int) $account['id']]);
    mfa_clear((int) $account['id']);
    $pdo->prepare('DELETE FROM login_attempts WHERE username = :username')->execute(['username' => strtolower($username)]);
    $pdo->prepare(
        'INSERT INTO activity_logs (user_id, user_name, user_role, category, activity_type, action, details, ip_address, user_agent)
         VALUES (NULL, :user_name, :user_role, :category, :activity_type, :action, :details, :ip_address, :user_agent)'
    )->execute([
        'user_name' => 'Server console',
        'user_role' => 'system',
        'category' => 'accounts',
        'activity_type' => 'UPDATE',
        'action' => 'Recovered account from the server',
        'details' => "Temporary password issued for {$account['full_name']} ({$username}); authenticator app turned off.",
        'ip_address' => 'console',
        'user_agent' => 'scripts/reset_account.php',
    ]);
    $pdo->commit();
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    fwrite(STDERR, 'Recovery failed: ' . $exception->getMessage() . "\n");
    exit(1);
}

fwrite(STDOUT, "Account:             {$account['full_name']} ({$username}, {$account['role']})\n");
fwrite(STDOUT, "Temporary password:  {$temporaryPassword}\n");
fwrite(STDOUT, "Valid for:           24 hours; a new password must be chosen at sign-in.\n");
fwrite(STDOUT, "Authenticator app:   " . ((bool) $account['mfa_enabled'] ? 'turned off; set it up again after signing in.' : 'was not on.') . "\n");
if (!(bool) $account['is_active']) {
    fwrite(STDOUT, "The account was disabled and has been enabled again.\n");
}
