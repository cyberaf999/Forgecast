<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../config/mail.php';
require_once __DIR__ . '/../../lib/phpmailer/src/Exception.php';
require_once __DIR__ . '/../../lib/phpmailer/src/PHPMailer.php';
require_once __DIR__ . '/../../lib/phpmailer/src/SMTP.php';

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

require_method('POST');

$data = request_data();
$accountIdentifier = trim((string) ($data['account_identifier'] ?? ''));

if ($accountIdentifier === '') {
    json_response([
        'success' => false,
        'message' => 'Please enter your Gmail or contact number.',
    ], 422);
}

if (!mail_is_configured()) {
    json_response([
        'success' => false,
        'message' => 'Gmail OTP is not configured yet. Please update api/config/mail.php.',
    ], 500);
}

$statement = db()->prepare(
    'SELECT id, username, full_name, email, contact_number
     FROM users
     WHERE (LOWER(email) = LOWER(:account_identifier)
        OR contact_number = :account_identifier)
       AND is_active = 1
     LIMIT 1'
);
$statement->execute([
    'account_identifier' => $accountIdentifier,
]);
$user = $statement->fetch();

if (!$user) {
    json_response([
        'success' => false,
        'message' => 'No account found with that Gmail or contact number.',
    ], 404);
}

if (!$user['email']) {
    json_response([
        'success' => false,
        'message' => 'This account has no registered Gmail for OTP.',
    ], 422);
}

$otp = (string) random_int(100000, 999999);

$_SESSION['password_reset'] = [
    'user_id' => (int) $user['id'],
    'otp_hash' => password_hash($otp, PASSWORD_DEFAULT),
    'expires_at' => time() + 300,
    'attempts' => 0,
    'verified' => false,
];

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->Host = MAIL_HOST;
    $mail->SMTPAuth = true;
    $mail->Username = MAIL_USERNAME;
    $mail->Password = MAIL_PASSWORD;
    $mail->SMTPSecure = MAIL_SMTP_SECURE;
    $mail->Port = MAIL_PORT;

    $mail->setFrom(MAIL_FROM_ADDRESS, MAIL_FROM_NAME);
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
} catch (Exception $exception) {
    unset($_SESSION['password_reset']);

    json_response([
        'success' => false,
        'message' => 'Failed to send OTP. Please check Gmail SMTP settings.',
        'error' => $mail->ErrorInfo,
    ], 500);
}

json_response([
    'success' => true,
    'message' => 'OTP sent to your Gmail.',
]);
