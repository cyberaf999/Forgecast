ALTER TABLE activity_logs
    ADD COLUMN IF NOT EXISTS activity_type VARCHAR(30) NOT NULL DEFAULT 'UPDATE' AFTER category,
    ADD COLUMN IF NOT EXISTS old_value TEXT NULL AFTER details,
    ADD COLUMN IF NOT EXISTS new_value TEXT NULL AFTER old_value,
    ADD COLUMN IF NOT EXISTS user_agent VARCHAR(255) NULL AFTER ip_address;

ALTER TABLE activity_logs ADD INDEX IF NOT EXISTS activity_logs_type_index (activity_type);
