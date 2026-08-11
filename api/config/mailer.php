<?php

declare(strict_types=1);

require_once __DIR__ . '/mail.php';

$composerAutoload = dirname(__DIR__, 2) . '/vendor/autoload.php';
if (is_file($composerAutoload)) {
    require_once $composerAutoload;
} else {
    require_once dirname(__DIR__, 2) . '/lib/phpmailer/src/Exception.php';
    require_once dirname(__DIR__, 2) . '/lib/phpmailer/src/PHPMailer.php';
    require_once dirname(__DIR__, 2) . '/lib/phpmailer/src/SMTP.php';
}

function configured_mailer(): PHPMailer\PHPMailer\PHPMailer
{
    $mail = new PHPMailer\PHPMailer\PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = MAIL_HOST;
    $mail->SMTPAuth = true;
    $mail->Username = MAIL_USERNAME;
    $mail->Password = MAIL_PASSWORD;
    $mail->SMTPSecure = MAIL_SMTP_SECURE;
    $mail->Port = MAIL_PORT;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom(MAIL_FROM_ADDRESS, MAIL_FROM_NAME);
    return $mail;
}
