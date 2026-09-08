<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/mfa_helpers.php';

require_method('POST');
$pending = $_SESSION['mfa_login_challenge'] ?? null;
$userId = is_array($pending) ? (int) ($pending['user_id'] ?? 0) : 0;
if ($userId <= 0) {
    json_response(['success' => false, 'message' => 'Your MFA sign-in request expired. Sign in again.'], 400);
}

$statement = db()->prepare(
    'SELECT id, username, role, full_name, email, email_verified_at, contact_number,
            is_active, is_archived, mfa_enabled, mfa_method, mfa_destination
     FROM users WHERE id = :id LIMIT 1'
);
$statement->execute(['id' => $userId]);
$account = $statement->fetch();
if (!$account || !(bool) $account['is_active'] || (bool) $account['is_archived'] || !(bool) $account['mfa_enabled']) {
    unset($_SESSION['mfa_login_challenge']);
    json_response(['success' => false, 'message' => 'Your MFA sign-in request is no longer valid.'], 409);
}

try {
    $delivery = mfa_issue_challenge($account, (string) $account['mfa_method'], 'login', 'mfa_login_challenge', true);
} catch (DomainException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 400);
} catch (OverflowException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 429);
} catch (Throwable $exception) {
    error_log('FORGECAST MFA login resend error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => 'Unable to resend the MFA OTP.'], 503);
}

json_response([
    'success' => true,
    'message' => 'A new OTP was sent to ' . $delivery['delivery_hint'] . '.',
    'delivery_hint' => $delivery['delivery_hint'],
    'expires_in' => $delivery['expires_in'],
    'resend_after' => $delivery['resend_after'],
]);
