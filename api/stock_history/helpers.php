<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

function log_stock_history(array $movement): void
{
    // Avoid DDL inside active stock transactions because MySQL auto-commits DDL.
    if (!db()->inTransaction()) {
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
