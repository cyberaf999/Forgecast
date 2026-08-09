ALTER TABLE purchases
    ADD COLUMN IF NOT EXISTS selling_price DECIMAL(10,2) NOT NULL DEFAULT 0.00 AFTER cost_per_purchase_unit;

UPDATE purchases p
LEFT JOIN products pr ON pr.id = p.product_id
SET p.selling_price = COALESCE(NULLIF(p.selling_price, 0), pr.price, 0)
WHERE p.selling_price = 0;
