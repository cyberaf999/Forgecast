-- Rename product master table from items to products and clean FK column names.
ALTER TABLE purchases DROP FOREIGN KEY fk_purchases_item;
ALTER TABLE sale_items DROP FOREIGN KEY fk_sale_items_item;
ALTER TABLE return_items DROP FOREIGN KEY fk_return_items_item;
ALTER TABLE items DROP FOREIGN KEY fk_items_supplier;

RENAME TABLE items TO products;

ALTER TABLE purchases CHANGE item_id product_id INT UNSIGNED NOT NULL;
ALTER TABLE sale_items CHANGE item_id product_id INT UNSIGNED NOT NULL;
ALTER TABLE return_items CHANGE item_id product_id INT UNSIGNED NOT NULL;

ALTER TABLE products ADD CONSTRAINT fk_products_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id);
ALTER TABLE purchases ADD CONSTRAINT fk_purchases_product FOREIGN KEY (product_id) REFERENCES products(id);
ALTER TABLE sale_items ADD CONSTRAINT fk_sale_items_product FOREIGN KEY (product_id) REFERENCES products(id);
ALTER TABLE return_items ADD CONSTRAINT fk_return_items_product FOREIGN KEY (product_id) REFERENCES products(id);
