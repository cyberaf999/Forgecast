CREATE TABLE IF NOT EXISTS customers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    customer_type ENUM('REGULAR', 'CONTRACTOR') NOT NULL DEFAULT 'REGULAR',
    contact_person VARCHAR(100) NULL,
    contact_number VARCHAR(30) NULL,
    email VARCHAR(150) NULL,
    address VARCHAR(255) NULL,
    notes VARCHAR(255) NULL,
    is_archived TINYINT(1) NOT NULL DEFAULT 0,
    archived_at DATETIME NULL,
    created_by INT UNSIGNED NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    KEY idx_customers_name (name),
    KEY idx_customers_contact_number (contact_number),
    KEY idx_customers_archived (is_archived),
    CONSTRAINT fk_customers_created_by FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

ALTER TABLE sales
    ADD COLUMN customer_id INT UNSIGNED NULL AFTER cashier_id,
    ADD KEY idx_sales_customer (customer_id),
    ADD CONSTRAINT fk_sales_customer FOREIGN KEY (customer_id) REFERENCES customers(id);

ALTER TABLE store_settings
    ADD COLUMN show_customer_name TINYINT(1) NOT NULL DEFAULT 1 AFTER show_cashier_name;
