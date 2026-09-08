ALTER TABLE users
    ADD COLUMN IF NOT EXISTS mfa_enabled TINYINT(1) NOT NULL DEFAULT 0 AFTER contact_number,
    ADD COLUMN IF NOT EXISTS mfa_method ENUM('email', 'sms') NULL AFTER mfa_enabled,
    ADD COLUMN IF NOT EXISTS mfa_enabled_at DATETIME NULL AFTER mfa_method;

