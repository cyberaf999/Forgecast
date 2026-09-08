<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

function client_ip_address(): string
{
    return (string) ($_SERVER['REMOTE_ADDR'] ?? '');
}

function client_user_agent(): string
{
    return $_SERVER['HTTP_USER_AGENT'] ?? '';
}

function activity_log_text(string $value, int $maximumLength): string
{
    if (!mb_check_encoding($value, 'UTF-8')) {
        $value = mb_convert_encoding($value, 'UTF-8', 'UTF-8');
    }
    $value = trim((string) preg_replace('/[\r\n\t]+/', ' ', $value));

    return mb_substr($value, 0, $maximumLength, 'UTF-8');
}

function log_activity(array $user, string $category, string $activityType, string $action, string $details = '', ?string $oldValue = null, ?string $newValue = null): void
{
    $statement = db()->prepare(
        'INSERT INTO activity_logs (user_id, user_name, user_role, category, activity_type, action, details, old_value, new_value, ip_address, user_agent)
         VALUES (:user_id, :user_name, :user_role, :category, :activity_type, :action, :details, :old_value, :new_value, :ip_address, :user_agent)'
    );
    $statement->execute([
        'user_id' => (int) ($user['id'] ?? 0) ?: null,
        'user_name' => activity_log_text((string) ($user['full_name'] ?? $user['username'] ?? 'System'), 100),
        'user_role' => activity_log_text((string) ($user['role'] ?? 'system'), 30),
        'category' => activity_log_text($category, 50),
        'activity_type' => activity_log_text(strtoupper($activityType), 30),
        'action' => activity_log_text($action, 150),
        'details' => $details !== '' ? activity_log_text($details, 255) : null,
        'old_value' => $oldValue,
        'new_value' => $newValue,
        'ip_address' => activity_log_text(client_ip_address(), 45),
        'user_agent' => activity_log_text(client_user_agent(), 255),
    ]);
}
