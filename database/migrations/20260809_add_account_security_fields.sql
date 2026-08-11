ALTER TABLE users
    ADD COLUMN IF NOT EXISTS email_verified_at DATETIME NULL AFTER email,
    ADD COLUMN IF NOT EXISTS password_changed_at DATETIME NULL AFTER must_change_password;

UPDATE users
SET password_changed_at = created_at
WHERE password_changed_at IS NULL;
