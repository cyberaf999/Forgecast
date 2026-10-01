-- A product that stands in for item detail nobody has.
--
-- The shop's history before this system is a list of dates and amounts: what was
-- sold on each day was never written down line by line. Those takings still have to
-- land somewhere, and a sale line needs a product, so they land here.
--
-- It is named for what it is. A sale against it will appear in the top-ten items
-- chart reading "Past Sale (item detail not recorded)", which is the point: the
-- figure is real, the itemisation is not available, and the chart says so instead
-- of quietly attributing a shop's whole history to a box of nails.
--
-- is_active = 0 keeps it off the counter and out of the default product list, so it
-- can never be rung up or restocked. The sales import can still write against it:
-- it looks up products by is_archived and is_deleted, not by is_active.
--
-- Cost is zero because the cost is not known. That makes margin on these lines read
-- as the full amount, which is wrong in the same way and for the same reason as
-- everything else here - there is no itemisation to cost.
INSERT INTO products (
  product_code, name, category, purchase_unit, cost_per_purchase_unit, selling_unit,
  units_per_purchase, cost_per_selling_unit, critical_stock_level, price, wholesale_price,
  stock, target_stock, supplier, supplier_id, barcode, is_active, is_archived, is_deleted
)
SELECT
  'IMPORTED-HISTORY', 'Past Sale (item detail not recorded)', 'Imported History', 'Sale', 0.00, 'Sale',
  1.00, 0.00, 0.00, 0.00, 0.00,
  0.00, 0.00, 'Imported History', NULL, NULL, 0, 0, 0
WHERE NOT EXISTS (SELECT 1 FROM (SELECT 1) AS dummy
                  WHERE EXISTS (SELECT 1 FROM products WHERE product_code = 'IMPORTED-HISTORY'));
