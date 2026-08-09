<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

function ensure_activity_logs_table(): void
{
    db()->exec(
        "CREATE TABLE IF NOT EXISTS activity_logs (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT,
            user_id INT UNSIGNED NULL,
            user_name VARCHAR(100) NOT NULL,
            user_role VARCHAR(30) NOT NULL,
            category VARCHAR(50) NOT NULL,
            activity_type VARCHAR(30) NOT NULL DEFAULT 'UPDATE',
            action VARCHAR(150) NOT NULL,
            details VARCHAR(255) NULL,
            old_value TEXT NULL,
            new_value TEXT NULL,
            ip_address VARCHAR(45) NULL,
            user_agent VARCHAR(255) NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY activity_logs_user_id_index (user_id),
            KEY activity_logs_category_index (category),
            KEY activity_logs_type_index (activity_type),
            KEY activity_logs_created_at_index (created_at),
            CONSTRAINT fk_activity_logs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci"
    );

    ensure_activity_column('activity_type', "ALTER TABLE activity_logs ADD COLUMN activity_type VARCHAR(30) NOT NULL DEFAULT 'UPDATE' AFTER category");
    ensure_activity_column('old_value', 'ALTER TABLE activity_logs ADD COLUMN old_value TEXT NULL AFTER details');
    ensure_activity_column('new_value', 'ALTER TABLE activity_logs ADD COLUMN new_value TEXT NULL AFTER old_value');
    ensure_activity_column('user_agent', 'ALTER TABLE activity_logs ADD COLUMN user_agent VARCHAR(255) NULL AFTER ip_address');
    ensure_activity_index('activity_logs_type_index', 'ALTER TABLE activity_logs ADD INDEX activity_logs_type_index (activity_type)');
}

function ensure_activity_column(string $column, string $alterSql): void
{
    $statement = db()->prepare('SHOW COLUMNS FROM activity_logs LIKE :column_name');
    $statement->execute(['column_name' => $column]);

    if (!$statement->fetch()) {
        db()->exec($alterSql);
    }
}

function ensure_activity_index(string $index, string $alterSql): void
{
    $statement = db()->prepare('SHOW INDEX FROM activity_logs WHERE Key_name = :index_name');
    $statement->execute(['index_name' => $index]);

    if (!$statement->fetch()) {
        db()->exec($alterSql);
    }
}

function client_ip_address(): string
{
    return $_SERVER['HTTP_CLIENT_IP']
        ?? $_SERVER['HTTP_X_FORWARDED_FOR']
        ?? $_SERVER['REMOTE_ADDR']
        ?? '';
}

function client_user_agent(): string
{
    return $_SERVER['HTTP_USER_AGENT'] ?? '';
}

function log_activity(array $user, string $category, string $activityType, string $action, string $details = '', ?string $oldValue = null, ?string $newValue = null): void
{
    ensure_activity_logs_table();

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
