-- The shop has a manager and cashiers; there is no administrator.
--
-- "admin" was the role this system was built with, and the word reached the
-- database, the permission checks and the activity log. Renaming only what is
-- printed would leave the stored role saying one thing while the screen says
-- another, so the value itself changes.
--
-- The enum widens before it narrows: MODIFY rewrites every row against the new
-- definition, so dropping 'admin' in one step would have to rewrite rows that still
-- hold it. Widening first gives the UPDATE a definition both values are legal in.
--
-- Re-applying this changes nothing: the UPDATE matches no rows and the column ends
-- where it started. That matters, because restoring a backup replays this file to
-- bring an older package forward, and most packages will not need it.
ALTER TABLE users MODIFY role ENUM('admin', 'manager', 'cashier') NOT NULL;

UPDATE users SET role = 'manager' WHERE role = 'admin';

ALTER TABLE users MODIFY role ENUM('manager', 'cashier') NOT NULL;

-- The log records the role as free text at the time of the action. Those entries
-- are the same people doing the same things under a different name for it, so they
-- are renamed rather than left as a second word for one role.
UPDATE activity_logs SET user_role = 'manager' WHERE user_role = 'admin';
