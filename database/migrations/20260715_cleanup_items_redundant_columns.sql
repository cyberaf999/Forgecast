ALTER TABLE items
    DROP COLUMN IF EXISTS unit,
    DROP COLUMN IF EXISTS purchase_quantity,
    DROP COLUMN IF EXISTS total_cost;
