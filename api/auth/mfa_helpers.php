<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/mailer.php';
require_once __DIR__ . '/../config/sms.php';

const MFA_OTP_TTL_SECONDS = 300;
const MFA_RESEND_COOLDOWN_SECONDS = 60;
const MFA_MAX_ATTEMPTS = 5;
const MFA_MAX_SENDS = 3;

function mfa_mask_email(string $email): string
{
    if (!str_contains($email, '@')) {
        return 'your Gmail';
    }

    [$local, $domain] = explode('@', $email, 2);
    $visible = mb_substr($local, 0, min(2, mb_strlen($local)));
    return $visible . str_repeat('*', max(3, mb_strlen($local) - mb_strlen($visible))) . '@' . $domain;
}

function mfa_mask_phone(string $number): string
{
    $digits = preg_replace('/\D+/', '', $number) ?? '';
    if (strlen($digits) < 4) {
        return 'your contact number';
    }

    return str_repeat('*', max(0, strlen($digits) - 4)) . substr($digits, -4);
}

function mfa_delivery_target(array $account, string $method): array
{
    if ($method === 'email') {
        $hasDedicatedDestination = array_key_exists('mfa_destination', $account)
            && trim((string) $account['mfa_destination']) !== '';
        $email = trim((string) ($hasDedicatedDestination ? $account['mfa_destination'] : ($account['email'] ?? '')));
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new DomainException('Add a valid Gmail address before enabling MFA.');
        }
        if (!$hasDedicatedDestination && ($account['email_verified_at'] ?? null) === null) {
            throw new DomainException('Verify your Gmail address before enabling Gmail MFA.');
        }
        if (!mail_is_configured()) {
            throw new RuntimeException('Gmail OTP delivery is not configured.');
        }

        return ['value' => $email, 'masked' => mfa_mask_email($email)];
    }

    if ($method === 'sms') {
        $phone = trim((string) (($account['mfa_destination'] ?? '') ?: ($account['contact_number'] ?? '')));
        if (!preg_match('/^\d{11}$/', $phone)) {
            throw new DomainException('Add a valid 11-digit contact number before enabling contact-number MFA.');
        }
        if (!sms_is_configured()) {
            throw new RuntimeException('Contact-number OTP delivery is not configured. Add the Semaphore API key first.');
        }

        return ['value' => $phone, 'masked' => mfa_mask_phone($phone)];
    }

    throw new DomainException('Choose Gmail or contact number for MFA.');
}

function mfa_send_otp(array $account, string $method, string $otp, string $purpose): array
{
    $target = mfa_delivery_target($account, $method);
    $action = $purpose === 'login' ? 'sign-in' : 'MFA setup';

    if ($method === 'email') {
        $mail = configured_mailer();
        $mail->addAddress($target['value'], (string) ($account['full_name'] ?? 'FORGECAST user'));
        $mail->isHTML(true);
        $mail->Subject = 'FORGECAST ' . strtoupper($action) . ' OTP';
        $safeName = htmlspecialchars((string) ($account['full_name'] ?? 'User'), ENT_QUOTES, 'UTF-8');
        $mail->Body = "<p>Hello {$safeName},</p><p>Your FORGECAST {$action} code is:</p><h2>{$otp}</h2><p>This one-time code expires in 5 minutes. Do not share it with anyone.</p>";
        $mail->AltBody = "Your FORGECAST {$action} code is {$otp}. It expires in 5 minutes. Do not share it.";
        $mail->send();
    } else {
        send_sms_message($target['value'], "FORGECAST {$action} code: {$otp}. Expires in 5 minutes. Do not share this code.");
    }

    return $target;
}

