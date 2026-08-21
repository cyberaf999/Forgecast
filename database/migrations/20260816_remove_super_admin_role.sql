UPDATE users
SET role = 'admin'
WHERE role = 'super_admin';

ALTER TABLE users
MODIFY role ENUM('admin', 'cashier') NOT NULL;
