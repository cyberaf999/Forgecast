ALTER TABLE users
MODIFY role ENUM('super_admin', 'admin', 'cashier') NOT NULL;
