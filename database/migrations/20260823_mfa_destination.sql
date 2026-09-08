ALTER TABLE users
    ADD COLUMN IF NOT EXISTS mfa_destination VARCHAR(190) NULL AFTER mfa_method;

UPDATE users
SET mfa_destination = CASE
        WHEN mfa_method = 'email' THEN LOWER(email)
        WHEN mfa_method = 'sms' THEN contact_number
        ELSE NULL
    END
WHERE mfa_enabled = 1 AND (mfa_destination IS NULL OR mfa_destination = '');

