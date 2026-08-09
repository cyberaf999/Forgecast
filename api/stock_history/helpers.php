<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

function ensure_stock_history_table(): void
{
    db()->exec(
        "CREATE TABLE IF NOT EXISTS stock_history (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            product_id INT UNSIGNED NOT NULL,
            product_code VARCHAR(30) NOT NULL,
            product_name VARCHAR(150) NOT NULL,
            movement_type ENUM('STOCK_IN', 'SALE', 'RETURN', 'ADJUSTMENT') NOT NULL,
            reference_type VARCHAR(30) NULL,
            reference_id INT UNSIGNED NULL,
            reference_no VARCHAR(80) NULL,
            quantity_change DECIMAL(12,2) NOT NULL,
            stock_before DECIMAL(12,2) NOT NULL,
            stock_after DECIMAL(12,2) NOT NULL,
            unit VARCHAR(50) NULL,
            remarks VARCHAR(255) NULL,
            created_by INT UNSIGNED NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_stock_history_product (product_id),
            INDEX idx_stock_history_type (movement_type),
            INDEX idx_stock_history_created_at (created_at),
            INDEX idx_stock_history_reference (reference_no),
            CONSTRAINT fk_stock_history_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
            CONSTRAINT fk_stock_history_user FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
}

function log_stock_history(array $movement): void
{
    // Avoid DDL inside active stock transactions because MySQL auto-commits DDL.
    if (!db()->inTransaction()) {
        ensure_stock_history_table();
    }

    $statement = db()->prepare(
        'INSERT INTO stock_history (
            product_id, product_code, product_name, movement_type, reference_type, reference_id, reference_no,
            quantity_change, stock_before, stock_after, unit, remarks, created_by
        ) VALUES (
            :product_id, :product_code, :product_name, :movement_type, :reference_type, :reference_id, :reference_no,
            :quantity_change, :stock_before, :stock_after, :unit, :remarks, :created_by
        )'
    );

    $statement->execute([
        'product_id' => (int) $movement['product_id'],
        'product_code' => (string) ($movement['product_code'] ?? ''),
        'product_name' => (string) ($movement['product_name'] ?? ''),
        'movement_type' => (string) $movement['movement_type'],
        'reference_type' => $movement['reference_type'] ?? null,
        'reference_id' => isset($movement['reference_id']) ? (int) $movement['reference_id'] : null,
        'reference_no' => $movement['reference_no'] ?? null,
        'quantity_change' => number_format((float) $movement['quantity_change'], 2, '.', ''),
        'stock_before' => number_format((float) $movement['stock_before'], 2, '.', ''),
        'stock_after' => number_format((float) $movement['stock_after'], 2, '.', ''),
        'unit' => $movement['unit'] ?? null,
        'remarks' => $movement['remarks'] ?? null,
        'created_by' => isset($movement['created_by']) ? (int) $movement['created_by'] : null,
    ]);
}
