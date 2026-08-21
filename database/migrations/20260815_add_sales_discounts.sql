ALTER TABLE sales
    ADD COLUMN subtotal_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00 AFTER cashier_id,
    ADD COLUMN discount_type ENUM('none','percentage','fixed') NOT NULL DEFAULT 'none' AFTER subtotal_amount,
    ADD COLUMN discount_value DECIMAL(12,2) NOT NULL DEFAULT 0.00 AFTER discount_type,
    ADD COLUMN discount_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00 AFTER discount_value,
    ADD COLUMN discount_reason VARCHAR(255) NULL AFTER discount_amount;

UPDATE sales
SET subtotal_amount = total_amount
WHERE subtotal_amount = 0.00;

ALTER TABLE sale_items
    ADD COLUMN discount_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00 AFTER subtotal,
    ADD COLUMN net_subtotal DECIMAL(12,2) NOT NULL DEFAULT 0.00 AFTER discount_amount;

UPDATE sale_items
SET net_subtotal = subtotal
WHERE net_subtotal = 0.00;

ALTER TABLE store_settings
    ADD COLUMN max_discount_percent DECIMAL(5,2) NOT NULL DEFAULT 20.00 AFTER block_overstock;
