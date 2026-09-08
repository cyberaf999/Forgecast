<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/../auth/mfa_helpers.php';

require_method('POST');
$user = require_auth('admin');
$data = request_data();
$password = (string) ($data['current_password'] ?? '');

$statement = db()->prepare(
    'SELECT id, username, full_name, role, password_hash, email, email_verified_at,
            contact_number, mfa_enabled, mfa_method, mfa_destination
     FROM users WHERE id = :id LIMIT 1'
);
$statement->execute(['id' => (int) $user['id']]);
$account = $statement->fetch();

if (!$account || $password === '' || !password_verify($password, (string) $account['password_hash'])) {
    json_response(['success' => false, 'message' => 'Current password is incorrect.'], 401);
}

if ((bool) $account['mfa_enabled']) {
    json_response(['success' => false, 'message' => 'Turn off the current MFA method before choosing another one.'], 409);
}
$method = strtolower(trim((string) ($data['method'] ?? '')));
$destination = trim((string) ($data['destination'] ?? ''));
if ($method === 'email') {
    if (!filter_var($destination, FILTER_VALIDATE_EMAIL) || !str_ends_with(strtolower($destination), '@gmail.com')) {
        json_response(['success' => false, 'message' => 'Enter a valid Gmail address for MFA.'], 422);
    }
    $account['mfa_destination'] = strtolower($destination);
} elseif ($method === 'sms' && $destination !== '') {
    $account['mfa_destination'] = preg_replace('/\D+/', '', $destination) ?? '';
}

try {
    $delivery = mfa_issue_challenge($account, $method, 'setup', 'mfa_settings_challenge');
} catch (DomainException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
} catch (OverflowException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 429);
} catch (Throwable $exception) {
    error_log('FORGECAST MFA delivery error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => 'Unable to send the MFA OTP. Check the selected delivery configuration.'], 503);
}

log_activity($user, 'auth', 'CREATE', 'Requested MFA setup', 'A one-time code was sent through the selected MFA method.');
json_response([
    'success' => true,
    'message' => 'OTP sent to ' . $delivery['delivery_hint'] . '.',
    'action' => 'setup',
    'method' => $delivery['method'],
    'delivery_hint' => $delivery['delivery_hint'],
    'expires_in' => $delivery['expires_in'],
    'resend_after' => $delivery['resend_after'],
]);
