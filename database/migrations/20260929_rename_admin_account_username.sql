-- The sign-in name of this shop's own account, which was created as "admin".
--
-- Separate from the role migration because it is data, not schema, and because a
-- restore replays that file: rewriting who someone signs in as is not something a
-- restore should decide, and a stale username locks nobody out.
--
-- If a "manager" account already exists this fails on the unique index, which is
-- the right outcome: two accounts cannot merge quietly.
UPDATE users SET username = 'manager' WHERE username = 'admin';
