<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';

require_method('POST');
$user = require_auth('admin');
$challenge = $_SESSION['mfa_settings_challenge'] ?? null;
if (!is_array($challenge) || (int) ($challenge['user_id'] ?? 0) !== (int) $user['id']) {
    json_response(['success' => false, 'message' => 'The MFA request expired. Start again.'], 400);
}

$statement = db()->prepare(
    'SELECT id, username, full_name, role, email, email_verified_at, contact_number,
            mfa_enabled, mfa_method, mfa_destination
     FROM users WHERE id = :id LIMIT 1'
);
$statement->execute(['id' => (int) $user['id']]);
$account = $statement->fetch();
if (!$account) {
    json_response(['success' => false, 'message' => 'Account not found.'], 404);
}
$account['mfa_destination'] = (string) ($challenge['destination'] ?? $account['mfa_destination'] ?? '');

try {
    $delivery = mfa_issue_challenge(
        $account,
        (string) $challenge['method'],
        (string) $challenge['purpose'],
        'mfa_settings_challenge',
        true
    );
} catch (DomainException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
} catch (OverflowException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 429);
} catch (Throwable $exception) {
    error_log('FORGECAST MFA resend error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => 'Unable to resend the MFA OTP.'], 503);
}

json_response([
    'success' => true,
    'message' => 'A new OTP was sent to ' . $delivery['delivery_hint'] . '.',
    'delivery_hint' => $delivery['delivery_hint'],
    'expires_in' => $delivery['expires_in'],
    'resend_after' => $delivery['resend_after'],
]);
