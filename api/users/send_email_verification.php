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
$user = require_auth('admin');

if (!mail_is_configured()) {
    json_response(['success' => false, 'message' => 'Gmail OTP is not configured.'], 500);
}

$statement = db()->prepare('SELECT full_name, email, email_verified_at FROM users WHERE id = :id LIMIT 1');
$statement->execute(['id' => (int) $user['id']]);
$account = $statement->fetch();

if (!$account || !$account['email']) {
    json_response(['success' => false, 'message' => 'Add a Gmail address before verification.'], 422);
}
if ($account['email_verified_at'] !== null) {
    json_response(['success' => false, 'message' => 'This Gmail address is already verified.'], 409);
}

$existing = $_SESSION['email_verification'] ?? null;
if (is_array($existing) && (int) ($existing['sent_at'] ?? 0) > time() - 60) {
    json_response(['success' => false, 'message' => 'Please wait before requesting another OTP.'], 429);
}

$otp = (string) random_int(100000, 999999);
$_SESSION['email_verification'] = [
    'user_id' => (int) $user['id'],
    'email' => strtolower((string) $account['email']),
    'otp_hash' => password_hash($otp, PASSWORD_DEFAULT),
    'expires_at' => time() + 300,
    'sent_at' => time(),
    'attempts' => 0,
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
    $mail->addAddress((string) $account['email'], (string) $account['full_name']);
    $mail->isHTML(true);
    $mail->Subject = 'FORGECAST Email Verification OTP';
    $safeName = htmlspecialchars((string) $account['full_name'], ENT_QUOTES, 'UTF-8');
    $mail->Body = "<p>Hello {$safeName},</p><p>Your email verification OTP is:</p><h2>{$otp}</h2><p>This code expires in 5 minutes.</p>";
    $mail->AltBody = "Your FORGECAST email verification OTP is {$otp}. This code expires in 5 minutes.";
    $mail->send();
} catch (Exception $exception) {
    unset($_SESSION['email_verification']);
    json_response(['success' => false, 'message' => 'Failed to send verification OTP.'], 500);
}

json_response(['success' => true, 'message' => 'Verification OTP sent to your Gmail.']);
