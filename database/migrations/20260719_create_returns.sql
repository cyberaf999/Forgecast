CREATE TABLE IF NOT EXISTS returns (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    return_no VARCHAR(40) NOT NULL UNIQUE,
    sale_id INT UNSIGNED NOT NULL,
    receipt_no VARCHAR(40) NOT NULL,
    cashier_id INT UNSIGNED NULL,
    total_return_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_returns_sale FOREIGN KEY (sale_id) REFERENCES sales(id),
    CONSTRAINT fk_returns_cashier FOREIGN KEY (cashier_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS return_items (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    return_id INT UNSIGNED NOT NULL,
    sale_item_id INT UNSIGNED NOT NULL,
    item_id INT UNSIGNED NOT NULL,
    product_code VARCHAR(30) NOT NULL,
    product_name VARCHAR(150) NOT NULL,
    quantity DECIMAL(12,2) NOT NULL,
    selling_unit VARCHAR(50) NULL,
    selling_price DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(12,2) NOT NULL,
    reason VARCHAR(80) NOT NULL,
    return_to_stock TINYINT(1) NOT NULL DEFAULT 0,
    CONSTRAINT fk_return_items_return FOREIGN KEY (return_id) REFERENCES returns(id),
    CONSTRAINT fk_return_items_sale_item FOREIGN KEY (sale_item_id) REFERENCES sale_items(id),
    CONSTRAINT fk_return_items_item FOREIGN KEY (item_id) REFERENCES items(id)
);
