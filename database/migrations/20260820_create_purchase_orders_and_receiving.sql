CREATE TABLE IF NOT EXISTS purchase_orders (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    po_number VARCHAR(30) NOT NULL,
    supplier_id INT UNSIGNED NOT NULL,
    supplier_name VARCHAR(150) NOT NULL,
    order_date DATE NOT NULL,
    expected_date DATE NULL,
    status ENUM('DRAFT', 'ORDERED', 'PARTIALLY_RECEIVED', 'RECEIVED', 'CANCELLED') NOT NULL DEFAULT 'DRAFT',
    notes VARCHAR(255) NULL,
    cancellation_reason VARCHAR(255) NULL,
    total_items INT UNSIGNED NOT NULL DEFAULT 0,
    total_order_cost DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_by INT UNSIGNED NULL,
    ordered_by INT UNSIGNED NULL,
    cancelled_by INT UNSIGNED NULL,
    ordered_at DATETIME NULL,
    cancelled_at DATETIME NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_purchase_orders_number (po_number),
    KEY idx_purchase_orders_supplier (supplier_id),
    KEY idx_purchase_orders_status_date (status, order_date),
    CONSTRAINT fk_purchase_orders_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers(id),
    CONSTRAINT fk_purchase_orders_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_purchase_orders_ordered_by FOREIGN KEY (ordered_by) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_purchase_orders_cancelled_by FOREIGN KEY (cancelled_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS purchase_order_items (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    purchase_order_id INT UNSIGNED NOT NULL,
    product_id INT UNSIGNED NOT NULL,
    product_code VARCHAR(30) NOT NULL,
    product_name VARCHAR(150) NOT NULL,
    purchase_unit VARCHAR(50) NOT NULL,
    selling_unit VARCHAR(50) NOT NULL,
    units_per_purchase DECIMAL(12,2) NOT NULL DEFAULT 1.00,
    ordered_quantity DECIMAL(12,2) NOT NULL,
    received_quantity DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    unit_cost DECIMAL(10,2) NOT NULL,
    line_total DECIMAL(12,2) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_purchase_order_product (purchase_order_id, product_id),
    KEY idx_purchase_order_items_product (product_id),
    CONSTRAINT fk_purchase_order_items_order FOREIGN KEY (purchase_order_id) REFERENCES purchase_orders(id) ON DELETE CASCADE,
    CONSTRAINT fk_purchase_order_items_product FOREIGN KEY (product_id) REFERENCES products(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE purchase_batches
    ADD COLUMN IF NOT EXISTS purchase_order_id INT UNSIGNED NULL AFTER id,
    ADD COLUMN IF NOT EXISTS receipt_no VARCHAR(30) NULL AFTER purchase_order_id;

ALTER TABLE purchase_batches
    ADD UNIQUE INDEX IF NOT EXISTS uq_purchase_batches_receipt_no (receipt_no),
    ADD INDEX IF NOT EXISTS idx_purchase_batches_purchase_order (purchase_order_id);

ALTER TABLE purchase_batches
    ADD CONSTRAINT fk_purchase_batches_purchase_order
    FOREIGN KEY (purchase_order_id) REFERENCES purchase_orders(id);

ALTER TABLE purchases
    ADD COLUMN IF NOT EXISTS purchase_order_item_id INT UNSIGNED NULL AFTER batch_id;

ALTER TABLE purchases
    ADD INDEX IF NOT EXISTS idx_purchases_purchase_order_item (purchase_order_item_id);

ALTER TABLE purchases
    ADD CONSTRAINT fk_purchases_purchase_order_item
    FOREIGN KEY (purchase_order_item_id) REFERENCES purchase_order_items(id);