function mfa_issue_challenge(array $account, string $method, string $purpose, string $sessionKey, bool $isResend = false): array
{
    $existing = $_SESSION[$sessionKey] ?? null;
    if (is_array($existing) && (int) ($existing['blocked_until'] ?? 0) > time()) {
        $wait = (int) $existing['blocked_until'] - time();
        throw new OverflowException("Too many OTP requests. Try again in {$wait} seconds.");
    }
    if (is_array($existing) && (int) ($existing['expires_at'] ?? 0) < time()) {
        unset($_SESSION[$sessionKey]);
        $existing = null;
        $isResend = false;
    }
    if (!$isResend
        && is_array($existing)
        && (int) ($existing['user_id'] ?? 0) === (int) ($account['id'] ?? 0)
        && (string) ($existing['purpose'] ?? '') === $purpose) {
        $isResend = true;
    }
    if ($isResend) {
        if (!is_array($existing) || (int) ($existing['user_id'] ?? 0) !== (int) ($account['id'] ?? 0)) {
            throw new DomainException('The MFA request expired. Start again.');
        }
        $wait = MFA_RESEND_COOLDOWN_SECONDS - (time() - (int) ($existing['sent_at'] ?? 0));
        if ($wait > 0) {
            throw new OverflowException("Please wait {$wait} seconds before requesting another code.");
        }
        if ((int) ($existing['sends'] ?? 1) >= MFA_MAX_SENDS) {
            $_SESSION[$sessionKey]['blocked_until'] = time() + MFA_OTP_TTL_SECONDS;
            throw new OverflowException('Too many OTP requests. Try again in 5 minutes.');
        }
    }

    $otp = (string) random_int(100000, 999999);
    $target = mfa_send_otp($account, $method, $otp, $purpose);
    $_SESSION[$sessionKey] = [
        'user_id' => (int) $account['id'],
        'purpose' => $purpose,
        'method' => $method,
        'target_hash' => hash('sha256', strtolower($target['value'])),
        'destination' => $target['value'],
        'otp_hash' => password_hash($otp, PASSWORD_DEFAULT),
        'expires_at' => time() + MFA_OTP_TTL_SECONDS,
        'sent_at' => time(),
        'attempts' => 0,
        'sends' => $isResend ? (int) $existing['sends'] + 1 : 1,
    ];

    return [
        'method' => $method,
        'delivery_hint' => $target['masked'],
        'expires_in' => MFA_OTP_TTL_SECONDS,
        'resend_after' => MFA_RESEND_COOLDOWN_SECONDS,
    ];
}

function mfa_verify_challenge(string $sessionKey, int $userId, string $purpose, string $otp): array
{
    $challenge = $_SESSION[$sessionKey] ?? null;
    if (!is_array($challenge)
        || (int) ($challenge['user_id'] ?? 0) !== $userId
        || (string) ($challenge['purpose'] ?? '') !== $purpose) {
        throw new DomainException('The MFA request expired. Start again.');
    }
    if ((int) ($challenge['expires_at'] ?? 0) < time()) {
        unset($_SESSION[$sessionKey]);
        throw new DomainException('OTP expired. Request a new code.');
    }
    if ((int) ($challenge['attempts'] ?? 0) >= MFA_MAX_ATTEMPTS) {
        unset($_SESSION[$sessionKey]);
        throw new OverflowException('Too many incorrect OTP attempts. Start again.');
    }
    if (!preg_match('/^\d{6}$/', $otp)) {
        throw new DomainException('Enter the 6-digit OTP.');
    }

    $_SESSION[$sessionKey]['attempts'] = (int) ($challenge['attempts'] ?? 0) + 1;
    if (!password_verify($otp, (string) ($challenge['otp_hash'] ?? ''))) {
        if ($_SESSION[$sessionKey]['attempts'] >= MFA_MAX_ATTEMPTS) {
            unset($_SESSION[$sessionKey]);
            throw new OverflowException('Too many incorrect OTP attempts. Start again.');
        }
        throw new UnexpectedValueException('Invalid OTP.');
    }

    unset($_SESSION[$sessionKey]);
    return $challenge;
}
