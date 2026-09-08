<?php

declare(strict_types=1);

require_once __DIR__ . '/database.php';

function sms_is_configured(): bool
{
    return strtolower(config_value('FORGECAST_SMS_PROVIDER', 'semaphore')) === 'semaphore'
        && config_value('FORGECAST_SEMAPHORE_API_KEY') !== '';
}

function send_sms_message(string $number, string $message): void
{
    if (!sms_is_configured()) {
        throw new RuntimeException('Contact-number OTP is not configured.');
    }

    $payload = [
        'apikey' => config_value('FORGECAST_SEMAPHORE_API_KEY'),
        'number' => $number,
        'message' => $message,
    ];
    $senderName = trim(config_value('FORGECAST_SEMAPHORE_SENDER_NAME'));
    if ($senderName !== '') {
        $payload['sendername'] = $senderName;
    }

    if (!function_exists('curl_init')) {
        throw new RuntimeException('The PHP cURL extension is required for SMS delivery.');
    }

    $handle = curl_init('https://api.semaphore.co/api/v4/priority');
    if ($handle === false) {
        throw new RuntimeException('Unable to initialize SMS delivery.');
    }

    curl_setopt_array($handle, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query($payload),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_HTTPHEADER => ['Accept: application/json'],
    ]);
    $response = curl_exec($handle);
    $statusCode = (int) curl_getinfo($handle, CURLINFO_HTTP_CODE);
    $error = curl_error($handle);
    curl_close($handle);

    if ($response === false || $statusCode < 200 || $statusCode >= 300) {
        error_log('FORGECAST SMS delivery error: HTTP ' . $statusCode . ($error !== '' ? ' ' . $error : ''));
        throw new RuntimeException('Unable to send the contact-number OTP.');
    }

    $decoded = json_decode((string) $response, true);
    if (!is_array($decoded) || isset($decoded['error'])) {
        error_log('FORGECAST SMS delivery returned an invalid response.');
        throw new RuntimeException('Unable to send the contact-number OTP.');
    }
}

