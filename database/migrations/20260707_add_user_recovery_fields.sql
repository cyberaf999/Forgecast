ALTER TABLE users
    ADD COLUMN IF NOT EXISTS email VARCHAR(150) NULL AFTER full_name,
    ADD COLUMN IF NOT EXISTS contact_number VARCHAR(20) NULL AFTER email;

CREATE UNIQUE INDEX IF NOT EXISTS users_email_unique ON users (email);
CREATE INDEX IF NOT EXISTS users_contact_number_index ON users (contact_number);
