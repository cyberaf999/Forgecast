<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../config/mailer.php';

require_method('POST');

$data = request_data();
$accountIdentifier = trim((string) ($data['account_identifier'] ?? ''));
$ipAddress = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');

if ($accountIdentifier === '') {
    json_response([
        'success' => false,
        'message' => 'Please enter your Gmail or contact number.',
    ], 422);
}

$identifierHash = hash('sha256', strtolower($accountIdentifier));
$rateStatement = db()->prepare(
    'SELECT COUNT(*) FROM password_reset_requests
     WHERE requested_at >= DATE_SUB(NOW(), INTERVAL 15 MINUTE)
       AND (identifier_hash = :identifier_hash OR ip_address = :ip_address)'
);
$rateStatement->execute(['identifier_hash' => $identifierHash, 'ip_address' => $ipAddress]);
if ((int) $rateStatement->fetchColumn() >= 3) {
    json_response(['success' => false, 'message' => 'Too many requests. Please try again later.'], 429);
}

$recordRequest = db()->prepare(
    'INSERT INTO password_reset_requests (identifier_hash, ip_address) VALUES (:identifier_hash, :ip_address)'
);
$recordRequest->execute(['identifier_hash' => $identifierHash, 'ip_address' => $ipAddress]);
if (random_int(1, 100) === 1) {
    db()->exec('DELETE FROM password_reset_requests WHERE requested_at < DATE_SUB(NOW(), INTERVAL 1 DAY)');
}

$statement = db()->prepare(
    'SELECT id, username, role, full_name, email, email_verified_at, contact_number
     FROM users
     WHERE (LOWER(email) = LOWER(:account_identifier)
        OR contact_number = :account_identifier)
       AND is_active = 1
       AND is_archived = 0
     LIMIT 1'
);
$statement->execute([
    'account_identifier' => $accountIdentifier,
]);
$user = $statement->fetch();

if (!$user
    || $user['role'] !== 'admin'
    || !$user['email']
    || $user['email_verified_at'] === null
    || !mail_is_configured()) {
    json_response([
        'success' => true,
        'message' => 'If this is a verified administrator account, an OTP has been sent. Cashiers should contact an administrator.',
    ]);
}

$otp = (string) random_int(100000, 999999);

$_SESSION['password_reset'] = [
    'user_id' => (int) $user['id'],
    'otp_hash' => password_hash($otp, PASSWORD_DEFAULT),
    'expires_at' => time() + 300,
    'attempts' => 0,
    'verified' => false,
];

$mail = configured_mailer();

try {
    $mail->addAddress($user['email'], $user['full_name']);
    $mail->isHTML(true);
    $mail->Subject = 'Hardware POS Password Reset OTP';
    $mail->Body = sprintf(
        '<p>Hello %s,</p><p>Your password reset OTP is:</p><h2>%s</h2><p>This code expires in 5 minutes.</p><p>If you did not request this, please ignore this email.</p>',
        htmlspecialchars($user['full_name'], ENT_QUOTES, 'UTF-8'),
        $otp
    );
    $mail->AltBody = "Your Hardware POS password reset OTP is: {$otp}. This code expires in 5 minutes.";

    $mail->send();
} catch (Throwable $exception) {
    error_log('FORGECAST mail error: ' . $exception->getMessage());
    unset($_SESSION['password_reset']);

    json_response([
        'success' => false,
        'message' => 'Unable to process the request right now. Please try again later.',
    ], 500);
}

json_response([
    'success' => true,
    'message' => 'If this is a verified administrator account, an OTP has been sent. Cashiers should contact an administrator.',
]);
