CREATE TABLE IF NOT EXISTS purchase_batches (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    supplier VARCHAR(150) NULL,
    purchase_date DATE NOT NULL,
    invoice_no VARCHAR(80) NULL,
    notes VARCHAR(255) NULL,
    total_items INT UNSIGNED NOT NULL DEFAULT 0,
    total_purchase_cost DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_by INT UNSIGNED NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_purchase_batches_user FOREIGN KEY (created_by) REFERENCES users(id)
);

ALTER TABLE purchases
    ADD COLUMN IF NOT EXISTS batch_id INT UNSIGNED NULL AFTER id;

ALTER TABLE purchases
    ADD INDEX IF NOT EXISTS idx_purchases_batch_id (batch_id);


SET @fk_purchases_batch_exists := (
    SELECT COUNT(*)
    FROM information_schema.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'purchases'
      AND CONSTRAINT_NAME = 'fk_purchases_batch'
);

SET @fk_purchases_batch_sql := IF(
    @fk_purchases_batch_exists = 0,
    'ALTER TABLE purchases ADD CONSTRAINT fk_purchases_batch FOREIGN KEY (batch_id) REFERENCES purchase_batches(id)',
    'SELECT 1'
);
PREPARE fk_purchases_batch_stmt FROM @fk_purchases_batch_sql;
EXECUTE fk_purchases_batch_stmt;
DEALLOCATE PREPARE fk_purchases_batch_stmt;
