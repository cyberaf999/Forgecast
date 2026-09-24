-- mfa_destination held the Gmail address or phone number a sign-in code was
-- sent to. Codes now come from an authenticator app on the user's own phone,
-- so the column has been NULL for every account since the TOTP migration.
ALTER TABLE users
    DROP COLUMN IF EXISTS mfa_destination;
