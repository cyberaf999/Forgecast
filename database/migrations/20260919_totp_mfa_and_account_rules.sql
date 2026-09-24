-- Sign-in for a LAN-only store: authenticator-app (TOTP) MFA replaces the
-- Gmail and SMS codes, which needed the internet to arrive, and temporary
-- passwords now expire.

ALTER TABLE users
    MODIFY mfa_method ENUM('email', 'sms', 'totp') NULL,
    ADD COLUMN mfa_secret VARCHAR(255) NULL AFTER mfa_destination,
    ADD COLUMN mfa_last_step BIGINT UNSIGNED NULL AFTER mfa_secret,
    ADD COLUMN temp_password_expires_at DATETIME NULL AFTER must_change_password;

-- Gmail and SMS MFA are gone: switch them off (the user sets up the
-- authenticator app again) and end those users' sessions.
UPDATE users
SET mfa_enabled = 0,
    mfa_method = NULL,
    mfa_destination = NULL,
    mfa_enabled_at = NULL,
    session_version = session_version + 1
WHERE mfa_method IN ('email', 'sms')
   OR (mfa_enabled = 1 AND mfa_secret IS NULL);

ALTER TABLE users
    MODIFY mfa_method ENUM('totp') NULL;

-- Temporary passwords already handed out get the same 24 hours from now.
UPDATE users
SET temp_password_expires_at = DATE_ADD(NOW(), INTERVAL 24 HOUR)
WHERE must_change_password = 1;

CREATE TABLE IF NOT EXISTS mfa_backup_codes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    code_hash VARCHAR(255) NOT NULL,
    used_at DATETIME NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    KEY idx_mfa_backup_codes_user (user_id),
    CONSTRAINT fk_mfa_backup_codes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
