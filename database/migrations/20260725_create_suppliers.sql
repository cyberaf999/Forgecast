CREATE TABLE IF NOT EXISTS suppliers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    contact_person VARCHAR(100) NULL,
    contact_number VARCHAR(30) NULL,
    email VARCHAR(150) NULL,
    address VARCHAR(255) NULL,
    notes VARCHAR(255) NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

ALTER TABLE items
    ADD COLUMN IF NOT EXISTS supplier_id INT UNSIGNED NULL AFTER target_stock;

ALTER TABLE purchases
    ADD COLUMN IF NOT EXISTS supplier_id INT UNSIGNED NULL AFTER item_id;

ALTER TABLE purchase_batches
    ADD COLUMN IF NOT EXISTS supplier_id INT UNSIGNED NULL AFTER id;

INSERT IGNORE INTO suppliers (name)
SELECT DISTINCT supplier
FROM items
WHERE supplier IS NOT NULL AND TRIM(supplier) <> '';

UPDATE items i
JOIN suppliers s ON LOWER(s.name) = LOWER(i.supplier)
SET i.supplier_id = s.id
WHERE i.supplier_id IS NULL;

UPDATE purchases p
JOIN suppliers s ON LOWER(s.name) = LOWER(p.supplier)
SET p.supplier_id = s.id
WHERE p.supplier_id IS NULL;

UPDATE purchase_batches b
JOIN suppliers s ON LOWER(s.name) = LOWER(b.supplier)
SET b.supplier_id = s.id
WHERE b.supplier_id IS NULL;

ALTER TABLE items
    ADD INDEX IF NOT EXISTS idx_items_supplier_id (supplier_id);

ALTER TABLE purchases
    ADD INDEX IF NOT EXISTS idx_purchases_supplier_id (supplier_id);

ALTER TABLE purchase_batches
    ADD INDEX IF NOT EXISTS idx_purchase_batches_supplier_id (supplier_id);

SET @fk_items_supplier_exists := (
    SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'items'
      AND CONSTRAINT_NAME = 'fk_items_supplier'
);
SET @fk_items_supplier_sql := IF(
    @fk_items_supplier_exists = 0,
    'ALTER TABLE items ADD CONSTRAINT fk_items_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id)',
    'SELECT 1'
);
PREPARE fk_items_supplier_stmt FROM @fk_items_supplier_sql;
EXECUTE fk_items_supplier_stmt;
DEALLOCATE PREPARE fk_items_supplier_stmt;

SET @fk_purchases_supplier_exists := (
    SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'purchases'
      AND CONSTRAINT_NAME = 'fk_purchases_supplier'
);
SET @fk_purchases_supplier_sql := IF(
    @fk_purchases_supplier_exists = 0,
    'ALTER TABLE purchases ADD CONSTRAINT fk_purchases_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id)',
    'SELECT 1'
);
PREPARE fk_purchases_supplier_stmt FROM @fk_purchases_supplier_sql;
EXECUTE fk_purchases_supplier_stmt;
DEALLOCATE PREPARE fk_purchases_supplier_stmt;

SET @fk_purchase_batches_supplier_exists := (
    SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS
    WHERE CONSTRAINT_SCHEMA = DATABASE()
      AND TABLE_NAME = 'purchase_batches'
      AND CONSTRAINT_NAME = 'fk_purchase_batches_supplier'
);
SET @fk_purchase_batches_supplier_sql := IF(
    @fk_purchase_batches_supplier_exists = 0,
    'ALTER TABLE purchase_batches ADD CONSTRAINT fk_purchase_batches_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id)',
    'SELECT 1'
);
PREPARE fk_purchase_batches_supplier_stmt FROM @fk_purchase_batches_supplier_sql;
EXECUTE fk_purchase_batches_supplier_stmt;
DEALLOCATE PREPARE fk_purchase_batches_supplier_stmt;
