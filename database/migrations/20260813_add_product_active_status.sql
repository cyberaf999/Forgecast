ALTER TABLE products
    ADD COLUMN IF NOT EXISTS is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER barcode;

UPDATE products
SET is_active = 0
WHERE is_archived = 1 OR is_deleted = 1;
