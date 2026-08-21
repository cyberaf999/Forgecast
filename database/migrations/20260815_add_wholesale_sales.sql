ALTER TABLE products
    ADD COLUMN IF NOT EXISTS wholesale_price DECIMAL(10,2) NULL AFTER price;

ALTER TABLE sale_items
    ADD COLUMN IF NOT EXISTS sale_mode ENUM('retail','wholesale') NOT NULL DEFAULT 'retail' AFTER quantity,
    ADD COLUMN IF NOT EXISTS conversion_factor DECIMAL(12,2) NOT NULL DEFAULT 1.00 AFTER sale_mode,
    ADD COLUMN IF NOT EXISTS stock_quantity DECIMAL(12,2) NULL AFTER conversion_factor,
    ADD COLUMN IF NOT EXISTS stock_unit VARCHAR(50) NULL AFTER stock_quantity;

UPDATE sale_items
SET stock_quantity = quantity,
    stock_unit = selling_unit
WHERE stock_quantity IS NULL;

ALTER TABLE sale_items
    MODIFY COLUMN stock_quantity DECIMAL(12,2) NOT NULL;

ALTER TABLE return_items
    ADD COLUMN IF NOT EXISTS sale_mode ENUM('retail','wholesale') NOT NULL DEFAULT 'retail' AFTER quantity,
    ADD COLUMN IF NOT EXISTS conversion_factor DECIMAL(12,2) NOT NULL DEFAULT 1.00 AFTER sale_mode,
    ADD COLUMN IF NOT EXISTS stock_quantity DECIMAL(12,2) NULL AFTER conversion_factor,
    ADD COLUMN IF NOT EXISTS stock_unit VARCHAR(50) NULL AFTER stock_quantity;

UPDATE return_items
SET stock_quantity = quantity,
    stock_unit = selling_unit
WHERE stock_quantity IS NULL;

ALTER TABLE return_items
    MODIFY COLUMN stock_quantity DECIMAL(12,2) NOT NULL;
