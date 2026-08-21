CREATE TABLE store_settings (
    id TINYINT UNSIGNED NOT NULL,
    store_name VARCHAR(120) NOT NULL DEFAULT 'FORGECAST Hardware',
    contact_number VARCHAR(30) DEFAULT NULL,
    email VARCHAR(150) DEFAULT NULL,
    address VARCHAR(255) DEFAULT NULL,
    logo_path VARCHAR(255) DEFAULT NULL,
    receipt_paper_size VARCHAR(10) NOT NULL DEFAULT '80mm',
    receipt_footer VARCHAR(255) NOT NULL DEFAULT 'Thank you for your purchase.',
    show_store_logo TINYINT(1) NOT NULL DEFAULT 1,
    show_cashier_name TINYINT(1) NOT NULL DEFAULT 1,
    show_receipt_datetime TINYINT(1) NOT NULL DEFAULT 1,
    show_store_contact TINYINT(1) NOT NULL DEFAULT 1,
    show_store_address TINYINT(1) NOT NULL DEFAULT 1,
    low_stock_threshold TINYINT UNSIGNED NOT NULL DEFAULT 30,
    block_overstock TINYINT(1) NOT NULL DEFAULT 1,
    login_limit TINYINT UNSIGNED NOT NULL DEFAULT 5,
    cooldown_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 2,
    session_timeout_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 30,
    is_initialized TINYINT(1) NOT NULL DEFAULT 0,
    updated_by INT UNSIGNED DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_store_settings_updated_by FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO store_settings (id) VALUES (1);
