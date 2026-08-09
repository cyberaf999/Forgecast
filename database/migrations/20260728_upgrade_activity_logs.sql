ALTER TABLE activity_logs
    ADD COLUMN activity_type VARCHAR(30) NOT NULL DEFAULT 'UPDATE' AFTER category,
    ADD COLUMN old_value TEXT NULL AFTER details,
    ADD COLUMN new_value TEXT NULL AFTER old_value,
    ADD COLUMN user_agent VARCHAR(255) NULL AFTER ip_address;

ALTER TABLE activity_logs ADD INDEX activity_logs_type_index (activity_type);
