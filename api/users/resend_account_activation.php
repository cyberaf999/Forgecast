<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../auth/activation_helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$currentUser = require_auth('admin');
$data = request_data();
$id = (int) ($data['id'] ?? 0);

if ($id <= 0) {
    json_response(['success' => false, 'message' => 'Account not found.'], 422);
}

$statement = db()->prepare(
    'SELECT id, username, full_name, email, role, is_active, is_archived, email_verified_at
     FROM users
     WHERE id = :id AND role IN ("admin", "cashier")
     LIMIT 1'
);
$statement->execute(['id' => $id]);
$account = $statement->fetch();

if (!$account) {
    json_response(['success' => false, 'message' => 'Account not found.'], 404);
}
if ($account['role'] === 'admin' && ($currentUser['role'] ?? '') !== 'super_admin') {
    json_response(['success' => false, 'message' => 'Only a super administrator can manage admin accounts.'], 403);
}
if (!(bool) $account['is_active'] || (bool) $account['is_archived']) {
    json_response(['success' => false, 'message' => 'Activate the account before sending an activation link.'], 409);
}
if ($account['email_verified_at'] !== null) {
    json_response(['success' => false, 'message' => 'This account is already activated.'], 409);
}

$recent = db()->prepare(
    'SELECT created_at
     FROM account_activation_tokens
     WHERE user_id = :user_id
     ORDER BY id DESC
     LIMIT 1'
);
$recent->execute(['user_id' => $id]);
$lastCreated = $recent->fetchColumn();
if ($lastCreated && strtotime((string) $lastCreated) > time() - 60) {
    json_response(['success' => false, 'message' => 'Please wait before sending another activation link.'], 429);
}

$token = create_account_activation_token(db(), $id);
try {
    send_account_activation_email($account, $token);
} catch (Throwable $exception) {
    error_log('FORGECAST activation mail error: ' . $exception->getMessage());
    $invalidate = db()->prepare(
        'UPDATE account_activation_tokens SET used_at = NOW() WHERE token_hash = :token_hash'
    );
    $invalidate->execute(['token_hash' => hash('sha256', $token)]);
    json_response(['success' => false, 'message' => 'Unable to send the activation email.'], 500);
}

log_activity($currentUser, 'accounts', 'UPDATE', 'Resent account activation', 'A new activation link was sent for ' . $account['username'] . '.');
json_response(['success' => true, 'message' => 'A new activation link was sent to the registered Gmail.']);
