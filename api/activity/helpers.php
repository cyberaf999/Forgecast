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

function log_activity(array $user, string $category, string $activityType, string $action, string $details = '', ?string $oldValue = null, ?string $newValue = null): void
{
    $statement = db()->prepare(
        'INSERT INTO activity_logs (user_id, user_name, user_role, category, activity_type, action, details, old_value, new_value, ip_address, user_agent)
         VALUES (:user_id, :user_name, :user_role, :category, :activity_type, :action, :details, :old_value, :new_value, :ip_address, :user_agent)'
    );
    $statement->execute([
        'user_id' => (int) ($user['id'] ?? 0) ?: null,
        'user_name' => substr((string) ($user['full_name'] ?? $user['username'] ?? 'System'), 0, 100),
        'user_role' => substr((string) ($user['role'] ?? 'system'), 0, 30),
        'category' => substr($category, 0, 50),
        'activity_type' => substr(strtoupper($activityType), 0, 30),
        'action' => substr($action, 0, 150),
        'details' => $details !== '' ? substr($details, 0, 255) : null,
        'old_value' => $oldValue,
        'new_value' => $newValue,
        'ip_address' => substr(client_ip_address(), 0, 45),
        'user_agent' => substr(client_user_agent(), 0, 255),
    ]);
}
