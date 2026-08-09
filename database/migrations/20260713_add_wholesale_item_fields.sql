ALTER TABLE items
    ADD COLUMN IF NOT EXISTS purchase_unit VARCHAR(50) NULL AFTER category,
    ADD COLUMN IF NOT EXISTS cost_per_purchase_unit DECIMAL(10,2) NOT NULL DEFAULT 0.00 AFTER purchase_unit,
    ADD COLUMN IF NOT EXISTS selling_unit VARCHAR(50) NULL AFTER cost_per_purchase_unit,
    ADD COLUMN IF NOT EXISTS units_per_purchase DECIMAL(12,2) NOT NULL DEFAULT 1.00 AFTER selling_unit,
    ADD COLUMN IF NOT EXISTS cost_per_selling_unit DECIMAL(10,2) NOT NULL DEFAULT 0.00 AFTER units_per_purchase,
    ADD COLUMN IF NOT EXISTS critical_stock_level DECIMAL(12,2) NOT NULL DEFAULT 0.00 AFTER cost_per_selling_unit,
    MODIFY COLUMN stock DECIMAL(12,2) NOT NULL DEFAULT 0.00;
