ALTER TABLE users
    ADD COLUMN IF NOT EXISTS session_version INT UNSIGNED NOT NULL DEFAULT 0 AFTER password_changed_at;

UPDATE users
SET role = 'super_admin'
WHERE id = (
    SELECT id FROM (
        SELECT id FROM users
        WHERE role = 'admin' AND is_active = 1 AND is_archived = 0
        ORDER BY id ASC LIMIT 1
    ) AS initial_admin
)
AND NOT EXISTS (
    SELECT 1 FROM (SELECT id FROM users WHERE role = 'super_admin') AS existing_super_admin
);

CREATE TABLE IF NOT EXISTS password_reset_requests (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    identifier_hash CHAR(64) NOT NULL,
    ip_address VARCHAR(45) NOT NULL,
    requested_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY password_reset_identifier_time (identifier_hash, requested_at),
    KEY password_reset_ip_time (ip_address, requested_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

ALTER TABLE expenses
    ADD COLUMN IF NOT EXISTS deleted_at DATETIME NULL AFTER created_at,
    ADD COLUMN IF NOT EXISTS deleted_by INT UNSIGNED NULL AFTER deleted_at,
    ADD COLUMN IF NOT EXISTS delete_reason VARCHAR(255) NULL AFTER deleted_by;

SET @expense_deleted_by_fk_exists := (
    SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'expenses'
      AND CONSTRAINT_NAME = 'fk_expenses_deleted_by'
);
SET @expense_deleted_by_fk_sql := IF(
    @expense_deleted_by_fk_exists = 0,
    'ALTER TABLE expenses ADD CONSTRAINT fk_expenses_deleted_by FOREIGN KEY (deleted_by) REFERENCES users(id) ON DELETE SET NULL',
    'SELECT 1'
);
PREPARE expense_deleted_by_fk_stmt FROM @expense_deleted_by_fk_sql;
EXECUTE expense_deleted_by_fk_stmt;
DEALLOCATE PREPARE expense_deleted_by_fk_stmt;
